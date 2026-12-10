import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Gift, RefreshCw, Sparkles, Volume2, Zap } from 'lucide-react';
import { CONVERSATION_SCENARIOS } from '../data/conversations';
import { CEFR_LEVELS, MODULES, WOTD_BANK } from '../data/curriculum';
import { getGuardian, MASCOT_COSMETICS, STREAK_FREEZE_PRICE, TOTAL_EVOLUTION_STAGES } from '../data/mascot';
import { STORY_CHAPTERS } from '../data/stories';
import { getExposedDictionaryEntries } from '../data/wordDictionary';
import type { CEFRTier, NavTab, UserState } from '../types';
import { buildDragonSprint, getDragonChestProgress, getEvolutionStatus, getWeakWords } from '../utils/mascotCoach';
import { calcStreak, dateStr, todayStr, totalXp } from '../utils/storage';
import { DragonCompanion } from './DragonCompanion';
import type { MascotHubTab } from './Modals';

function getStreakTier(streak: number) {
  if (streak >= 30) return { level: 5, label: 'Dragonfire', size: 28, colorClass: 'text-[#ffd67a]' };
  if (streak >= 14) return { level: 4, label: 'Inferno', size: 26, colorClass: 'text-[#ff9b54]' };
  if (streak >= 7) return { level: 3, label: 'Blazing', size: 24, colorClass: 'text-[#ff8c42]' };
  if (streak >= 3) return { level: 2, label: 'Steady', size: 22, colorClass: 'text-[#f6ad55]' };
  if (streak >= 1) return { level: 1, label: 'Kindling', size: 20, colorClass: 'text-[#e88a3e]' };
  return { level: 0, label: 'Unlit', size: 20, colorClass: 'text-[var(--mut)]' };
}

