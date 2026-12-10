import React, { useMemo, useState } from 'react';
import { CASE_DRILLS, CASES, DECL, MODULES } from '../data/curriculum';
import {
  CLITIC_SCENARIOS,
  diagnoseSloveneMistake,
  PREPOSITION_CASE_MATRIX,
  VERB_CONJUGATIONS,
} from '../data/grammarReference';
import type { CEFRTier, UserState } from '../types';
import { shuffle } from '../utils/storage';

interface GrammarHubProps {
  state: UserState;
  onOpenGlossary: (tag: string) => void;
  onAwardXp: (n: number) => void;
  onRecordGoal: (key: 'moduleQs', amount?: number) => void;
  onMasterRule: (ruleId: string, xpAmount: number) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
}

const DUAL_SPOTLIGHT = {
  id: 'dual_spotlight',
  lvl: 'A1–B1 · Signature Feature',
  title: '📌 The Dual (Dvojina): When Two is Company',
  summary:
    'Slovene retains a distinct grammatical number for exactly two people, things, or concepts.',
  deepDive: `<p>Whenever you refer to <b>two</b> people or objects, Slovene uses dedicated <b>dual endings</b> across pronouns, verbs, nouns, and adjectives:</p>
  <table>
    <tr><th>Person</th><th>Pronoun (m / f)</th><th>Verb <i>biti</i></th><th>Present <i>brati</i> (read)</th></tr>
    <tr><td>1st (we two)</td><td class="sl"><b>midva</b> / medve</td><td class="sl"><b>sva</b></td><td class="sl"><b>bereva</b></td></tr>
    <tr><td>2nd (you two)</td><td class="sl"><b>vidva</b> / vedve</td><td class="sl"><b>sta</b></td><td class="sl"><b>bereta</b></td></tr>
    <tr><td>3rd (they two)</td><td class="sl"><b>onadva</b> / onidve</td><td class="sl"><b>sta</b></td><td class="sl"><b>bereta</b></td></tr>
  </table>`,
  insight:
    'Mixed-gender pairs always default to the masculine dual form: a brother and sister together are <b>midva</b> (we two) and use <b>sva prišla</b>.',
  quiz: [
    {
      q: 'How would you say “We two are reading a book” (two male speakers)?',
      opts: ['Mi beremo knjigo.', 'Vidva bereta knjigo.', 'Midva bereva knjigo.'],
      a: 2,
      why: 'Midva bereva knjigo uses the 1st-person dual pronoun midva and dual verb ending -va.',
    },
    {
      q: 'Which phrase correctly means “two good coffees” (kava = feminine)?',
      opts: ['dva dobra čaja', 'dve dobri kavi', 'dve dobre kave'],
      a: 1,
      why: 'Feminine nouns take dve and end in -i in the Nominative/Accusative dual: dve dobri kavi.',
    },
  ],
};

