import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Bookmark, Eye, Layers, Library, RotateCcw, Trash2, Volume2 } from 'lucide-react';
import { GENDER_LABELS, MODULES } from '../data/curriculum';
import {
  ALL_DICTIONARY_ENTRIES,
  getExposedDictionaryEntries,
  type DictionaryRefEntry,
  type WordEntry,
} from '../data/wordDictionary';
import type { ReviewSubTab, UserState, VocabItem } from '../types';
import { shuffle } from '../utils/storage';
import { AudioButton, SpeakCheckButton, VocabVisualBadge } from './AudioButton';
import { DictionaryView } from './DictionaryView';

type ReviewMode = 'sl-en' | 'en-sl' | 'audio';

interface ReviewViewProps {
  state: UserState;
  subTab: ReviewSubTab;
  onChangeSubTab: (next: ReviewSubTab) => void;
  dueKeys: string[];
  onPlayAudio: (text: string) => void;
  onRateCard: (key: string, good: boolean) => void;
  onOpenGlossary: (tag: string) => void;
  onRemoveSavedWord: (wordKey: string) => void;
  onBookmarkWord: (word: string, entry: WordEntry) => void;
  onOpenModule: (moduleId: number) => void;
  onOpenStory: (chapterId: number) => void;
  onGoHome: () => void;
}

interface ResolvedCard {
  sl: string;
  en: string;
  p: string;
  g: '' | 'm' | 'f' | 'n';
  x: string;
  xe: string;
  tier: string;
  isWordbook?: boolean;
  pos?: string;
  base?: string;
}

const DICT_BY_KEY: Record<string, DictionaryRefEntry> = Object.fromEntries(
  ALL_DICTIONARY_ENTRIES.map((e) => [e.key, e])
);