const StreakFlame: React.FC<{ streak: number }> = ({ streak }) => {
  const tier = getStreakTier(streak);
  const animClass =
    tier.level >= 4 ? 'streak-flame-blaze' : tier.level >= 2 ? 'streak-flame-flicker' : '';

  if (tier.level === 0) {
    return (
      <svg
        width={tier.size}
        height={tier.size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="opacity-65"
      >
        <path
          d="M12 3C12 3 17 7.5 17 12.5C17 16.09 14.76 19 12 19C9.24 19 7 16.09 7 12.5C7 10.2 8.1 8.1 9.4 6.6C9.5 8.1 10.5 9 11.4 9.1C11 6.7 12 3 12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[var(--mut)]"
        />
        <circle cx="12" cy="14.5" r="1.4" fill="var(--gold)" opacity="0.6" />
      </svg>
    );
  }

  return (
    <svg
      width={tier.size}
      height={tier.size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={animClass}
      style={{
        filter:
          tier.level >= 3
            ? `drop-shadow(0 0 ${tier.level === 5 ? 9 : 5}px rgba(255, 145, 55, ${tier.level === 5 ? 0.85 : 0.55}))`
            : undefined,
      }}
    >
      <defs>
        <linearGradient id={`flm_outer_${tier.level}`} x1="0%" y1="100%" x2="20%" y2="0%">
          <stop offset="0%" stopColor={tier.level >= 3 ? '#d4381c' : '#d4521c'} />
          <stop offset="55%" stopColor={tier.level >= 4 ? '#ff8426' : '#f6993f'} />
          <stop offset="100%" stopColor={tier.level >= 4 ? '#ffd666' : '#f6d365'} />
        </linearGradient>
      </defs>

      {/* Outer radiant crest for Tier 4-5 */}
      {tier.level >= 4 && (
        <path
          d="M14 1.5C14 1.5 23.5 8.5 23.5 16.5C23.5 22.1 19.3 26 14 26C8.7 26 4.5 22.1 4.5 16.5C4.5 13 6.2 9.9 8.4 7.7C8.6 9.8 9.8 11.1 11.2 11.4C10.8 7.5 14 1.5 14 1.5Z"
          fill={`url(#flm_outer_${tier.level})`}
          opacity="0.36"
        />
      )}

      {/* Main Flame Body */}
      <path
        d={
          tier.level >= 3
            ? 'M14 3.2C14 3.2 21.2 9.4 21.2 16.2C21.2 20.9 18 24.5 14 24.5C10 24.5 6.8 20.9 6.8 16.2C6.8 13.4 8.2 10.8 10 9C10.2 10.9 11.3 12 12.5 12.2C12 9 14 3.2 14 3.2Z'
            : 'M14 5.5C14 5.5 19.8 10.8 19.8 16.4C19.8 20.6 17.2 23.8 14 23.8C10.8 23.8 8.2 20.6 8.2 16.4C8.2 14 9.4 11.7 10.9 10.1C11 11.7 12 12.6 13 12.7C12.6 10 14 5.5 14 5.5Z'
        }
        fill={`url(#flm_outer_${tier.level})`}
      />

      {/* Inner Bright Core */}
      {tier.level >= 2 && (
        <path
          d="M14 11.5C14 11.5 17.4 14.5 17.4 18C17.4 20.5 15.9 22.3 14 22.3C12.1 22.3 10.6 20.5 10.6 18C10.6 16.3 11.5 14.7 12.6 13.8C12.8 14.8 13.4 15.3 14 15.4C13.7 13.8 14 11.5 14 11.5Z"
          fill={tier.level >= 4 ? '#fff6c4' : '#ffe082'}
        />
      )}

      {/* White-Hot Heart & Rising Sparks for Tier 5 */}
      {tier.level === 5 && (
        <>
          <ellipse cx="14" cy="19.2" rx="1.7" ry="2.4" fill="#ffffff" />
          <circle cx="6.5" cy="7.5" r="1.1" fill="#ffd67a" />
          <circle cx="21.5" cy="6.8" r="1.2" fill="#ffae52" />
        </>
      )}
    </svg>
  );
};

interface AnimatedProgressRingProps {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  completeColor?: string;
  trackColor?: string;
  ariaLabel?: string;
  children?: React.ReactNode;
}

const AnimatedProgressRing: React.FC<AnimatedProgressRingProps> = ({
  value,
  max,
  size = 52,
  strokeWidth = 4.5,
  color = 'var(--gold)',
  completeColor = 'var(--ok)',
  trackColor = 'var(--line)',
  ariaLabel,
  children,
}) => {
  const safeMax = Math.max(1, max);
  const pct = Math.min(1, Math.max(0, value / safeMax));
  const isComplete = value >= safeMax;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  const prevValueRef = useRef(value);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (value !== prevValueRef.current) {
      prevValueRef.current = value;
      setPulsing(true);
      const t = setTimeout(() => setPulsing(false), 650);
      return () => clearTimeout(t);
    }
  }, [value]);

  const activeStroke = isComplete ? completeColor : color;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-500 ease-out ${
        pulsing ? 'scale-110' : 'scale-100'
      }`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.min(value, safeMax)}
      aria-valuemin={0}
      aria-valuemax={safeMax}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 overflow-visible"
        style={{
          width: size,
          height: size,
          filter: pulsing
            ? `drop-shadow(0 0 8px ${isComplete ? 'rgba(56, 184, 124, 0.55)' : 'rgba(230, 180, 76, 0.55)'})`
            : undefined,
          transition: 'filter 500ms ease-out',
        }}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={activeStroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1), stroke 400ms ease',
          }}
        />
      </svg>
      {children && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
};

export function getTodayWotd() {
  const d = todayStr();
  let hash = 0;
  for (let i = 0; i < d.length; i++) hash = (hash * 31 + d.charCodeAt(i)) | 0;
  const idx = Math.abs(hash) % WOTD_BANK.length;
  return { ...WOTD_BANK[idx], date: d, idx };
}

interface DashboardHomeProps {
  state: UserState;
  dueCount: number;
  completedScenarios: Record<string, boolean>;
  onNavigate: (tab: NavTab) => void;
  onOpenModule: (id: number) => void;
  onOpenStory: (chapterId: number) => void;
  onOpenCefrLearn: (tier: CEFRTier) => void;
  onOpenConversationPractice: () => void;
  onSetGoal: (goal: number) => void;
  onToggleSound: () => void;
  onOpenWotd: () => void;
  onOpenMascotHub: (tab: MascotHubTab) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle' | 'chime') => void;
  onAwardXp: (amount: number) => void;
  onRecordGoal: (key: 'storyScenes' | 'moduleQs' | 'audioPlays', amount?: number) => void;
  onHealWeakWord: (vocabKey: string, correct: boolean) => void;
  onOpenPlacement: () => void;
  onBuyStreakFreeze: () => void;
  onOpenDictionary: (mode: 'learnt' | 'dictionary') => void;
  onOpenPairMatch: () => void;
}

type FocusMode = 'module' | 'story' | 'dialogue';

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  state,
  dueCount,
  completedScenarios,
  onNavigate,
  onOpenModule,
  onOpenStory,
  onOpenCefrLearn,
  onOpenConversationPractice,
  onSetGoal,
  onToggleSound,
  onOpenWotd,
  onOpenMascotHub,
  onPlayAudio,
  onPlayTone,
  onAwardXp,
  onRecordGoal,
  onHealWeakWord,
  onOpenPlacement,
  onBuyStreakFreeze,
  onOpenDictionary,
  onOpenPairMatch,
}) => {
  const [focusMode, setFocusMode] = useState<FocusMode>('module');
  const [revealedWordIdx, setRevealedWordIdx] = useState<number | null>(null);
  const [sparkSeed, setSparkSeed] = useState(0);
  const [sparkPick, setSparkPick] = useState<number | null>(null);
  const [selectedStreakDayIdx, setSelectedStreakDayIdx] = useState<number | null>(null);

  const cur = MODULES.find((l) => l.id === state.activeId) || MODULES[0];
  const doneCount = Object.keys(state.done).length;
  const storyCompletedCount = Object.keys(state.storyDone).length;
  const nextStory = STORY_CHAPTERS.find((c) => !state.storyDone[c.id]) || STORY_CHAPTERS[STORY_CHAPTERS.length - 1];
  const nextScenario =
    CONVERSATION_SCENARIOS.find((sc) => !completedScenarios[sc.id]) || CONVERSATION_SCENARIOS[0];
  const scenariosDoneCount = CONVERSATION_SCENARIOS.filter((sc) => completedScenarios[sc.id]).length;

  const today = todayStr();
  const todayXp = state.days[today] || 0;
  const streak = calcStreak(state);
  const activeToday = todayXp > 0;
  const streakTier = getStreakTier(streak);
  const goalPct = Math.min(100, Math.round((todayXp / state.goal) * 100));

  const last7Days = useMemo(() => {
    const out: { date: string; shortDay: string; xp: number; isToday: boolean }[] = [];
    const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const ds = dateStr(d);
      out.push({
        date: ds,
        shortDay: offset === 0 ? 'Today' : dayNames[d.getDay()],
        xp: state.days[ds] || 0,
        isToday: offset === 0,
      });
    }
    return out;
  }, [state.days]);

  const wotd = getTodayWotd();
  const rewardCos = MASCOT_COSMETICS.find((c) => c.id === state.dailyGoals?.rewardId) || MASCOT_COSMETICS[1];
  const guardian = getGuardian(state);
  const evo = getEvolutionStatus(state);
  const chest = getDragonChestProgress(state);
  const weakCount = getWeakWords(state).length;
  const exposedWordCount = useMemo(() => getExposedDictionaryEntries(state).length, [state]);

  // Interactive 1-question Spark card directly on the Dashboard
  const sparkQuestion = useMemo(() => {
    const qs = buildDragonSprint(state, 'home');
    return qs[sparkSeed % qs.length] || qs[0];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sparkSeed, state.activeId, weakCount]);

  const completedQuestsCount = (state.dailyGoals?.items || []).filter(
    (it) => (state.dailyStats?.[it.key] || 0) >= it.target
  ).length;
  const totalQuestsCount = state.dailyGoals?.items.length || 3;

  const previewWords = cur.w.slice(0, 3);

  return (
    <div className="space-y-4">
      {/* Calm Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="sl text-2xl font-bold text-[var(--ink)]">Dashboard</h1>
          <p className="text-xs text-[var(--mut)] tabular-nums">
            {doneCount}/{MODULES.length} Modules · {totalXp(state)} XP overall
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={state.sound ? 'Mute sound' : 'Unmute sound'}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
          >
            {state.sound ? '🔊 Sound' : '🔇 Muted'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
          >
            ⚙ Settings
          </button>
        </div>
      </div>

      {/* Learning Streak Tracker Strip */}
      <section
        aria-label="Learning Streak"
        className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] px-4 py-3 shadow-[var(--shadow)] sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              streakTier.level >= 3
                ? 'border-[#ff9b54]/60 bg-gradient-to-br from-[#3a1618] to-[#24102c]'
                : streakTier.level >= 1
                ? 'border-[var(--gold)]/45 bg-[var(--bg-elev)]'
                : 'border-[var(--line)] bg-[var(--bg-elev)]'
            }`}
          >
            <StreakFlame streak={streak} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--mut)]">
                Learning Streak
              </span>
              <span className={`text-sm font-extrabold tabular-nums ${streakTier.colorClass}`}>
                {streak} {streak === 1 ? 'Day' : 'Days'}
              </span>
              <span className="rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink)]">
                {streakTier.label}
              </span>
              <span
                title="Streak Freezes automatically save your streak if you miss 1 day"
                className="rounded-full border border-[#6cb8ff]/40 bg-[#14253d]/80 px-2 py-0.5 text-[10px] font-semibold text-[#9fd3ff] tabular-nums"
              >
                ❄️ {state.streakFreezes || 0}/3
              </span>
              {(state.streakFreezes || 0) < 3 && state.gems >= STREAK_FREEZE_PRICE && (
                <button
                  type="button"
                  onClick={onBuyStreakFreeze}
                  className="rounded-full border border-[#6cb8ff]/55 bg-[#1b3354] px-2 py-0.5 text-[10px] font-bold text-[#cbe7ff] transition-colors hover:border-[#9fd3ff]"
                >
                  + Freeze ({STREAK_FREEZE_PRICE} 💎)
                </button>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[var(--mut)]">
              {streak === 0
                ? 'Complete a Quick Spark or lesson today to light Day 1.'
                : activeToday
                ? 'Active today — your consecutive streak is burning bright!'
                : 'Active yesterday — earn any XP today to extend your streak!'}
            </p>
          </div>
        </div>

        {/* 7-Day Activity Strip */}
        <div className="flex flex-col items-start gap-1 sm:items-end">
          <div className="flex items-center gap-1.5">
            {last7Days.map((day, idx) => {
              const active = day.xp > 0;
              const frozen = !active && !!state.frozenDays?.[day.date];
              const selected = selectedStreakDayIdx === idx;
              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => setSelectedStreakDayIdx(selected ? null : idx)}
                  title={`${day.date}: ${day.xp} XP${frozen ? ' (Streak Freeze protected)' : ''}`}
                  className={`flex flex-col items-center rounded-lg border px-1.5 py-1 text-[10px] transition-colors ${
                    selected
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                      : active
                      ? 'border-[#f6ad55]/45 bg-[#2a1728]/80 text-[#ffd67a]'
                      : frozen
                      ? 'border-[#6cb8ff]/55 bg-[#13253e] text-[#9fd3ff]'
                      : day.isToday
                      ? 'border-dashed border-[var(--gold)]/55 bg-[var(--bg-elev)] text-[var(--mut)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] opacity-70'
                  }`}
                >
                  <span className="leading-none">
                    {active ? '🔥' : frozen ? '❄️' : day.isToday ? '○' : '·'}
                  </span>
                  <span className="mt-1 font-semibold">{day.shortDay}</span>
                </button>
              );
            })}
          </div>
          {selectedStreakDayIdx !== null && last7Days[selectedStreakDayIdx] && (
            <div className="text-[10px] font-semibold text-[var(--gold)] tabular-nums">
              {last7Days[selectedStreakDayIdx].date}: {last7Days[selectedStreakDayIdx].xp} XP earned
              {state.frozenDays?.[last7Days[selectedStreakDayIdx].date] ? ' · ❄️ Streak Freeze protected' : ''}
            </div>
          )}
        </div>
      </section>

      {/* Primary Row: Interactive Up Next Switcher + Interactive Triglavček Spark */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.12fr_0.88fr] md:items-stretch">
        {/* Left Card: Unified Interactive "Up Next" Focus Switcher */}
        <section className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
          <div>
            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-1">
                {(
                  [
                    { id: 'module', label: '📚 Course' },
                    { id: 'story', label: '📖 Story' },
                    { id: 'dialogue', label: '💬 Dialogue' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setFocusMode(m.id);
                      setRevealedWordIdx(null);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      focusMode === m.id
                        ? 'bg-[var(--acc)] text-[var(--on)] shadow-sm'
                        : 'text-[var(--mut)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-semibold text-[var(--gold)] tabular-nums">
                {focusMode === 'module'
                  ? `${cur.lvl} · ${cur.dur}`
                  : focusMode === 'story'
                  ? `${storyCompletedCount}/${STORY_CHAPTERS.length} done`
                  : `${scenariosDoneCount}/${CONVERSATION_SCENARIOS.length} done`}
              </span>
            </div>

            {/* Mode Content */}
            {focusMode === 'module' && (
              <div className="mt-4">
                <h2 className="text-xl font-bold text-[var(--ink)]">
                  {cur.e} {cur.t}
                </h2>
                <p className="sl text-xs text-[var(--gold)]">{cur.sl}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--mut)]">{cur.desc}</p>

                {/* Interactive Word Preview Chips */}
                <div className="mt-3.5">
                  <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">
                    Tap a phrase to hear &amp; peek
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {previewWords.map((w, idx) => {
                      const active = revealedWordIdx === idx;
                      return (
                        <button
                          key={w.sl}
                          type="button"
                          onClick={() => {
                            setRevealedWordIdx(active ? null : idx);
                            onPlayAudio(w.sl);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs transition-colors ${
                            active
                              ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--ink)]'
                              : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]/60'
                          }`}
                        >
                          <Volume2 className="h-3 w-3 shrink-0 text-[var(--gold)]" />
                          <span className="sl font-semibold">{w.sl}</span>
                          {active && <span className="text-[11px] text-[var(--gold)]">· {w.en}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {focusMode === 'story' && (
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                  {nextStory.chNum} · {nextStory.tier}
                </div>
                <h2 className="mt-0.5 text-xl font-bold text-[var(--ink)]">{nextStory.title}</h2>
                <p className="sl text-xs text-[var(--gold)]">{nextStory.slTitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--mut)]">{nextStory.summary}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {CEFR_LEVELS.map((lv) => {
                    const tierChs = STORY_CHAPTERS.filter((c) => c.tier === lv.code);
                    const doneInTier = tierChs.filter((c) => state.storyDone[c.id]).length;
                    return (
                      <button
                        key={lv.code}
                        type="button"
                        onClick={() => onOpenStory(tierChs[0].id)}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          doneInTier === tierChs.length
                            ? 'border-[var(--ok)]/50 bg-[var(--ok-bg)] text-[var(--ok)]'
                            : lv.code === nextStory.tier
                            ? 'border-[var(--gold)]/55 bg-[var(--gold-bg)] text-[var(--gold)]'
                            : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {lv.code} {doneInTier}/{tierChs.length}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {focusMode === 'dialogue' && (
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                  {nextScenario.lvl} · {nextScenario.partnerRole}
                </div>
                <h2 className="mt-0.5 text-xl font-bold text-[var(--ink)]">
                  {nextScenario.e} {nextScenario.t}
                </h2>
                <p className="sl text-xs text-[var(--gold)]">{nextScenario.slTitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--mut)]">{nextScenario.intro}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (focusMode === 'module') onOpenModule(cur.id);
              else if (focusMode === 'story') onOpenStory(nextStory.id);
              else onOpenConversationPractice();
            }}
            className="mt-4 min-h-[42px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)] transition-opacity hover:opacity-95"
          >
            {focusMode === 'module'
              ? state.done[cur.id] != null
                ? `Review Module ${cur.id} →`
                : `Continue Module ${cur.id} →`
              : focusMode === 'story'
              ? state.storyDone[nextStory.id]
                ? 'Replay Story Chapter →'
                : `Play ${nextStory.chNum} →`
              : 'Open Conversation Practice →'}
          </button>
        </section>

        {/* Right Card: Interactive Triglavček & 1-Tap Quick Spark */}
        <section className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
          <div>
            {/* Companion Header */}
            <div className="flex items-center gap-3.5">
              <DragonCompanion
                stageObj={guardian}
                equippedCosmetic={state.equippedCosmetic}
                size={70}
                mood={chest.readyCount > 0 ? 'celebrate' : sparkPick !== null ? 'happy' : 'idle'}
                trackGaze
                showShadow
                aura
                onClick={() => {
                  onPlayAudio(guardian.slBattleCry || 'Živjo!');
                  onOpenMascotHub('coach');
                }}
                title="Hear Triglavček & open Companion Hub"
                ariaLabel="Open Triglavček Companion Hub"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onOpenMascotHub('workshop')}
                    className="truncate font-bold text-[var(--gold)] hover:underline"
                  >
                    Stage {guardian.stage}/{TOTAL_EVOLUTION_STAGES} · {guardian.sl}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenMascotHub('coach')}
                    className={`inline-flex shrink-0 items-center gap-1 font-bold tabular-nums hover:underline ${
                      chest.readyCount > 0 ? 'text-[var(--ok)]' : 'text-[var(--gold)]'
                    }`}
                    title="Open Triglavček's Dragon Ember Chest & Workshop"
                  >
                    {chest.readyCount > 0 ? (
                      <>
                        <Gift className="h-3 w-3" />
                        <span>Gift Ready · 💎 {state.gems}</span>
                      </>
                    ) : (
                      <span>💎 {state.gems}</span>
                    )}
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-2.5">
                  <AnimatedProgressRing
                    value={evo.next ? evo.progressPct : 100}
                    max={100}
                    size={32}
                    strokeWidth={3.5}
                    ariaLabel="Dragon Evolution progress"
                  >
                    <span className="text-[9px] font-bold text-[var(--gold)] tabular-nums">{evo.progressPct}%</span>
                  </AnimatedProgressRing>
                  <div className="min-w-0 text-[11px] leading-tight text-[var(--mut)]">
                    <span className="block truncate font-semibold text-[var(--ink)]">
                      {evo.next ? `Next: ${evo.next.shortName}` : 'Sovereign Awakened'}
                    </span>
                    <span className="tabular-nums">
                      {evo.next
                        ? evo.waitingForDays
                          ? `Essence met · ${evo.activeDays}/${evo.nextDaysReq} active days`
                          : `${evo.essence}/${evo.nextThreshold} Ess · Chest ${chest.xpIntoCurrent}/${chest.chestThreshold}`
                        : `${evo.essence} Ess · Chest ${chest.xpIntoCurrent}/${chest.chestThreshold}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Inline Quick Spark Check */}
            {sparkQuestion && (
              <div className="mt-3.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--gold)]">
                    ✦ Quick Spark · {sparkQuestion.tag}
                  </span>
                  <div className="flex items-center gap-1">
                    {sparkQuestion.audioText && (
                      <button
                        type="button"
                        onClick={() => onPlayAudio(sparkQuestion.audioText!)}
                        aria-label="Listen to Slovene phrase"
                        className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-1 text-[var(--gold)] hover:border-[var(--gold)]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSparkSeed((s) => s + 1);
                        setSparkPick(null);
                      }}
                      title="Load another Quick Spark"
                      aria-label="Next Quick Spark"
                      className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-1 text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--ink)]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="sl mt-1.5 text-base font-bold text-[var(--ink)]" lang="sl">
                  {sparkQuestion.slDisplay}
                </div>

                <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                  {sparkQuestion.opts.slice(0, 3).map((opt, oi) => {
                    const answered = sparkPick !== null;
                    const displayOpt =
                      sparkQuestion.answerIdx >= 3 && oi === 2 ? sparkQuestion.opts[sparkQuestion.answerIdx] : opt;
                    const effectiveIdx =
                      sparkQuestion.answerIdx >= 3 && oi === 2 ? sparkQuestion.answerIdx : oi;
                    const isRowCorrect = effectiveIdx === sparkQuestion.answerIdx;
                    const isRowPicked = effectiveIdx === sparkPick;

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          if (answered) return;
                          setSparkPick(effectiveIdx);
                          const ok = isRowCorrect;
                          if (ok) {
                            onAwardXp(5);
                            onPlayTone('correct');
                          } else {
                            onPlayTone('gentle');
                          }
                          onRecordGoal('moduleQs', 1);
                          if (sparkQuestion.vocabKey) {
                            onHealWeakWord(sparkQuestion.vocabKey, ok);
                          }
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                          answered
                            ? isRowCorrect
                              ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                              : isRowPicked
                              ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                              : 'border-[var(--line)] bg-[var(--card)] opacity-55'
                            : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]'
                        }`}
                      >
                        {displayOpt}
                      </button>
                    );
                  })}
                </div>

                {sparkPick !== null && (
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                    <span className={sparkPick === sparkQuestion.answerIdx ? 'font-semibold text-[var(--ok)]' : 'text-[var(--mut)]'}>
                      {sparkPick === sparkQuestion.answerIdx ? 'Odlično! +5 XP earned' : `Answer: ${sparkQuestion.opts[sparkQuestion.answerIdx]}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSparkSeed((s) => s + 1);
                        setSparkPick(null);
                      }}
                      className="font-bold text-[var(--gold)] hover:underline"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => onOpenMascotHub('sprint')}
              className="flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--gold)]/45 bg-[var(--gold-bg)] px-3 text-xs font-semibold text-[var(--gold)] transition-colors hover:brightness-110"
            >
              <Zap className="h-3.5 w-3.5" />
              {weakCount > 0 ? `Rescue ${weakCount} Weak` : '3-Q Sprint'}
            </button>
            <button
              type="button"
              onClick={() => onOpenMascotHub('workshop')}
              className="flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
              Evolve &amp; Shop
            </button>
          </div>
        </section>
      </div>

      {/* Secondary Row: Compact Daily Rhythm + CEFR Roadmap & Tools */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Daily Rhythm: Animated XP Goal Ring + Animated Daily Goal Rings + Word of the Day */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-[var(--shadow)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AnimatedProgressRing
                value={todayXp}
                max={state.goal}
                size={54}
                strokeWidth={4.5}
                ariaLabel="Daily XP goal progress"
              >
                <span className="text-[11px] font-bold text-[var(--gold)] tabular-nums">{goalPct}%</span>
              </AnimatedProgressRing>
              <div>
                <div className="text-sm font-bold text-[var(--ink)]">Daily Rhythm</div>
                <div className="text-xs text-[var(--mut)] tabular-nums">
                  {todayXp} / {state.goal} XP · {completedQuestsCount}/{totalQuestsCount} Quests
                </div>
              </div>
            </div>

            <div className="flex gap-1">
              {[30, 50, 100].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => onSetGoal(n)}
                  className={`rounded-lg border px-2 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                    state.goal === n
                      ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Daily Goals Circular Progress Rings */}
          <div className="mt-3.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
            <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px]">
              <span className="font-bold uppercase tracking-wider text-[var(--gold)]">Daily Goals</span>
              <span className="truncate font-semibold text-[var(--mut)]">
                {state.dailyStats?.claimed ? '✅ Claimed:' : 'Chest:'} {rewardCos.icon} {rewardCos.name}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {state.dailyGoals?.items.map((it) => {
                const curVal = Math.min(it.target, state.dailyStats?.[it.key] || 0);
                const done = curVal >= it.target;
                const shortTitle =
                  it.key === 'storyScenes'
                    ? 'Scenes'
                    : it.key === 'moduleQs'
                    ? 'Checks'
                    : 'Listens';
                return (
                  <div
                    key={it.id}
                    title={it.label}
                    className={`flex flex-col items-center rounded-xl border px-2 py-2 text-center transition-colors duration-300 ${
                      done
                        ? 'border-[var(--ok)]/45 bg-[var(--ok-bg)]'
                        : 'border-[var(--line)] bg-[var(--card)]'
                    }`}
                  >
                    <AnimatedProgressRing
                      value={curVal}
                      max={it.target}
                      size={46}
                      strokeWidth={4}
                      color={it.key === 'storyScenes' ? '#e86830' : it.key === 'moduleQs' ? 'var(--gold)' : '#63cf91'}
                      ariaLabel={`${it.label}: ${curVal} of ${it.target}`}
                    >
                      <span className="text-sm leading-none">{done ? '✅' : it.icon}</span>
                    </AnimatedProgressRing>
                    <span className="mt-1.5 text-[11px] font-bold text-[var(--ink)]">{shortTitle}</span>
                    <span
                      className={`text-[10px] font-semibold tabular-nums ${
                        done ? 'text-[var(--ok)]' : 'text-[var(--mut)]'
                      }`}
                    >
                      {curVal}/{it.target}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Word of the Day Pill */}
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2">
            <button
              type="button"
              onClick={() => onPlayAudio(wotd.sl)}
              className="flex min-w-0 items-center gap-2 text-left"
              title="Hear Word of the Day"
            >
              <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]" />
              <span className="sl truncate text-xs font-bold text-[var(--gold)]">{wotd.sl}</span>
              <span className="truncate text-xs text-[var(--mut)]">— {wotd.en}</span>
            </button>
            <button
              type="button"
              onClick={onOpenWotd}
              className="shrink-0 text-[11px] font-semibold text-[var(--gold)] hover:underline"
            >
              Briefing →
            </button>
          </div>
        </section>

        {/* CEFR Curriculum & Core Practice Tools */}
        <section className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-[var(--shadow)]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[var(--ink)]">CEFR Path (A1–C2)</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenPlacement}
                  className="rounded-lg border border-[var(--gold)]/45 bg-[var(--gold-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--gold)] transition-colors hover:brightness-110"
                >
                  🎯 {state.placementDone ? `Level: ${state.placementDone}` : 'Level Check'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="text-xs font-semibold text-[var(--gold)] hover:underline"
                >
                  All {MODULES.length} Modules →
                </button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {CEFR_LEVELS.map((lv) => {
                const mods = MODULES.filter((m) => m.tier === lv.code);
                const done = mods.filter((m) => state.done[m.id] != null).length;
                return (
                  <button
                    key={lv.code}
                    type="button"
                    onClick={() => onOpenCefrLearn(lv.code)}
                    className={`flex min-w-0 items-center gap-2 rounded-xl border p-2.5 text-left transition-colors hover:border-[var(--gold)] ${
                      cur.tier === lv.code
                        ? 'border-[var(--acc)] bg-[var(--acc-soft)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)]'
                    }`}
                  >
                    <AnimatedProgressRing
                      value={done}
                      max={Math.max(1, mods.length)}
                      size={36}
                      strokeWidth={3.5}
                      ariaLabel={`${lv.code} progress: ${done} of ${mods.length} modules`}
                    >
                      <span className="text-[10px] font-bold text-[var(--gold)]">{lv.code}</span>
                    </AnimatedProgressRing>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-[var(--ink)] tabular-nums">
                        {done}/{mods.length}
                      </div>
                      <div className="truncate text-[10px] text-[var(--mut)]">{lv.sl}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onNavigate('review')}
              className="flex min-h-[38px] min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--gold)]/45 bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--gold)] transition-colors hover:border-[var(--gold)]"
            >
              <span aria-hidden="true" className="shrink-0">🔁</span>
              <span className="truncate">Review {dueCount > 0 ? `(${dueCount})` : 'Cards'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenPairMatch}
              className="flex min-h-[38px] min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--acc)]/55 bg-[var(--acc-soft)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
            >
              <span aria-hidden="true" className="shrink-0">⚡</span>
              <span className="truncate">60s Match</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDictionary(exposedWordCount > 0 ? 'learnt' : 'dictionary')}
              className="flex min-h-[38px] min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
            >
              <span aria-hidden="true" className="shrink-0">📖</span>
              <span className="truncate">{exposedWordCount > 0 ? `Words (${exposedWordCount})` : 'Dictionary'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('grammar')}
              className="flex min-h-[38px] min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--gold)]"
            >
              <span aria-hidden="true" className="shrink-0">📐</span>
              <span className="truncate">Grammar</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
