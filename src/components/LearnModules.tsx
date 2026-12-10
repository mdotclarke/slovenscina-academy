import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { CEFR_LEVELS, GENDER_LABELS, MODULES } from '../data/curriculum';
import { CEFR_CANDO_MILESTONES, diagnoseSloveneMistake } from '../data/grammarReference';
import { getGuardian } from '../data/mascot';
import type { CEFRTier, CurriculumModule, UserState, VocabItem } from '../types';
import { fuzzyMatch, hasSloveneTtsVoice, normText, shuffle } from '../utils/storage';
import { AudioButton, VocabVisualBadge } from './AudioButton';
import { DragonCompanion } from './DragonCompanion';
import { InteractiveSloveneText } from './InteractiveSloveneText';

interface QuizQuestion {
  t: 'mc' | 'ord' | 'ty' | 'letters';
  q: string;
  big: string;
  sp?: boolean;
  a: string;
  o?: string[];
  tiles?: string[];
  hint: string;
  w: VocabItem & { k: string };
}

function buildModuleQuestions(mod: CurriculumModule, mistakes: Record<string, number>): QuizQuestion[] {
  const ws = mod.w.map((w, i) => ({ ...w, k: `${mod.id}:${i}` }));
  const allPool = MODULES.flatMap((m) => m.w);
  const modePool = shuffle([0, 1, 2, 3, 4, 0, 1, 2, 3, 4]);

  const pickOpts = (w: VocabItem, field: 'sl' | 'en'): string[] => {
    const local = shuffle(ws.filter((x) => x.sl !== w.sl)).map((x) => x[field]);
    const global = shuffle(allPool.filter((x) => x[field] !== w[field])).map((x) => x[field]);
    return shuffle([...new Set([w[field], ...local, ...global])].slice(0, 4));
  };

  const qs: QuizQuestion[] = [];
  ws.slice()
    .sort((a, b) => (mistakes[b.k] || 0) - (mistakes[a.k] || 0))
    .forEach((w, i) => {
      const mode = modePool[i % modePool.length];
      const words = w.x.split(' ');
      const singleWord = w.sl.replace(/[.,!?…]/g, '').trim();

      if (mode === 1) {
        qs.push({
          t: 'mc',
          q: 'Choose the matching Slovene expression',
          big: w.en,
          a: w.sl,
          o: pickOpts(w, 'sl'),
          hint: `Focus on "${w.sl}" (${w.p}).`,
          w,
        });
      } else if (mode === 2 && words.length >= 3 && words.length <= 9) {
        const extra = shuffle(['sem', 'si', 'je', 'v', 'na', 'z', 'ali', 'ker']).filter(
          (tok) => !words.some((x) => normText(x) === normText(tok))
        );
        qs.push({
          t: 'ord',
          q: 'Sentence Builder: Arrange the words',
          big: w.xe,
          a: w.x,
          tiles: shuffle([...words, ...extra.slice(0, 2)]),
          hint: 'Notice clitics and case endings.',
          w,
        });
      } else if (mode === 3 && !/…|\//.test(w.sl)) {
        qs.push({
          t: 'ty',
          q: 'Active Recall: Write the Slovene phrase',
          big: w.en,
          a: w.sl,
          hint: `Starts with "${w.sl.slice(0, 2)}…" · /${w.p}/`,
          w,
        });
      } else if (mode === 4 && singleWord.length >= 4 && singleWord.length <= 11 && !/\s|\//.test(singleWord)) {
        const letters = singleWord.split('');
        const extraLetters = shuffle(['č', 'š', 'ž', 'a', 'e', 'i', 'k', 'm', 'n', 'r', 's', 't']).slice(0, 2);
        qs.push({
          t: 'letters',
          q: 'Letter Scramble: Spell the Slovene word',
          big: w.en,
          a: singleWord,
          tiles: shuffle([...letters, ...extraLetters]),
          hint: `Pronounced /${w.p}/.`,
          w,
        });
      } else {
        qs.push({
          t: 'mc',
          q: 'Listening & Comprehension: What does this mean?',
          big: w.sl,
          sp: true,
          a: w.en,
          o: pickOpts(w, 'en'),
          hint: `Context: "${w.x}"`,
          w,
        });
      }
    });
  return shuffle(qs);
}

