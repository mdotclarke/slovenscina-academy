import React, { useState } from 'react';
import { CheckCircle2, Compass, Sparkles, X } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import type { CEFRTier } from '../types';

interface PlacementQuestion {
  tier: CEFRTier;
  q: string;
  slPrompt?: string;
  opts: string[];
  a: number;
}

const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    tier: 'A1',
    q: 'How do you greet a friend and ask their name informally in Slovene?',
    opts: ['Živjo! Kako ti je ime?', 'Nasvidenje, dober večer!', 'Koliko stane kava?'],
    a: 0,
  },
  {
    tier: 'A1',
    q: 'Complete the café order: "Eno ___, prosim." (one coffee)',
    opts: ['kava', 'kavo', 'kave'],
    a: 1,
  },
  {
    tier: 'A2',
    q: 'Which sentence expresses "The two of us were in Bled yesterday"?',
    opts: ['Midva sva bila včeraj na Bledu.', 'Mi smo bili včeraj na Bledu.', 'Jaz sem bil včeraj na Bledu.'],
    a: 0,
  },
  {
    tier: 'A2',
    q: 'Choose the right preposition + case for "without sugar":',
    slPrompt: 'Kava brez ___',
    opts: ['sladkor', 'sladkorjem', 'sladkorja'],
    a: 2,
  },
  {
    tier: 'B1',
    q: 'What is the natural meaning of "Čeprav je deževalo, smo šli na sprehod"?',
    opts: [
      'Because it rained, we stayed inside.',
      'Although it was raining, we went for a walk.',
      'Before it rains, we will go for a walk.',
    ],
    a: 1,
  },
  {
    tier: 'B2',
    q: 'Select the accurate formal connector structure meaning "not only X, but also Y":',
    opts: ['ne zgolj X, temveč tudi Y', 'kljub X, zato Y', 'preden X, medtem Y'],
    a: 0,
  },
  {
    tier: 'C1',
    q: 'In Slovene journalism, what does "Po poročanju naj bi dogovor podpisali jutri" signal?',
    opts: [
      'A confirmed direct order',
      'An unverified or reported claim ("reportedly")',
      'An impossible conditional in the past',
    ],
    a: 1,
  },
  {
    tier: 'C2',
    q: 'Pick the true Slovene meaning of the false-friend expression "aktualno vprašanje":',
    opts: [
      'A real/actual factual error',
      'A current/topical issue of the moment',
      'An outdated legal rule',
    ],
    a: 1,
  },
];

const TIER_RECOMMENDATIONS: Record<CEFRTier, { label: string; moduleId: number; readingHint: string }> = {
  A1: { label: 'A1 · Beginner Foundations', moduleId: 1, readingHint: 'Reading Step 1: Živjo, jaz sem Luka!' },
  A2: { label: 'A2 · Elementary Communication', moduleId: 12, readingHint: 'Reading Step 4: Načrti za nedeljo' },
  B1: { label: 'B1 · Independent Fluency', moduleId: 22, readingHint: 'Reading Step 7: Na sobotni tržnici' },
  B2: { label: 'B2 · Upper-Intermediate', moduleId: 31, readingHint: 'Reading Step 10: Mesto in trajnost' },
  C1: { label: 'C1 · Advanced Competence', moduleId: 35, readingHint: 'Reading Step 12: Plečnikova Ljubljana' },
  C2: { label: 'C2 · Near-Native Mastery', moduleId: 53, readingHint: 'Reading Step 13: Dvojina kot prostor bližine' },
};

function computeRecommendedTier(correctCount: number): CEFRTier {
  if (correctCount >= 8) return 'C2';
  if (correctCount >= 7) return 'C1';
  if (correctCount >= 6) return 'B2';
  if (correctCount >= 5) return 'B1';
  if (correctCount >= 3) return 'A2';
  return 'A1';
}

interface PlacementModalProps {
  open: boolean;
  onClose: () => void;
  onApplyPlacement: (tier: CEFRTier, startModuleId: number) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
}