function resolveWord(key: string, state: UserState): ResolvedCard | null {
  if (key.startsWith('wb:')) {
    const wKey = key.slice(3);
    const saved = state.savedWords?.[wKey];
    if (!saved) return null;
    return {
      sl: saved.sl,
      en: saved.en,
      p: '',
      g: '',
      x: saved.base ? `Base form: ${saved.base}` : '',
      xe: saved.pos || '',
      tier: 'WB',
      isWordbook: true,
      pos: saved.pos,
      base: saved.base,
    };
  }
  if (key.startsWith('dict:')) {
    const dKey = key.slice(5);
    const entry = DICT_BY_KEY[dKey];
    if (!entry) return null;
    return {
      sl: entry.sl,
      en: entry.en,
      p: entry.pron || '',
      g: entry.gender || '',
      x: entry.exampleSl || '',
      xe: entry.exampleEn || '',
      tier: entry.tier || 'Core',
      isWordbook: true,
      pos: entry.pos,
      base: entry.base,
    };
  }
  const [modId, wordIdx] = key.split(':');
  const mod = MODULES.find((m) => m.id === Number(modId));
  const w: VocabItem | undefined = mod?.w[Number(wordIdx)];
  return mod && w ? { ...w, tier: mod.tier } : null;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  state,
  subTab,
  onChangeSubTab,
  dueKeys,
  onPlayAudio,
  onRateCard,
  onOpenGlossary,
  onRemoveSavedWord,
  onBookmarkWord,
  onOpenModule,
  onOpenStory,
  onGoHome,
}) => {
  const [mode, setMode] = useState<ReviewMode>('sl-en');
  const [queue, setQueue] = useState<string[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const exposedCount = useMemo(() => getExposedDictionaryEntries(state).length, [state]);

  const unlockedKeys = useMemo(
    () => Object.keys(state.cards).filter((k) => resolveWord(k, state)),
    [state]
  );

  const weakKeys = useMemo(
    () =>
      Object.entries(state.mis || {})
        .filter(([k, count]) => count > 0 && resolveWord(k, state))
        .sort((a, b) => b[1] - a[1])
        .map(([k]) => k),
    [state]
  );

  const savedEntries = useMemo(
    () =>
      Object.entries(state.savedWords || {}).sort((a, b) => b[1].addedAt - a[1].addedAt),
    [state.savedWords]
  );

  const srsForecast = useMemo(() => {
    const now = Date.now();
    const dayMs = 86400000;
    let dueNow = 0;
    let dueTomorrow = 0;
    let due2to3 = 0;
    let dueLater = 0;
    for (const k of unlockedKeys) {
      const card = state.cards[k];
      if (!card) continue;
      if (card.due <= now) dueNow++;
      else if (card.due <= now + dayMs) dueTomorrow++;
      else if (card.due <= now + 3 * dayMs) due2to3++;
      else dueLater++;
    }
    return { dueNow, dueTomorrow, due2to3, dueLater };
  }, [unlockedKeys, state.cards]);

  const startQueue = (keys: string[]) => {
    setQueue(shuffle(keys).slice(0, 15));
    setIdx(0);
    setFlipped(false);
    onChangeSubTab('cards');
  };

  const startFilteredDictionaryQuiz = (entries: DictionaryRefEntry[]) => {
    const keys = entries.slice(0, 45).map((e) => {
      if (e.vocabKeys[0]) return e.vocabKeys[0];
      if (state.savedWords?.[e.key]) return `wb:${e.key}`;
      return `dict:${e.key}`;
    });
    if (keys.length > 0) startQueue(keys);
  };

  const activeKey = queue && idx < queue.length ? queue[idx] : null;
  const activeResolved = activeKey ? resolveWord(activeKey, state) : null;

  const handleRateAgain = useCallback(() => {
    if (!activeKey || !activeResolved) return;
    if (!activeResolved.isWordbook) onRateCard(activeKey, false);
    setQueue((q) => (q ? [...q, activeKey] : q));
    setIdx((i) => i + 1);
    setFlipped(false);
  }, [activeKey, activeResolved, onRateCard]);

  const handleRateGotIt = useCallback(() => {
    if (!activeKey || !activeResolved) return;
    onRateCard(activeKey, true);
    setIdx((i) => i + 1);
    setFlipped(false);
  }, [activeKey, activeResolved, onRateCard]);

  useEffect(() => {
    if (!activeKey || !activeResolved) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!flipped && (e.code === 'Space' || e.key === ' ')) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && (e.key === '1' || e.code === 'Digit1')) {
        e.preventDefault();
        handleRateAgain();
      } else if (flipped && (e.key === '2' || e.code === 'Digit2')) {
        e.preventDefault();
        handleRateGotIt();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeKey, activeResolved, flipped, handleRateAgain, handleRateGotIt]);

  if (!queue) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="sl text-2xl font-bold text-[var(--ink)]">Review &amp; Dictionary</h1>
          <div className="flex flex-wrap rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-1 gap-0.5">
            <button
              type="button"
              onClick={() => onChangeSubTab('cards')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subTab === 'cards' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => onChangeSubTab('learnt')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subTab === 'learnt' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Learnt ({exposedCount})
            </button>
            <button
              type="button"
              onClick={() => onChangeSubTab('dictionary')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subTab === 'dictionary' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              <Library className="h-3.5 w-3.5" />
              Dictionary ({ALL_DICTIONARY_ENTRIES.length})
            </button>
            <button
              type="button"
              onClick={() => onChangeSubTab('wordbook')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                subTab === 'wordbook' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Wordbook ({savedEntries.length})
            </button>
          </div>
        </div>

        {(subTab === 'learnt' || subTab === 'dictionary') ? (
          <DictionaryView
            mode={subTab}
            state={state}
            onChangeMode={(m) => onChangeSubTab(m)}
            onPlayAudio={onPlayAudio}
            onBookmarkWord={onBookmarkWord}
            onOpenModule={onOpenModule}
            onOpenStory={onOpenStory}
            onQuizEntries={startFilteredDictionaryQuiz}
          />
        ) : subTab === 'cards' ? (
          <div className="space-y-4">
            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
              <h2 className="text-lg font-bold text-[var(--ink)]">
                {dueKeys.length} card{dueKeys.length === 1 ? '' : 's'} due today
              </h2>
              <p className="mt-1 text-sm text-[var(--mut)]">
                {unlockedKeys.length
                  ? `${unlockedKeys.length} spaced-repetition flashcards unlocked across your completed modules.`
                  : 'Complete any module to unlock spaced-repetition flashcards, or quiz any filtered words from Dictionary.'}
              </p>

              {unlockedKeys.length > 0 && (
                <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { label: 'Due Today', count: srsForecast.dueNow, tone: srsForecast.dueNow > 0 ? 'text-[var(--gold)]' : 'text-[var(--ok)]' },
                    { label: 'Tomorrow', count: srsForecast.dueTomorrow, tone: 'text-[var(--ink)]' },
                    { label: 'In 2–3 Days', count: srsForecast.due2to3, tone: 'text-[var(--ink)]' },
                    { label: '4+ Days Out', count: srsForecast.dueLater, tone: 'text-[var(--mut)]' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2"
                    >
                      <div className={`text-base font-extrabold tabular-nums ${item.tone}`}>
                        {item.count}
                      </div>
                      <div className="text-[11px] text-[var(--mut)]">{item.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Review Mode Selector */}
              <div className="mt-4">
                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                  Prompt Direction
                </div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                  {(
                    [
                      ['sl-en', 'Slovene → English', 'Recognise meaning'],
                      ['en-sl', 'English → Slovene', 'Active recall'],
                      ['audio', 'Audio First', 'Train your ear'],
                    ] as const
                  ).map(([id, title, sub]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id)}
                      className={`rounded-xl border p-2.5 text-left transition-colors ${
                        mode === id
                          ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--ink)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:border-[var(--gold)]/60'
                      }`}
                    >
                      <div className="text-xs font-bold text-[var(--ink)]">{title}</div>
                      <div className="text-[11px] text-[var(--mut)]">{sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {dueKeys.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQueue(dueKeys)}
                    className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
                  >
                    Start Due Review ({dueKeys.length})
                  </button>
                )}
                {weakKeys.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQueue(weakKeys)}
                    className="min-h-[44px] flex-1 rounded-xl border border-[#ff9b54]/60 bg-[var(--bg-elev)] px-4 text-sm font-semibold text-[#ff9b54] hover:border-[var(--gold)]"
                  >
                    Practise {weakKeys.length} Weak Words
                  </button>
                )}
                {unlockedKeys.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQueue(unlockedKeys)}
                    className={`min-h-[44px] flex-1 rounded-xl px-4 text-sm font-semibold ${
                      dueKeys.length
                        ? 'border border-[var(--gold)]/50 text-[var(--gold)]'
                        : 'bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-[var(--on)]'
                    }`}
                  >
                    All {unlockedKeys.length} Unlocked Cards
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--shadow)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink)]">Personal Wordbook</h2>
                <p className="text-xs text-[var(--mut)]">
                  Hover or tap any underlined Slovene word in Reading Studio or dialogues and click Save to build your own deck.
                </p>
              </div>
              {savedEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => startQueue(savedEntries.map(([k]) => `wb:${k}`))}
                  className="min-h-[38px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-semibold text-[var(--on)]"
                >
                  Quiz My {savedEntries.length} Saved Words →
                </button>
              )}
            </div>

            {savedEntries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg-elev)] p-6 text-center text-xs text-[var(--mut)]">
                No saved words yet. Open <b>Practice → Reading Studio</b>, hover over a word, and click <b>Save</b>.
              </div>
            ) : (
              <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3">
                {savedEntries.map(([wKey, item]) => (
                  <div key={wKey} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <b className="sl text-sm text-[var(--ink)]">{item.sl}</b>
                        <span className="text-xs font-medium text-[var(--gold)]">→ {item.en}</span>
                      </div>
                      {(item.base || item.pos) && (
                        <div className="text-[11px] text-[var(--mut)]">
                          {item.base ? `Base: ${item.base}` : ''}
                          {item.base && item.pos ? ' · ' : ''}
                          {item.pos || ''}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AudioButton text={item.sl} compact onPlay={onPlayAudio} />
                      <button
                        type="button"
                        onClick={() => onRemoveSavedWord(wKey)}
                        aria-label={`Remove ${item.sl} from Wordbook`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--mut)] hover:border-[var(--bad)] hover:text-[var(--bad)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (idx >= queue.length) {
    return (
      <div className="space-y-4">
        <h1 className="sl text-2xl font-bold text-[var(--ink)]">Session Complete 🎉</h1>
        <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
          <p className="text-sm text-[var(--ink)]">You reviewed {queue.length} cards (+5 XP per card mastered).</p>
          <div className="mt-4 flex gap-2.5">
            <button
              type="button"
              onClick={() => setQueue(null)}
              className="min-h-[44px] flex-1 rounded-xl border border-[var(--gold)]/50 px-4 text-sm font-semibold text-[var(--gold)]"
            >
              Review More
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const key = queue[idx];
  const resolved = resolveWord(key, state);
  if (!resolved) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setQueue(null)}
          className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-2 text-xs font-semibold text-[var(--ink)]"
        >
          ← Back to Review
        </button>
      </div>
    );
  }

  const w = resolved;
  const tier = resolved.tier;
  const showFrontSlovene = mode === 'sl-en';
  const showFrontEnglish = mode === 'en-sl';
  const isAudioFirst = mode === 'audio';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQueue(null)}
            className="rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)]"
          >
            ← Back
          </button>
          <b className="text-[var(--ink)]">
            {mode === 'sl-en' ? 'Slovene → English' : mode === 'en-sl' ? 'English → Slovene' : 'Audio First'}
          </b>
        </div>
        <span className="text-[var(--mut)] tabular-nums">
          {idx + 1} / {queue.length}
        </span>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setFlipped(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setFlipped(true);
        }}
        className="cursor-pointer rounded-[20px] border border-[var(--gold)]/35 bg-[var(--card)] p-6 text-center shadow-[var(--shadow)] transition-colors hover:border-[var(--acc)]"
      >
        <div className="mb-3 flex justify-center">
          <VocabVisualBadge slWord={w.sl} enWord={w.en} tier={tier} />
        </div>

        {showFrontSlovene && (
          <>
            <div className="sl text-2xl font-bold text-[var(--ink)]" lang="sl">
              {w.sl}
            </div>
            <div className="mt-3 flex justify-center" onClick={(e) => e.stopPropagation()}>
              <AudioButton text={w.sl} label="Pronounce" onPlay={onPlayAudio} />
            </div>
          </>
        )}

        {showFrontEnglish && (
          <>
            <div className="text-xl font-bold text-[var(--gold)]">{w.en}</div>
            {w.xe && !w.isWordbook && (
              <p className="mt-1 text-xs text-[var(--mut)]">Context: “{w.xe}”</p>
            )}
            <div className="mt-3 flex justify-center" onClick={(e) => e.stopPropagation()}>
              <SpeakCheckButton targetText={w.sl} />
            </div>
          </>
        )}

        {isAudioFirst && (
          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
              Listen &amp; recall before flipping
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onPlayAudio(w.sl)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[var(--gold)]/55 bg-[var(--bg-elev)] px-5 text-sm font-bold text-[var(--gold)] hover:brightness-110"
              >
                <Volume2 className="h-5 w-5" />
                Play Slovene Audio
              </button>
            </div>
          </div>
        )}

        {flipped ? (
          <div className="mt-4 border-t border-[var(--line)] pt-4 animate-fadeIn">
            {(showFrontEnglish || isAudioFirst) && (
              <div className="mb-2">
                <div className="sl text-2xl font-bold text-[var(--ink)]" lang="sl">
                  {w.sl}
                </div>
                <div className="mt-2 flex justify-center" onClick={(e) => e.stopPropagation()}>
                  <AudioButton text={w.sl} label="Listen" onPlay={onPlayAudio} />
                </div>
              </div>
            )}

            <h2 className="text-xl font-bold text-[var(--gold)]">{w.en}</h2>

            {(w.p || w.g) && (
              <p className="mt-1 text-xs text-[var(--mut)]">
                {w.p && <i>{w.p}</i>}
                {w.p && w.g && ' · '}
                {w.g && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenGlossary('gender');
                    }}
                    className="border-b border-dashed border-[var(--gold)] text-[var(--gold)]"
                  >
                    {GENDER_LABELS[w.g]}
                  </button>
                )}
              </p>
            )}

            {w.x && (
              <p className="sl mt-3 text-base text-[var(--ink)]" lang="sl">
                {w.x}
              </p>
            )}
            {w.xe && <p className="text-xs text-[var(--mut)]">{w.xe}</p>}
          </div>
        ) : (
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[var(--mut)]">
            <Eye className="h-3.5 w-3.5" />
            Tap card to reveal answer
          </p>
        )}
      </div>

      {flipped ? (
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={handleRateAgain}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--gold)]/50 px-4 text-sm font-semibold text-[var(--gold)]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Practise Again</span>
            <kbd className="hidden rounded border border-[var(--gold)]/40 bg-[var(--bg-elev)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--gold)] lg:inline-block">
              1
            </kbd>
          </button>
          <button
            type="button"
            onClick={handleRateGotIt}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
          >
            <span>Got it (+5 XP)</span>
            <kbd className="hidden rounded border border-white/30 bg-black/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white lg:inline-block">
              2
            </kbd>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
        >
          <span>Flip Card</span>
          <kbd className="hidden rounded border border-white/30 bg-black/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white lg:inline-block">
            Space
          </kbd>
        </button>
      )}
    </div>
  );
};
