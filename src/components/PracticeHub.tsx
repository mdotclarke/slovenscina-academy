import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Eye, EyeOff, Film, Gauge, Globe, MessageCircle, Zap } from 'lucide-react';
import { READING_EXTENSIONS, STORIES } from '../data/curriculum';
import { IMMERSION_RESOURCES } from '../data/grammarReference';
import type { WordEntry } from '../data/wordDictionary';
import type { CEFRTier, PracticeSubTab, SavedWordEntry, UserState } from '../types';
import { AudioButton, SpeakCheckButton } from './AudioButton';
import { ConversationPractice } from './ConversationPractice';
import { InteractiveSloveneText } from './InteractiveSloveneText';
import { PairMatchGame } from './PairMatchGame';
import { VideoDialogues } from './VideoDialogues';

interface PracticeHubProps {
  state: UserState;
  subTab: PracticeSubTab;
  onChangeSubTab: (tab: PracticeSubTab) => void;
  completedScenarios: Record<string, boolean>;
  readingsDone: Record<string, number>;
  savedWords: Record<string, SavedWordEntry>;
  slowSpeech: boolean;
  onToggleSlowSpeech: () => void;
  onCompleteScenario: (scenarioId: string, xpEarned: number) => void;
  onCompleteReading: (readingId: string, score: number, total: number) => void;
  onBookmarkWord: (word: string, entry: WordEntry) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle' | 'chime') => void;
  onAwardXp: (amount: number) => void;
  onRecordGoal: (key: 'storyScenes' | 'moduleQs' | 'audioPlays', amount?: number) => void;
  onHealWeakWord: (vocabKey: string, ok: boolean) => void;
  onRecordMatchBest: (score: number, fastestWaveMs: number | null) => void;
}