export const PlacementModal: React.FC<PlacementModalProps> = ({
  open,
  onClose,
  onApplyPlacement,
  onPlayTone,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const q = PLACEMENT_QUESTIONS[stepIdx];
  const recommendedTier = computeRecommendedTier(score);
  const rec = TIER_RECOMMENDATIONS[recommendedTier];
  const recMod = MODULES.find((m) => m.id === rec.moduleId) || MODULES[0];

  const reset = () => {
    setStepIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          reset();
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-lg rounded-3xl border border-[var(--gold)]/55 bg-[var(--card)] p-5 sm:p-6 text-[var(--ink)] shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
            <Compass className="h-4 w-4" />
            CEFR Level Placement Check
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              onClose();
            }}
            aria-label="Close placement check"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!done ? (
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between text-xs text-[var(--mut)]">
              <span>
                Question {stepIdx + 1} of {PLACEMENT_QUESTIONS.length} · Testing {q.tier}
              </span>
              <span className="font-bold text-[var(--gold)] tabular-nums">{score} correct</span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--acc)] to-[var(--gold)] transition-all duration-300"
                style={{ width: `${((stepIdx + 1) / PLACEMENT_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">{q.q}</h2>
              {q.slPrompt && (
                <p className="sl mt-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2 text-sm font-semibold text-[var(--gold)]">
                  {q.slPrompt}
                </p>
              )}
            </div>

            <div className="space-y-2">
              {q.opts.map((opt, idx) => {
                const answered = picked !== null;
                const isCorrect = idx === q.a;
                const isPicked = idx === picked;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      if (answered) return;
                      setPicked(idx);
                      if (isCorrect) {
                        setScore((s) => s + 1);
                        onPlayTone('correct');
                      } else {
                        onPlayTone('gentle');
                      }
                    }}
                    className={`w-full rounded-xl border p-3 text-left text-sm transition-colors ${
                      answered
                        ? isCorrect
                          ? 'border-[var(--ok)] bg-[var(--ok-bg)] font-semibold text-[var(--ok)]'
                          : isPicked
                          ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] opacity-60'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <button
                type="button"
                onClick={() => {
                  if (stepIdx + 1 >= PLACEMENT_QUESTIONS.length) {
                    setDone(true);
                  } else {
                    setStepIdx((i) => i + 1);
                    setPicked(null);
                  }
                }}
                className="min-h-[44px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-sm font-semibold text-[var(--on)]"
              >
                {stepIdx + 1 >= PLACEMENT_QUESTIONS.length ? 'See My Recommended Level →' : 'Next Question →'}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-[var(--gold)]/45 bg-[var(--bg-elev)] p-4 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ok)]">
                <CheckCircle2 className="h-4 w-4" />
                Diagnostic Complete ({score}/{PLACEMENT_QUESTIONS.length})
              </div>
              <h2 className="mt-1 text-2xl font-black text-[var(--gold)]">
                Recommended: {recommendedTier}
              </h2>
              <p className="text-xs text-[var(--mut)]">{rec.label}</p>
            </div>

            <div className="space-y-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5 text-xs">
              <div>
                <b className="text-[var(--ink)]">Suggested Starting Course:</b>{' '}
                <span className="text-[var(--gold)]">
                  Module {recMod.id}: {recMod.t}
                </span>
              </div>
              <div>
                <b className="text-[var(--ink)]">Suggested Reading Studio Step:</b>{' '}
                <span className="text-[var(--mut)]">{rec.readingHint}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={reset}
                className="min-h-[42px] flex-1 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] text-xs font-semibold text-[var(--ink)]"
              >
                Retake Check
              </button>
              <button
                type="button"
                onClick={() => {
                  onApplyPlacement(recommendedTier, recMod.id);
                  reset();
                }}
                className="inline-flex min-h-[42px] flex-[1.5] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-xs font-semibold text-[var(--on)]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Set {recommendedTier} as Active Path (+15 XP)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