interface LearnModulesProps {
  state: UserState;
  filterTier: 'All' | CEFRTier;
  onChangeFilter: (f: 'All' | CEFRTier) => void;
  activeModuleId: number | null;
  onOpenModule: (id: number) => void;
  onCloseModule: () => void;
  onOpenGlossary: (tag: string) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
  onGradeQuestion: (vocabKey: string, ok: boolean) => void;
  onFinishModule: (mod: CurriculumModule, scorePct: number) => void;
}

export const LearnModules: React.FC<LearnModulesProps> = ({
  state,
  filterTier,
  onChangeFilter,
  activeModuleId,
  onOpenModule,
  onCloseModule,
  onOpenGlossary,
  onPlayAudio,
  onPlayTone,
  onGradeQuestion,
  onFinishModule,
}) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [qs, setQs] = useState<QuizQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; pick?: number; val?: string } | null>(null);
  const [ordChosen, setOrdChosen] = useState<number[]>([]);
  const [typeVal, setTypeVal] = useState('');
  const [hintShown, setHintShown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const activeMod = activeModuleId ? MODULES.find((m) => m.id === activeModuleId) || null : null;
  const guardian = getGuardian(state);

  const startModule = (modId: number) => {
    setStep(0);
    setQs([]);
    setQIdx(0);
    setScore(0);
    setFb(null);
    setOrdChosen([]);
    setTypeVal('');
    setHintShown(false);
    onOpenModule(modId);
  };

  if (activeMod) {
    const topBar = (
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onCloseModule}
          className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
        >
          ✕ Exit Module
        </button>
        <span className="text-xs font-bold text-[var(--mut)]">
          {activeMod.tier} · Module {activeMod.id}
        </span>
      </div>
    );

    if (step === 0) {
      return (
        <div className="space-y-4">
          {topBar}
          <div className="rounded-[20px] border border-[var(--acc)]/50 bg-[var(--acc-soft)] p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">{activeMod.lvl}</div>
            <h2 className="mt-1 text-lg font-bold text-[var(--ink)]">{activeMod.t}</h2>
            <p className="mt-1 text-sm text-[var(--mut)]">{activeMod.desc}</p>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-[var(--gold)]">
              {activeMod.lessons.map((les) => (
                <span key={les.id} className="rounded-lg bg-[var(--bg-elev)]/60 px-2.5 py-1 font-medium">
                  {les.id} {les.title}
                </span>
              ))}
            </div>
          </div>

          {activeMod.lab?.culture && (
            <div className="rounded-2xl border border-[var(--gold)]/35 bg-[var(--gold-bg)] px-4 py-3 text-xs leading-relaxed text-[var(--ink)]">
              <div className="font-bold text-[var(--gold)]">🇸🇮 Cultural &amp; Real-Life Spotlight</div>
              <p className="mt-1 text-[var(--ink)]/90">{activeMod.lab.culture}</p>
            </div>
          )}

          {!hasSloveneTtsVoice() && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2 text-[11px] text-[var(--mut)]">
              Tip: Your browser has no built-in Slovene (`sl-SI`) voice installed—use the italic phonetic guide beside each phrase as your stress reference.
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">Key Expressions &amp; Audio</h2>
              <p className="text-xs text-[var(--mut)]">Hear each phrase in context · stressed syllables shown in phonetics</p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
            >
              Grammar →
            </button>
          </div>

          <div className="divide-y divide-[var(--line)] rounded-[20px] border border-[var(--line)] bg-[var(--card)] px-4 py-1 shadow-[var(--shadow)]">
            {activeMod.w.map((w, idx) => (
              <div key={idx} className="flex items-start gap-3 py-3">
                <VocabVisualBadge slWord={w.sl} enWord={w.en} tier={activeMod.tier} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <b className="sl text-base text-[var(--ink)]" lang="sl">
                      {w.sl}
                    </b>
                    {w.g && (
                      <button
                        type="button"
                        onClick={() => onOpenGlossary('gender')}
                        className="rounded border border-[var(--line)] px-1.5 py-0.5 text-[11px] text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--gold)]"
                      >
                        {GENDER_LABELS[w.g]}
                      </button>
                    )}
                  </div>
                  <div className="text-xs text-[var(--mut)]">
                    <i>{w.p}</i> · <b className="text-[var(--ink)]">{w.en}</b>
                  </div>
                  <div className="sl mt-1 text-xs text-[var(--mut)]" lang="sl">
                    {w.x} — {w.xe}
                  </div>
                  <div className="mt-2">
                    <AudioButton text={w.x} label="Example" onPlay={onPlayAudio} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {activeMod.lab && (
            <div className="space-y-2 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 shadow-[var(--shadow)]">
              <h3 className="text-base font-bold text-[var(--ink)]">Communicative Learning Lab</h3>
              <details className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                <summary className="cursor-pointer text-sm font-semibold">🗣️ Model dialogue</summary>
                <div className="mt-2 space-y-2">
                  {activeMod.lab.dialogue.map((line, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <b className="sl text-sm text-[var(--ink)]">
                          <InteractiveSloveneText text={line[0]} onPlayWord={onPlayAudio} mode="full" />
                        </b>
                        <div className="text-[var(--mut)]">{line[1]}</div>
                      </div>
                      <AudioButton text={line[0]} onPlay={onPlayAudio} compact />
                    </div>
                  ))}
                </div>
              </details>
              <details className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                <summary className="cursor-pointer text-sm font-semibold">📖 Short reading (hover words for definitions)</summary>
                <p className="sl mt-2 text-sm leading-relaxed text-[var(--ink)]">
                  <InteractiveSloveneText text={activeMod.lab.reading} onPlayWord={onPlayAudio} mode="full" />
                </p>
                <div className="mt-2">
                  <AudioButton text={activeMod.lab.reading} label="Listen to reading" onPlay={onPlayAudio} />
                </div>
              </details>
              <details className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                <summary className="cursor-pointer text-sm font-semibold">🎙️ Pronunciation &amp; Speaking prompt</summary>
                <p className="mt-2 text-xs text-[var(--ink)]">{activeMod.lab.pron}</p>
                <p className="mt-2 border-t border-[var(--line)] pt-2 text-xs text-[var(--gold)]">
                  <b>Try it:</b> {activeMod.lab.prompt}
                </p>
              </details>
              <details className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                <summary className="cursor-pointer text-sm font-semibold">🇸🇮 Cultural insight</summary>
                <p className="mt-2 text-xs text-[var(--mut)]">{activeMod.lab.culture}</p>
              </details>
            </div>
          )}

          <button
            type="button"
            onClick={() => setStep(1)}
            className="min-h-[46px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
          >
            Continue to Grammar →
          </button>
        </div>
      );
    }

    if (step === 1) {
      return (
        <div className="space-y-4">
          {topBar}
          <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">{activeMod.lvl}</span>
              <button
                type="button"
                onClick={() => onOpenGlossary(activeMod.tag)}
                className="rounded border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                ℹ️ {activeMod.tag}
              </button>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[var(--ink)]">{activeMod.g.t}</h2>
            <div
              className="prose-sm mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink)] [&_table]:w-full [&_table]:border-collapse [&_td]:border-b [&_td]:border-[var(--line)] [&_td]:p-2 [&_th]:border-b [&_th]:border-[var(--line)] [&_th]:p-2 [&_th]:text-left [&_th]:text-xs [&_th]:text-[var(--mut)]"
              dangerouslySetInnerHTML={{ __html: activeMod.g.h }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setQs(buildModuleQuestions(activeMod, state.mis));
              setQIdx(0);
              setScore(0);
              setFb(null);
              setOrdChosen([]);
              setTypeVal('');
              setHintShown(false);
              setStep(2);
            }}
            className="min-h-[46px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
          >
            Start Module Practice →
          </button>
        </div>
      );
    }

    if (step === 3) {
      const pct = Math.round((score / Math.max(1, qs.length)) * 100);
      const pass = pct >= 60;
      const nextMod = MODULES[MODULES.findIndex((m) => m.id === activeMod.id) + 1];
      return (
        <div className="space-y-4">
          {topBar}
          <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 text-center shadow-[var(--shadow)]">
            <div className="mb-3 flex justify-center">
              <DragonCompanion
                stageObj={guardian}
                equippedCosmetic={state.equippedCosmetic}
                size={82}
                mood={pass ? 'celebrate' : 'encourage'}
                trackGaze
                showShadow
                aura
                onClick={() => onPlayAudio(guardian.slBattleCry || 'Odlično!')}
                title="Tap Triglavček!"
              />
            </div>
            <h1 className="text-3xl font-bold text-[var(--ink)] tabular-nums">{pct}% Score</h1>
            <p className="mt-1 text-sm text-[var(--ink)]">
              <b>{score} of {qs.length}</b> correct · +{score * 10} XP{pass ? ' · +15 Bonus XP & +12 Dragon Essence' : ''}
            </p>
            <p className="mt-2 text-xs text-[var(--mut)]">
              {pass
                ? `${guardian.sl} celebrates: Module completed & flashcards unlocked!`
                : `${guardian.sl} says: Aim for 60%+ to complete this module—we'll nail it together!`}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {nextMod && (
                <button
                  type="button"
                  onClick={() => startModule(nextMod.id)}
                  className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
                >
                  Next: {nextMod.e} {nextMod.t}
                </button>
              )}
              <button
                type="button"
                onClick={() => startModule(activeMod.id)}
                className="min-h-[44px] flex-1 rounded-xl border border-[var(--gold)]/50 px-4 text-sm font-semibold text-[var(--gold)]"
              >
                Practise Again
              </button>
            </div>
          </div>
        </div>
      );
    }

    const q = qs[qIdx];
    if (!q) return null;

    const submitGrade = (ok: boolean, pick?: number, val?: string) => {
      if (fb) return;
      if (ok) setScore((s) => s + 1);
      setFb({ ok, pick, val });
      onGradeQuestion(q.w.k, ok);
      onPlayTone(ok ? 'correct' : 'gentle');
    };

    return (
      <div className="space-y-4">
        {topBar}
        <div className="h-2 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--acc)] to-[var(--gold)] transition-all"
            style={{ width: `${(qIdx / qs.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-[var(--mut)] tabular-nums">
          {q.q} · {qIdx + 1}/{qs.length}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <div className="sl text-2xl font-bold text-[var(--ink)]">{q.big}</div>
          {q.sp && <AudioButton text={q.big} onPlay={onPlayAudio} compact />}
        </div>

        {q.t === 'mc' && q.o && (
          <div className="space-y-2">
            {q.o.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={!!fb}
                onClick={() => submitGrade(opt === q.a, idx)}
                className={`w-full rounded-xl border p-3.5 text-left text-sm font-medium ${
                  fb
                    ? opt === q.a
                      ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                      : idx === fb.pick
                      ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] opacity-70'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {(q.t === 'ord' || q.t === 'letters') && q.tiles && (
          <div className="space-y-3">
            <div className="flex min-h-[48px] flex-wrap gap-2 rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg-elev)] p-2.5">
              {ordChosen.length ? (
                ordChosen.map((tileIdx, pos) => (
                  <button
                    key={pos}
                    type="button"
                    disabled={!!fb}
                    onClick={() => setOrdChosen((prev) => prev.filter((_, p) => p !== pos))}
                    className="sl rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-sm font-medium"
                  >
                    {q.tiles![tileIdx]}
                  </button>
                ))
              ) : (
                <span className="text-xs text-[var(--mut)]">Tap tiles below in order…</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {q.tiles.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={!!fb || ordChosen.includes(i)}
                  onClick={() => setOrdChosen((prev) => [...prev, i])}
                  className="sl rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-sm font-medium disabled:opacity-35"
                >
                  {t}
                </button>
              ))}
            </div>
            {!fb && (
              <button
                type="button"
                onClick={() => {
                  if (!ordChosen.length) return;
                  const ans = ordChosen.map((i) => q.tiles![i]).join(q.t === 'letters' ? '' : ' ');
                  submitGrade(fuzzyMatch(ans, q.a, !!state.strictDiacritics), undefined, ans);
                }}
                className="min-h-[44px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
              >
                Check Answer
              </button>
            )}
          </div>
        )}

        {q.t === 'ty' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (fb || !typeVal.trim()) return;
              submitGrade(fuzzyMatch(typeVal, q.a, !!state.strictDiacritics), undefined, typeVal);
            }}
            className="space-y-2.5"
          >
            <input
              type="text"
              disabled={!!fb}
              value={fb?.val ?? typeVal}
              onChange={(e) => setTypeVal(e.target.value)}
              placeholder="Write the Slovene phrase…"
              className="sl min-h-[46px] w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-base"
            />
            {!fb && (
              <>
                <div className="flex items-center gap-1.5">
                  {['č', 'š', 'ž'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setTypeVal((v) => v + c)}
                      className="sl h-8 min-w-[34px] rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] text-sm font-semibold"
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
                >
                  Check Answer
                </button>
              </>
            )}
          </form>
        )}

        {!fb && (
          <div className="space-y-2">
            {hintShown && (
              <div className="flex items-center gap-2.5 rounded-xl border border-[var(--gold)]/35 bg-[var(--gold-bg)] p-3 text-xs animate-fadeIn">
                <DragonCompanion
                  stageObj={guardian}
                  equippedCosmetic={state.equippedCosmetic}
                  size={34}
                  mood="thinking"
                  interactive={false}
                  trackGaze={false}
                  showShadow={false}
                />
                <div>
                  <b className="text-[var(--gold)]">Triglavček’s Tip:</b> {q.hint}
                </div>
              </div>
            )}
            <button
              type="button"
              disabled={hintShown}
              onClick={() => setHintShown(true)}
              className="min-h-[40px] w-full rounded-xl border border-[var(--gold)]/45 text-xs font-semibold text-[var(--gold)] disabled:opacity-50"
            >
              Ask Triglavček for a Tip
            </button>
          </div>
        )}

        {fb && (
          <div className="space-y-3 animate-fadeIn">
            <div
              className={`rounded-xl border p-3 text-xs ${
                fb.ok ? 'border-[var(--ok)]/40 bg-[var(--ok-bg)]' : 'border-[var(--bad)]/40 bg-[var(--bad-bg)]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <DragonCompanion
                  stageObj={guardian}
                  equippedCosmetic={state.equippedCosmetic}
                  size={40}
                  mood={fb.ok ? 'happy' : 'encourage'}
                  interactive={false}
                  trackGaze={false}
                  showShadow={false}
                />
                <div className="min-w-0 flex-1">
                  <b className={fb.ok ? 'text-[var(--ok)]' : 'text-[var(--bad)]'}>
                    {fb.ok ? 'Odlično! Correct · +10 XP' : `Not quite — Target: ${q.a}`}
                  </b>
                  {!fb.ok && fb.val && (
                    <div className="mt-1 text-[var(--gold)]">
                      Triglavček noticed: {diagnoseSloveneMistake(fb.val, q.a, activeMod.tag)}
                    </div>
                  )}
                  <div className="mt-1 text-[var(--mut)]">
                    <b className="sl text-[var(--ink)]">{q.w.sl}</b> = {q.w.en} · <span className="sl">{q.w.x}</span>
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <AudioButton text={q.w.x} label="Hear example" onPlay={onPlayAudio} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (qIdx + 1 >= qs.length) {
                  const pct = Math.round((score / qs.length) * 100);
                  onFinishModule(activeMod, pct);
                  setStep(3);
                } else {
                  setQIdx((i) => i + 1);
                  setFb(null);
                  setOrdChosen([]);
                  setTypeVal('');
                  setHintShown(false);
                }
              }}
              className="min-h-[46px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
            >
              {qIdx + 1 >= qs.length ? 'See Results' : 'Continue →'}
            </button>
          </div>
        )}
      </div>
    );
  }

  const tierFiltered = filterTier === 'All' ? MODULES : MODULES.filter((m) => m.tier === filterTier);
  const qLower = searchQuery.trim().toLowerCase();
  const list = tierFiltered.filter((m) => {
    const isDone = state.done[m.id] != null;
    if (statusFilter === 'todo' && isDone) return false;
    if (statusFilter === 'done' && !isDone) return false;
    if (!qLower) return true;
    return (
      m.t.toLowerCase().includes(qLower) ||
      m.sl.toLowerCase().includes(qLower) ||
      m.desc.toLowerCase().includes(qLower) ||
      m.tag.toLowerCase().includes(qLower)
    );
  });
  const cefrInfo = CEFR_LEVELS.find((c) => c.code === filterTier);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="sl text-2xl font-bold text-[var(--ink)]">A1–C2 Curriculum</h1>
        <p className="text-sm text-[var(--mut)]">{MODULES.length} structured modules across all 6 CEFR levels</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((f) => {
          const count = f === 'All' ? MODULES.length : MODULES.filter((m) => m.tier === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onChangeFilter(f)}
              className={`min-h-[34px] rounded-full border px-3 text-xs font-semibold transition-colors ${
                filterTier === f
                  ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                  : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
              }`}
            >
              {f} ({count})
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--mut)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search modules, topics, or grammar tags..."
            aria-label="Search modules"
            className="min-h-[36px] w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--mut)] focus:border-[var(--gold)] focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5">
          {(
            [
              ['all', 'All'],
              ['todo', 'To Do'],
              ['done', 'Completed'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`min-h-[36px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                statusFilter === key
                  ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                  : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {cefrInfo && (
        <div className="rounded-[20px] border border-[var(--acc)]/50 bg-[var(--acc-soft)] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--gold)]">
            <span>
              {cefrInfo.code} · {cefrInfo.sl}
            </span>
            <span>{tierFiltered.length} modules</span>
          </div>
          <h2 className="text-lg font-bold text-[var(--ink)]">{cefrInfo.name}</h2>
          <p className="text-xs text-[var(--mut)]">{cefrInfo.desc}</p>
          {CEFR_CANDO_MILESTONES[cefrInfo.code] && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)]/75 p-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                What You Can Do by Finishing {cefrInfo.code}
              </div>
              <ul className="mt-1.5 space-y-1 text-xs text-[var(--ink)]/90">
                {CEFR_CANDO_MILESTONES[cefrInfo.code].map((goal) => (
                  <li key={goal} className="flex items-start gap-1.5">
                    <span className="text-[var(--ok)]">✓</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {list.length === 0 && (
        <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 text-center text-xs text-[var(--mut)]">
          No modules match this filter. Try clearing your search or switching status.
        </div>
      )}

      <div className="space-y-3">
        {list.map((l) => {
          const isDone = state.done[l.id] != null;
          const isCur = state.activeId === l.id;
          return (
            <div
              key={l.id}
              className={`rounded-[20px] border p-4 shadow-[var(--shadow)] ${
                isCur
                  ? 'border-[var(--gold)] bg-[var(--card)]'
                  : isDone
                  ? 'border-[var(--ok)]/35 bg-[var(--card)]'
                  : 'border-[var(--line)] bg-[var(--card)]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] text-xl">
                    {isDone ? '✅' : l.e}
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                      {l.lvl} {isDone ? `· ${state.done[l.id]}%` : ''}
                    </div>
                    <h2 className="text-base font-bold text-[var(--ink)]">
                      {l.id}. {l.t}
                    </h2>
                    <p className="sl text-xs text-[var(--mut)]">
                      {l.sl}{' '}
                      <button
                        type="button"
                        onClick={() => onOpenGlossary(l.tag)}
                        className="ml-1 rounded border border-[var(--line)] px-1.5 py-0.5 text-[10px] hover:border-[var(--gold)] hover:text-[var(--gold)]"
                      >
                        {l.tag}
                      </button>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startModule(l.id)}
                  className={`min-h-[36px] shrink-0 rounded-xl px-3.5 text-xs font-semibold ${
                    isDone
                      ? 'border border-[var(--gold)]/50 text-[var(--gold)]'
                      : 'bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-[var(--on)]'
                  }`}
                >
                  {isDone ? 'Review' : 'Start'}
                </button>
              </div>
              <p className="mt-2.5 text-xs text-[var(--mut)]">{l.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