const READING_TIERS: readonly ('All' | CEFRTier)[] = ['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const PracticeHub: React.FC<PracticeHubProps> = ({
  state,
  subTab,
  onChangeSubTab,
  completedScenarios,
  readingsDone,
  savedWords,
  slowSpeech,
  onToggleSlowSpeech,
  onCompleteScenario,
  onCompleteReading,
  onBookmarkWord,
  onPlayAudio,
  onPlayTone,
  onAwardXp,
  onRecordGoal,
  onHealWeakWord,
  onRecordMatchBest,
}) => {
  const [storyId, setStoryId] = useState<string>(STORIES[0].id);
  const [tierFilter, setTierFilter] = useState<'All' | CEFRTier>('All');
  const [showTranslation, setShowTranslation] = useState(false);
  const [wordTip, setWordTip] = useState<[string, string] | null>(null);
  const [readerFeedback, setReaderFeedback] = useState<Record<string, Record<number, { pick: number; ok: boolean }>>>({});

  const filteredStories = useMemo(
    () => (tierFilter === 'All' ? STORIES : STORIES.filter((s) => s.tier === tierFilter)),
    [tierFilter]
  );

  const savedWordFlags = useMemo(() => {
    const flags: Record<string, boolean> = {};
    Object.keys(savedWords || {}).forEach((k) => {
      flags[k] = true;
    });
    return flags;
  }, [savedWords]);

  const st = STORIES.find((s) => s.id === storyId) || STORIES[0];
  const stIndex = STORIES.findIndex((s) => s.id === st.id);
  const prevStory = stIndex > 0 ? STORIES[stIndex - 1] : null;
  const nextStory = stIndex < STORIES.length - 1 ? STORIES[stIndex + 1] : null;

  const ext = READING_EXTENSIONS[st.id];
  const answers = readerFeedback[st.id] || {};
  const liveScore = Object.keys(answers).filter((k) => answers[Number(k)]?.ok).length;
  const savedBestScore = readingsDone[st.id] || 0;
  const readScore = Math.max(liveScore, savedBestScore);
  const wordCount = ext.text.trim().split(/\s+/).length;

  const selectStory = (id: string) => {
    setStoryId(id);
    setWordTip(null);
    setShowTranslation(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="sl text-2xl font-bold text-[var(--ink)]">Practice Hub</h1>
        <p className="text-sm text-[var(--mut)]">
          Dialogue simulation, video transcripts, and graded reading fluency
        </p>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChangeSubTab('roleplay')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
            subTab === 'roleplay'
              ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
              : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Conversation Practice
        </button>
        <button
          type="button"
          onClick={() => onChangeSubTab('video')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
            subTab === 'video'
              ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
              : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
          }`}
        >
          <Film className="h-3.5 w-3.5" />
          Video Dialogues
        </button>
        <button
          type="button"
          onClick={() => onChangeSubTab('reader')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
            subTab === 'reader'
              ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
              : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Reading Studio ({Object.keys(readingsDone).length}/{STORIES.length})
        </button>
        <button
          type="button"
          onClick={() => onChangeSubTab('match')}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
            subTab === 'match'
              ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
              : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          Pari na Čas (60s Match)
        </button>
      </div>

      {subTab === 'roleplay' && (
        <ConversationPractice
          completedScenarios={completedScenarios}
          onCompleteScenario={onCompleteScenario}
          onPlayAudio={onPlayAudio}
          onPlayTone={onPlayTone}
        />
      )}

      {subTab === 'video' && (
        <VideoDialogues
          onPlayAudio={onPlayAudio}
          onPlayTone={onPlayTone}
          onAwardXp={onAwardXp}
        />
      )}

      {subTab === 'match' && (
        <PairMatchGame
          state={state}
          onPlayAudio={onPlayAudio}
          onPlayTone={onPlayTone}
          onAwardXp={onAwardXp}
          onRecordGoal={onRecordGoal}
          onBookmarkWord={onBookmarkWord}
          onHealWeakWord={onHealWeakWord}
          onRecordMatchBest={onRecordMatchBest}
        />
      )}

      {subTab === 'reader' && (
        <div className="space-y-4">
          {/* Difficulty Spectrum & CEFR Filter */}
          <div className="rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-3.5 shadow-[var(--shadow)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                  Graded Reading Spectrum · A1 Gentle Start → C2 Mastery
                </div>
                <p className="text-xs text-[var(--mut)]">
                  {STORIES.length} progressive readings arranged from shortest beginner sentences to literary prose
                </p>
              </div>
              <span className="rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] tabular-nums">
                Step {st.step} / {STORIES.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {READING_TIERS.map((tier) => {
                const count = tier === 'All' ? STORIES.length : STORIES.filter((s) => s.tier === tier).length;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      setTierFilter(tier);
                      if (tier !== 'All') {
                        const firstInTier = STORIES.find((s) => s.tier === tier);
                        if (firstInTier && st.tier !== tier) {
                          selectStory(firstInTier.id);
                        }
                      }
                    }}
                    className={`min-h-[30px] rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                      tierFilter === tier
                        ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                    }`}
                  >
                    {tier} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filteredStories.map((s) => {
                const fbMap = readerFeedback[s.id] || {};
                const sLive = Object.keys(fbMap).filter((k) => fbMap[Number(k)]?.ok).length;
                const totalQ = READING_EXTENSIONS[s.id]?.questions.length || 3;
                const isMastered = Math.max(sLive, readingsDone[s.id] || 0) >= totalQ;
                const isSelected = s.id === st.id;

                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectStory(s.id)}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--ink)] font-semibold'
                        : isMastered
                        ? 'border-[var(--ok)]/45 bg-[var(--ok-bg)] text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                    }`}
                  >
                    <span className="rounded bg-[var(--card)]/70 px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--gold)]">
                      {s.step}. {s.tier}
                    </span>
                    <span>{s.t}</span>
                    {isMastered && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                    {st.difficultyLabel}
                  </span>
                  <span className="rounded-md border border-[var(--line)] bg-[var(--bg-elev)] px-2 py-0.5 text-[11px] font-semibold text-[var(--mut)]">
                    {wordCount} words
                  </span>
                </div>
                <h2 className="sl mt-1 text-xl font-bold text-[var(--ink)]">{st.t}</h2>
                <p className="text-xs text-[var(--mut)]">
                  {st.enTitle} · {ext.focus}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleSlowSpeech}
                  title="Toggle slower 0.75x Slovene audio across the app"
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                    slowSpeech
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                  }`}
                >
                  <Gauge className="h-3.5 w-3.5" />
                  {slowSpeech ? '0.75× Slow ON' : '0.75× Slow'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowTranslation((v) => !v)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
                >
                  {showTranslation ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showTranslation ? 'Hide English' : 'English Support'}
                </button>
                <AudioButton text={ext.text} label="Listen to full text" onPlay={onPlayAudio} />
              </div>
            </div>

            <div className="mt-3 text-xs text-[var(--gold)]">
              Hover any underlined word for its definition &amp; click <b>Save</b> to add it to your Review Wordbook · Tap a word to hear it
            </div>

            <p className="sl mt-2 text-lg leading-relaxed text-[var(--ink)]" lang="sl">
              <InteractiveSloveneText
                text={ext.text}
                onPlayWord={onPlayAudio}
                mode="full"
                savedWords={savedWordFlags}
                onBookmarkWord={onBookmarkWord}
              />
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SpeakCheckButton
                targetText={ext.text.split(/[.!?]/)[0] || st.t}
                onSuccess={() => {
                  onAwardXp(5);
                  onPlayTone('correct');
                }}
              />
            </div>

            {showTranslation && (
              <div className="mt-3 rounded-xl border border-[var(--gold)]/35 bg-[var(--bg-elev)] p-3 text-sm leading-relaxed text-[var(--mut)] animate-fadeIn">
                <span className="mr-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                  English Support:
                </span>
                {ext.translation}
              </div>
            )}

            <details className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <summary className="cursor-pointer text-sm font-semibold text-[var(--ink)]">
                Vocabulary from the text ({st.words.length})
              </summary>
              <div className="mt-3">
                <div className="flex flex-wrap gap-1.5">
                  {st.words.map((w, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setWordTip(w as [string, string]);
                        onPlayAudio(w[0].replace(/[.,!?]/g, ''));
                      }}
                      className="min-h-[32px] rounded-full border border-[var(--line)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
                    >
                      {w[0]}
                    </button>
                  ))}
                </div>
                {wordTip && (
                  <div className="mt-2.5 rounded-xl border border-[var(--ok)]/40 bg-[var(--ok-bg)] p-2.5 text-xs text-[var(--ink)]">
                    <b className="sl">{wordTip[0]}</b> → {wordTip[1]}
                  </div>
                )}
              </div>
            </details>

            <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-4">
              <div className="flex items-center justify-between">
                <b className="text-sm text-[var(--ink)]">Reading Comprehension</b>
                <span className="text-xs font-bold text-[var(--gold)] tabular-nums">
                  {readScore}/{ext.questions.length} best score
                </span>
              </div>

              {ext.questions.map((q, qi) => {
                const fb = answers[qi];
                return (
                  <div key={qi} className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5">
                    <h3 className="text-sm font-bold text-[var(--ink)]">
                      {qi + 1}.{' '}
                      <InteractiveSloveneText
                        text={q.q}
                        onPlayWord={onPlayAudio}
                        mode="full"
                        savedWords={savedWordFlags}
                        onBookmarkWord={onBookmarkWord}
                      />
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {q.opts.map((o, oi) => (
                        <button
                          key={oi}
                          type="button"
                          disabled={!!fb}
                          onClick={() => {
                            if (fb) return;
                            const ok = oi === q.a;
                            const nextFeedback = {
                              ...answers,
                              [qi]: { pick: oi, ok },
                            };
                            setReaderFeedback((prev) => ({
                              ...prev,
                              [st.id]: nextFeedback,
                            }));
                            if (ok) {
                              onAwardXp(5);
                              onPlayTone('correct');
                            } else {
                              onPlayTone('gentle');
                            }
                            const nextCorrectCount = Object.values(nextFeedback).filter((x) => x.ok).length;
                            if (Object.keys(nextFeedback).length === ext.questions.length || nextCorrectCount === ext.questions.length) {
                              onCompleteReading(st.id, nextCorrectCount, ext.questions.length);
                            }
                          }}
                          className={`w-full rounded-lg border p-2.5 text-left text-sm transition-colors ${
                            fb
                              ? oi === q.a
                                ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)] font-semibold'
                                : oi === fb.pick
                                ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                                : 'border-[var(--line)] bg-[var(--card)] opacity-70'
                              : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]'
                          }`}
                        >
                          <InteractiveSloveneText text={o} mode="hover" />
                        </button>
                      ))}
                    </div>
                    {fb && (
                      <div className={`mt-2 rounded-lg p-2.5 text-xs ${fb.ok ? 'bg-[var(--ok-bg)] text-[var(--ok)]' : 'bg-[var(--gold-bg)] text-[var(--ink)]'}`}>
                        <b>{fb.ok ? 'Correct!' : 'Not quite.'}</b>{' '}
                        <InteractiveSloveneText
                          text={q.why}
                          onPlayWord={onPlayAudio}
                          mode="full"
                          savedWords={savedWordFlags}
                          onBookmarkWord={onBookmarkWord}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setReaderFeedback((prev) => ({ ...prev, [st.id]: {} }))}
                  className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
                >
                  ↻ Try questions again
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevStory}
                    onClick={() => {
                      if (!prevStory) return;
                      if (tierFilter !== 'All' && tierFilter !== prevStory.tier) {
                        setTierFilter('All');
                      }
                      selectStory(prevStory.id);
                    }}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Easier
                  </button>
                  <button
                    type="button"
                    disabled={!nextStory}
                    onClick={() => {
                      if (!nextStory) return;
                      if (tierFilter !== 'All' && tierFilter !== nextStory.tier) {
                        setTierFilter('All');
                      }
                      selectStory(nextStory.id);
                    }}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-3.5 text-xs font-semibold text-[var(--on)] disabled:opacity-40"
                  >
                    Next Step ({nextStory ? nextStory.tier : 'End'})
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Real-World Slovene Immersion Shelf */}
      <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[var(--gold)]" />
          <div>
            <h2 className="text-base font-bold text-[var(--ink)]">Real-World Slovene Immersion Shelf</h2>
            <p className="text-xs text-[var(--mut)]">
              Pair daily study with authentic public dictionaries, simplified news, and radio from Slovenia
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {IMMERSION_RESOURCES.map((res) => (
            <a
              key={res.name}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 transition-colors hover:border-[var(--gold)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[var(--gold)]">{res.type}</span>
                  <span className="text-[var(--mut)]">{res.lvl}</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[var(--ink)] group-hover:text-[var(--gold)]">
                  <span>{res.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--mut)]">{res.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