export const GrammarHub: React.FC<GrammarHubProps> = ({
  state,
  onOpenGlossary,
  onAwardXp,
  onRecordGoal,
  onMasterRule,
  onPlayTone,
}) => {
  const [tab, setTab] = useState<'decl' | 'verbs' | 'clitics' | 'drills' | 'rules'>('decl');
  const [declIdx, setDeclIdx] = useState(0);
  const [verbIdx, setVerbIdx] = useState(0);
  const [cliticIdx, setCliticIdx] = useState(0);
  const [cliticVariantIdx, setCliticVariantIdx] = useState(0);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillFb, setDrillFb] = useState<{ ok: boolean; pick: string } | null>(null);
  const [drillHint, setDrillHint] = useState(false);

  const [openRuleId, setOpenRuleId] = useState<string | null>(null);
  const [ruleTierFilter, setRuleTierFilter] = useState<'All' | CEFRTier>('All');
  const [drillTagFilter, setDrillTagFilter] = useState<string>('all');
  const [ruleQuizState, setRuleQuizState] = useState<
    Record<string, { qIdx: number; pick: number | null; ok: boolean | null }>
  >({});

  const item = DECL[declIdx];
  const filteredDrills = useMemo(
    () => (drillTagFilter === 'all' ? CASE_DRILLS : CASE_DRILLS.filter((d) => d.tag === drillTagFilter)),
    [drillTagFilter]
  );
  const drill = filteredDrills[drillIdx % Math.max(1, filteredDrills.length)] || CASE_DRILLS[0];

  const allRules = useMemo(() => {
    const moduleRules = MODULES.map((mod) => {
      const sample = mod.w[0];
      const alt = mod.w[1] || mod.w[0];
      const alt2 = mod.w[2] || alt;
      const opts = shuffle([sample.sl, alt.sl, alt2.sl]);
      return {
        id: `mod_${mod.id}`,
        tier: mod.tier,
        lvl: mod.lvl,
        title: `${mod.e} ${mod.g.t}`,
        summary: mod.desc,
        deepDive: mod.g.h,
        insight: `Context anchor: ${sample.x} — ${sample.xe}`,
        quiz: [
          {
            q: `Which Slovene expression conveys: "${sample.en}"?`,
            opts,
            a: opts.indexOf(sample.sl),
            why: `${sample.sl} means "${sample.en}" (${sample.x}).`,
          },
        ],
      };
    });
    return [{ ...DUAL_SPOTLIGHT, tier: 'A2' as CEFRTier }, ...moduleRules];
  }, []);

  const visibleRules = useMemo(
    () => (ruleTierFilter === 'All' ? allRules : allRules.filter((r) => r.tier === ruleTierFilter)),
    [allRules, ruleTierFilter]
  );
  const masteredCount = allRules.filter((r) => state.gramMastered[r.id]).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="sl text-2xl font-bold text-[var(--ink)]">Grammar Reference</h1>
        <p className="text-sm text-[var(--mut)]">Noun declensions, case drills, and interactive grammar rules</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['decl', '📊 Noun Cases'],
            ['verbs', '⚡ Verbs & Aspect'],
            ['clitics', '🧩 Clitics & Prepositions'],
            ['drills', '🎯 Case Drills'],
            ['rules', `📖 All Rules (${masteredCount}/${allRules.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-[36px] rounded-full border px-3 text-xs font-semibold transition-colors ${
              tab === id
                ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'decl' && (
        <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
          <label className="mb-2 block text-xs font-semibold text-[var(--mut)]">Select noun to decline:</label>
          <select
            value={declIdx}
            onChange={(e) => setDeclIdx(Number(e.target.value))}
            className="min-h-[44px] w-full rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-sm text-[var(--ink)]"
          >
            {DECL.map((d, i) => (
              <option key={d.w} value={i}>
                {d.w} — {d.en} ({d.g})
              </option>
            ))}
          </select>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] text-left text-xs uppercase text-[var(--mut)]">
                  <th className="py-2 pr-2">Case</th>
                  <th className="py-2 pr-2">Singular (1)</th>
                  <th className="py-2 pr-2">Dual (2)</th>
                  <th className="py-2">Plural (3+)</th>
                </tr>
              </thead>
              <tbody>
                {CASES.map((c, idx) => (
                  <tr key={c[0]} className="border-b border-[var(--line)] last:border-0">
                    <td className="py-2.5 pr-2">
                      <button
                        type="button"
                        onClick={() => onOpenGlossary(c[2])}
                        className="border-b border-dashed border-[var(--gold)] font-semibold text-[var(--gold)]"
                      >
                        {c[0]}
                      </button>
                      <div className="text-[11px] text-[var(--mut)]">{c[1]}</div>
                    </td>
                    <td className="sl py-2.5 pr-2">{item.s[idx]}</td>
                    <td className="sl py-2.5 pr-2 font-bold text-[var(--gold)]">{item.d[idx]}</td>
                    <td className="sl py-2.5">{item.p[idx]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'verbs' && (() => {
        const verb = VERB_CONJUGATIONS[verbIdx] || VERB_CONJUGATIONS[0];
        return (
          <div className="space-y-4">
            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[var(--mut)]">
                  Select essential Slovene verb:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {VERB_CONJUGATIONS.map((v, idx) => (
                    <button
                      key={v.inf}
                      type="button"
                      onClick={() => setVerbIdx(idx)}
                      className={`min-h-[34px] rounded-xl border px-3 text-xs font-semibold transition-colors ${
                        verbIdx === idx
                          ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                      }`}
                    >
                      <span className="sl">{v.inf}</span> · {v.lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--gold)]/35 bg-[var(--bg-elev)] p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                      {verb.lvl} · {verb.aspectType}
                    </div>
                    <h2 className="sl mt-0.5 text-xl font-bold text-[var(--ink)]">
                      {verb.inf} <span className="text-sm font-normal text-[var(--mut)]">— {verb.en}</span>
                    </h2>
                  </div>
                  {verb.aspectPair && (
                    <div className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-xs">
                      <span className="text-[var(--mut)]">Perfective pair: </span>
                      <b className="sl text-[var(--gold)]">{verb.aspectPair}</b>
                    </div>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[var(--line)] text-left text-[11px] uppercase text-[var(--mut)]">
                        <th className="py-1.5 pr-3">Person</th>
                        <th className="py-1.5 pr-3">Pronoun</th>
                        <th className="py-1.5">Present Tense</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(
                        [
                          ['1st sg.', 'jaz', verb.present.sg1],
                          ['2nd sg.', 'ti', verb.present.sg2],
                          ['3rd sg.', 'on / ona', verb.present.sg3],
                          ['1st dual (2)', 'midva / medve', verb.present.du1],
                          ['1st pl. (3+)', 'mi / me', verb.present.pl1],
                          ['3rd pl. (3+)', 'oni / one', verb.present.pl3],
                        ] as const
                      ).map(([label, pron, form]) => (
                        <tr key={label} className="border-b border-[var(--line)] last:border-0">
                          <td className="py-2 pr-3 text-xs text-[var(--mut)]">{label}</td>
                          <td className="sl py-2 pr-3 text-xs text-[var(--mut)]">{pron}</td>
                          <td className={`sl py-2 font-bold ${label.includes('dual') ? 'text-[var(--gold)]' : 'text-[var(--ink)]'}`}>
                            {form}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-1">
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 text-xs">
                    <div className="text-[10px] font-bold uppercase text-[var(--mut)]">Past (Preteklik)</div>
                    <div className="sl mt-0.5 font-bold text-[var(--ink)]">{verb.past}</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 text-xs">
                    <div className="text-[10px] font-bold uppercase text-[var(--mut)]">Future (Prihodnjik)</div>
                    <div className="sl mt-0.5 font-bold text-[var(--ink)]">{verb.future}</div>
                  </div>
                  <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2.5 text-xs">
                    <div className="text-[10px] font-bold uppercase text-[var(--mut)]">Imperative</div>
                    <div className="sl mt-0.5 font-bold text-[var(--ink)]">{verb.imperative}</div>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--gold)]/35 bg-[var(--gold-bg)] p-3 text-xs text-[var(--ink)]">
                  💡 <b>Grammar Note:</b> {verb.note}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {tab === 'clitics' && (() => {
        const scenario = CLITIC_SCENARIOS[cliticIdx] || CLITIC_SCENARIOS[0];
        const variant = scenario.variants[cliticVariantIdx % scenario.variants.length] || scenario.variants[0];
        return (
          <div className="space-y-4">
            {/* Clitic Slot #2 Explorer */}
            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-[var(--ink)]">2nd-Position Clitics (Naslonke)</h2>
                  <p className="text-xs text-[var(--mut)]">
                    Switch the sentence opener to see why Slovene clitics always lock into Slot #2
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {CLITIC_SCENARIOS.map((sc, i) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => {
                        setCliticIdx(i);
                        setCliticVariantIdx(0);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        cliticIdx === i
                          ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                          : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)]'
                      }`}
                    >
                      {i === 0 ? 'Past Pronouns' : 'Reflexive & Future'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {scenario.variants.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setCliticVariantIdx(i)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      cliticVariantIdx === i
                        ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-[var(--gold)]/35 bg-[var(--bg-elev)] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  {variant.tokens.map((tok, ti) => (
                    <div
                      key={ti}
                      className={`rounded-xl border px-3 py-1.5 text-center ${
                        tok.isClitic
                          ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                          : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)]'
                      }`}
                    >
                      <div className="sl text-base font-bold">{tok.text}</div>
                      {tok.role && (
                        <div className="text-[10px] font-semibold opacity-80">{tok.role}</div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs font-medium text-[var(--ink)]">{variant.en}</p>
                <p className="mt-1.5 text-xs text-[var(--mut)]">💡 {scenario.rule}</p>
              </div>
            </div>

            {/* Preposition -> Case Matrix */}
            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-3">
              <div>
                <h2 className="text-base font-bold text-[var(--ink)]">Prepositions &amp; Case Triggers Matrix</h2>
                <p className="text-xs text-[var(--mut)]">
                  Quick lookup showing which Slovene case follows common prepositions
                </p>
              </div>
              <div className="divide-y divide-[var(--line)] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)]">
                {PREPOSITION_CASE_MATRIX.map((row) => (
                  <div key={row.caseName} className="p-3 text-xs space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <b className="text-sm text-[var(--gold)]">{row.caseName}</b>{' '}
                        <span className="sl text-[var(--mut)]">({row.slName})</span>
                      </div>
                      <span className="sl font-semibold text-[var(--ink)]">{row.questions}</span>
                    </div>
                    <div>
                      <span className="text-[var(--mut)]">Prepositions: </span>
                      <span className="sl font-semibold text-[var(--ink)]">{row.prepositions}</span>
                    </div>
                    <div className="sl text-[var(--ink)]">{row.exampleSl}</div>
                    <div className="text-[11px] text-[var(--mut)]">
                      {row.exampleEn} · <span className="text-[var(--gold)]">{row.tip}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {tab === 'drills' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {['all', 'accusative', 'genitive', 'dative', 'locative', 'instrumental', 'dual'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setDrillTagFilter(tag);
                  setDrillIdx(0);
                  setDrillFb(null);
                  setDrillHint(false);
                }}
                className={`min-h-[30px] rounded-lg border px-2.5 text-xs font-semibold capitalize transition-colors ${
                  drillTagFilter === tag
                    ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                }`}
              >
                {tag === 'all' ? `All (${CASE_DRILLS.length})` : tag}
              </button>
            ))}
          </div>

          <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
              Drill {(drillIdx % Math.max(1, filteredDrills.length)) + 1} of {filteredDrills.length}
            </span>
            <button
              type="button"
              onClick={() => onOpenGlossary(drill.tag)}
              className="rounded border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              ℹ️ {drill.tag}
            </button>
          </div>
          <h2 className="my-3 text-lg font-bold text-[var(--ink)]">{drill.q}</h2>
          <div className="space-y-2">
            {drill.o.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={!!drillFb}
                onClick={() => {
                  const ok = opt === drill.a;
                  setDrillFb({ ok, pick: opt });
                  if (ok) {
                    onAwardXp(10);
                    onPlayTone('correct');
                  } else {
                    onPlayTone('gentle');
                  }
                  onRecordGoal('moduleQs', 1);
                }}
                className={`w-full rounded-xl border p-3 text-left text-sm font-medium ${
                  drillFb
                    ? opt === drill.a
                      ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                      : opt === drillFb.pick
                      ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] opacity-70'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {!drillFb && drillHint && (
            <div className="mt-3 rounded-xl border border-[var(--gold)]/35 bg-[var(--gold-bg)] p-3 text-xs">
              💡 {drill.hint}
            </div>
          )}

          {!drillFb ? (
            <button
              type="button"
              disabled={drillHint}
              onClick={() => setDrillHint(true)}
              className="mt-3 min-h-[40px] w-full rounded-xl border border-[var(--gold)]/45 text-xs font-semibold text-[var(--gold)] disabled:opacity-50"
            >
              💡 Show Hint
            </button>
          ) : (
            <div className="mt-3 space-y-2.5">
              <div
                className={`rounded-xl border p-3 text-xs space-y-1 ${
                  drillFb.ok ? 'border-[var(--ok)]/40 bg-[var(--ok-bg)]' : 'border-[var(--bad)]/40 bg-[var(--bad-bg)]'
                }`}
              >
                <div>
                  <b>{drillFb.ok ? 'Correct! (+10 XP)' : `Target: ${drill.a}`}</b> — {drill.hint}
                </div>
                {!drillFb.ok && (
                  <div className="text-[var(--gold)]">
                    💡 {diagnoseSloveneMistake(drillFb.pick, drill.a, drill.tag)}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrillIdx((i) => i + 1);
                  setDrillFb(null);
                  setDrillHint(false);
                }}
                className="min-h-[44px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-sm font-semibold text-[var(--on)]"
              >
                Next Drill →
              </button>
            </div>
          )}
          </div>
        </div>
      )}

      {tab === 'rules' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((tier) => {
              const count = tier === 'All' ? allRules.length : allRules.filter((r) => r.tier === tier).length;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    setRuleTierFilter(tier);
                    setOpenRuleId(null);
                  }}
                  className={`min-h-[30px] rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                    ruleTierFilter === tier
                      ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                  }`}
                >
                  {tier} ({count})
                </button>
              );
            })}
          </div>

          {visibleRules.map((rule) => {
            const isMastered = !!state.gramMastered[rule.id];
            const isOpen = openRuleId === rule.id;
            const qs = ruleQuizState[rule.id] || { qIdx: 0, pick: null, ok: null };
            const curQ = rule.quiz[qs.qIdx % rule.quiz.length];

            if (!isOpen) {
              return (
                <div
                  key={rule.id}
                  onClick={() => setOpenRuleId(rule.id)}
                  className={`cursor-pointer rounded-[20px] border p-4 shadow-[var(--shadow)] transition-colors hover:border-[var(--gold)] ${
                    isMastered ? 'border-[var(--ok)]/45 bg-[var(--card)]' : 'border-[var(--line)] bg-[var(--card)]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase text-[var(--gold)]">{rule.lvl}</span>
                    <span className={isMastered ? 'font-bold text-[var(--ok)]' : 'text-[var(--mut)]'}>
                      {isMastered ? '✨ Mastered' : '🔒 Untested'}
                    </span>
                  </div>
                  <h2 className="mt-1 text-base font-bold text-[var(--ink)]">{rule.title}</h2>
                  <p className="mt-1 text-xs text-[var(--mut)]">{rule.summary}</p>
                </div>
              );
            }

            return (
              <div
                key={rule.id}
                className="rounded-[20px] border border-[var(--gold)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-[var(--gold)]">{rule.lvl}</span>
                  <button
                    type="button"
                    onClick={() => setOpenRuleId(null)}
                    className="h-8 w-8 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs text-[var(--ink)]"
                  >
                    ✕
                  </button>
                </div>
                <h2 className="mt-1 text-lg font-bold text-[var(--ink)]">{rule.title}</h2>
                <div
                  className="mt-3 space-y-2 text-sm text-[var(--ink)] [&_table]:w-full [&_table]:border-collapse [&_td]:border-b [&_td]:border-[var(--line)] [&_td]:p-2 [&_th]:border-b [&_th]:border-[var(--line)] [&_th]:p-2 [&_th]:text-left [&_th]:text-xs [&_th]:text-[var(--mut)]"
                  dangerouslySetInnerHTML={{ __html: rule.deepDive }}
                />
                <div
                  className="mt-3 rounded-xl border border-[var(--gold)]/35 bg-[var(--gold-bg)] p-3 text-xs text-[var(--ink)]"
                  dangerouslySetInnerHTML={{ __html: `<b>Insight:</b> ${rule.insight}` }}
                />

                <div className="mt-4 rounded-2xl border border-[var(--acc)]/40 bg-[var(--bg-elev)] p-4">
                  <div className="text-xs font-bold uppercase text-[var(--acc-2)]">Proof Check</div>
                  <p className="my-2 text-sm font-semibold text-[var(--ink)]">{curQ.q}</p>
                  <div className="space-y-2">
                    {curQ.opts.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={qs.pick !== null}
                        onClick={() => {
                          const ok = idx === curQ.a;
                          setRuleQuizState((prev) => ({ ...prev, [rule.id]: { ...qs, pick: idx, ok } }));
                          if (ok) {
                            onMasterRule(rule.id, isMastered ? 5 : 15);
                            onPlayTone('correct');
                          } else {
                            onPlayTone('gentle');
                          }
                        }}
                        className={`w-full rounded-xl border p-3 text-left text-sm ${
                          qs.pick !== null
                            ? idx === curQ.a
                              ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                              : idx === qs.pick
                              ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                              : 'border-[var(--line)] bg-[var(--card)] opacity-70'
                            : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {qs.pick !== null && (
                    <div className="mt-3 space-y-2">
                      <div className={`rounded-xl p-2.5 text-xs ${qs.ok ? 'bg-[var(--ok-bg)] text-[var(--ok)]' : 'bg-[var(--bad-bg)] text-[var(--bad)]'}`}>
                        <b>{qs.ok ? '✨ Spot on!' : 'Not quite:'}</b> {curQ.why}
                      </div>
                      {!qs.ok && (
                        <button
                          type="button"
                          onClick={() => setRuleQuizState((prev) => ({ ...prev, [rule.id]: { ...qs, pick: null, ok: null } }))}
                          className="min-h-[38px] rounded-xl border border-[var(--gold)]/50 px-4 text-xs font-semibold text-[var(--gold)]"
                        >
                          Try Again
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
