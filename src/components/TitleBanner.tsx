import React, { useMemo, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { getGuardian, type MascotMood, TOTAL_EVOLUTION_STAGES } from '../data/mascot';
import type { CurriculumModule, NavTab, UserState } from '../types';
import type { getEvolutionStatus } from '../utils/mascotCoach';
import { calcStreak, todayStr } from '../utils/storage';
import { DragonCompanion } from './DragonCompanion';
import type { MascotHubTab } from './Modals';

interface TitleBannerProps {
  state: UserState;
  guardian: ReturnType<typeof getGuardian>;
  evo: ReturnType<typeof getEvolutionStatus>;
  activeModule: CurriculumModule;
  currentTab: NavTab;
  mascotMood?: MascotMood;
  onOpenMascot: (tab: MascotHubTab) => void;
  onPlayAudio: (text: string) => void;
  onResumeModule: (moduleId: number) => void;
}

function getTimeOfDayGreeting(): { sl: string; en: string; phrase: string } {
  const hr = new Date().getHours();
  if (hr < 11) {
    return { sl: 'Dobro jutro!', en: 'Good morning', phrase: 'Dobro jutro! Pripravljeni na slovenščino?' };
  }
  if (hr < 18) {
    return { sl: 'Dober dan!', en: 'Good afternoon', phrase: 'Dober dan! Lepo te je spet videti.' };
  }
  return { sl: 'Dober večer!', en: 'Good evening', phrase: 'Dober večer! Še en miren korak v slovenščini.' };
}

export const TitleBanner: React.FC<TitleBannerProps> = ({
  state,
  guardian,
  evo,
  activeModule,
  currentTab,
  mascotMood = 'idle',
  onOpenMascot,
  onPlayAudio,
  onResumeModule,
}) => {
  const bannerRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 78,
    y: 28,
    active: false,
  });
  const [greetingRevealed, setGreetingRevealed] = useState(false);

  const greeting = useMemo(() => getTimeOfDayGreeting(), []);
  const todayXp = state.days[todayStr()] || 0;
  const streak = calcStreak(state);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = bannerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100));
    setPointer({ x, y, active: true });
  };

  const parallaxX = pointer.active ? (pointer.x - 50) * 0.22 : 0;
  const parallaxY = pointer.active ? (pointer.y - 50) * 0.1 : 0;

  const contextualSubtitle =
    currentTab === 'story'
      ? `Story Mode with ${guardian.sl} — travel Slovenia, unlock clues & earn Dragon Essence.`
      : currentTab === 'learn'
      ? `Curriculum Explorer — ${activeModule.lvl} · ${activeModule.t}`
      : currentTab === 'grammar'
      ? `Grammar & Case Lab — explore ${MODULES.length} module guides, declensions & drills.`
      : currentTab === 'review'
      ? 'Active Recall Deck — strengthen memories & personal Wordbook.'
      : currentTab === 'hub'
      ? 'Practice Studio — video dialogues, branching roleplay, 60s Match & graded reading.'
      : `Up next: ${activeModule.e} ${activeModule.t} (${activeModule.tier})`;

  return (
    <header
      ref={bannerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="academy-banner relative overflow-hidden px-4 py-5 sm:px-6 sm:py-7"
      style={
        {
          '--spot-x': `${pointer.x}%`,
          '--spot-y': `${pointer.y}%`,
        } as React.CSSProperties
      }
    >
      {/* Interactive Cursor Spotlight & Animated Alpine Aurora Layers */}
      <div aria-hidden="true" className="academy-banner-spotlight pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="academy-banner-aurora-1 pointer-events-none" />
      <div aria-hidden="true" className="academy-banner-aurora-2 pointer-events-none" />

      {/* Subtle Shimmering Alpine Stars */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <circle cx="110" cy="28" r="1.4" fill="#ffe7ad" className="banner-star-1" />
        <circle cx="265" cy="18" r="1.1" fill="#ffd67a" className="banner-star-2" />
        <circle cx="430" cy="34" r="1.5" fill="#fff2cc" className="banner-star-3" />
        <circle cx="575" cy="22" r="1.2" fill="#ffbe73" className="banner-star-1" />
        <circle cx="690" cy="40" r="1.6" fill="#ffd67a" className="banner-star-2" />
        <circle cx="748" cy="20" r="1.1" fill="#fff6db" className="banner-star-3" />
      </svg>

      {/* Parallax Layered Julian Alps & Mount Triglav Horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 160"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full sm:h-36"
        style={{
          transform: `translate3d(${parallaxX * -0.45}px, ${parallaxY * -0.25}px, 0)`,
          transition: pointer.active ? 'transform 160ms ease-out' : 'transform 650ms ease-out',
        }}
      >
        <defs>
          <linearGradient id="triglavGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd67a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#160a2a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Distant Julian Ridge */}
        <path
          d="M0 160 L0 124 L140 86 L285 118 L430 68 L575 110 L710 74 L845 98 L970 48 L1060 72 L1135 56 L1200 94 L1200 160 Z"
          fill="#1b0d34"
          opacity="0.72"
        />
        {/* Iconic Three-Peaked Mount Triglav Silhouette & Golden Aljaž Turret */}
        <g
          style={{
            transform: `translate3d(${parallaxX * 0.35}px, 0, 0)`,
            transition: pointer.active ? 'transform 160ms ease-out' : 'transform 650ms ease-out',
          }}
        >
          <path
            d="M0 160 L0 138 L220 108 L390 132 L590 96 L760 124 L905 88 L985 38 L1035 66 L1085 26 L1132 68 L1200 104 L1200 160 Z"
            fill="#120724"
            opacity="0.88"
          />
          <path
            d="M905 88 L985 38 L1035 66 L1085 26 L1132 68 L1132 160 L905 160 Z"
            fill="url(#triglavGlow)"
          />
          {/* Tiny Aljažev stolp on central Triglav peak */}
          <rect x="1082" y="18" width="6" height="8" rx="1" fill="#ffd67a" opacity="0.85" />
          <polygon points="1081,18 1085,13 1089,18" fill="#ff9b54" opacity="0.9" />
        </g>
        {/* Foreground Alpine Valley */}
        <path
          d="M0 160 L0 144 Q240 124 490 146 T960 138 T1200 148 L1200 160 Z"
          fill="#0b0614"
          opacity="0.65"
        />
      </svg>

      {/* Main Banner Content */}
      <div className="relative z-10 mx-auto flex max-w-[1080px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
          {/* Interactive Unboxed Triglavček Perching Before Mount Triglav */}
          <DragonCompanion
            stageObj={guardian}
            equippedCosmetic={state.equippedCosmetic}
            size={84}
            mood={mascotMood}
            trackGaze
            showShadow={false}
            aura
            onClick={() => {
              onPlayAudio(guardian.slBattleCry || greeting.phrase);
              onOpenMascot('coach');
            }}
            title="Hear Triglavček & open Study Companion"
            ariaLabel="Open Triglavček Study Companion"
            className="mascot-float"
          />

          {/* Editorial Title, Interactive Greeting & Evolution Meter */}
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#dfd2ee]">
              <span className="font-kicker text-[11px] font-bold tracking-[0.12em] text-[#ffd67a]">
                Slovene A1–C2
              </span>
              <span aria-hidden="true" className="text-[#ffd67a]/50">·</span>
              <button
                type="button"
                onClick={() => {
                  setGreetingRevealed((v) => !v);
                  onPlayAudio(greeting.phrase);
                }}
                title="Click to hear today’s Slovene greeting"
                className="inline-flex items-center gap-1 font-medium text-[#fff4d4] transition-colors hover:text-[#ffd67a]"
              >
                <Volume2 className="h-3 w-3 text-[#ffd67a]" />
                <span className="sl font-semibold">{greeting.sl}</span>
                {greetingRevealed && (
                  <span className="text-[11px] text-[#cbbad9]">({greeting.en})</span>
                )}
              </button>
              <span aria-hidden="true" className="hidden text-[#ffd67a]/50 sm:inline">·</span>
              <span className="hidden tabular-nums text-[11px] text-[#e6d9f3] sm:inline">
                {todayXp}/{state.goal} XP today · {streak}d streak
              </span>
            </div>

            <h1 className="font-display academy-banner-title text-2xl font-black leading-tight sm:text-4xl">
              Slovenščina Academy
            </h1>

            <p className="mt-1 truncate text-xs text-[#f0e4f7] sm:text-sm">
              {contextualSubtitle}
            </p>

            {/* Live Evolution Essence & Return-Days Meter */}
            <button
              type="button"
              onClick={() => onOpenMascot('workshop')}
              className="mt-2.5 flex w-full max-w-md items-center gap-2.5 rounded-xl border border-[#ffd67a]/35 bg-[#120722]/70 px-2.5 py-1.5 text-left backdrop-blur-sm transition-all hover:border-[#ffd67a]/75 hover:bg-[#190a30]/85"
            >
              <span className="shrink-0 text-[11px] font-bold text-[#ffd67a]">
                🐉 Stage {guardian.stage}/{TOTAL_EVOLUTION_STAGES} · {guardian.sl}
              </span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                <span
                  className="academy-meter-fill block h-full rounded-full transition-all duration-500"
                  style={{ width: `${evo.progressPct}%` }}
                />
              </span>
              <span className="shrink-0 text-[10px] font-semibold text-[#f5efe6] tabular-nums">
                {evo.next
                  ? `${evo.essence}/${evo.nextThreshold} Ess · ${evo.activeDays}/${evo.nextDaysReq}d`
                  : '✦ Sovereign'}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Quick-Resume Action */}
        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
          <div className="text-[11px] font-medium text-[#e6d9f3] tabular-nums sm:hidden">
            {todayXp}/{state.goal} XP today · {streak}d streak
          </div>
          <button
            type="button"
            onClick={() => onResumeModule(activeModule.id)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#ffd67a]/45 bg-gradient-to-br from-[#d4521c] to-[#9e3310] px-4 py-2 text-xs font-bold text-[#fff9f2] shadow-md transition-all hover:scale-[1.02] hover:border-[#ffd67a]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Resume Module {activeModule.id}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
