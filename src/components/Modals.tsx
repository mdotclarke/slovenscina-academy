import React, { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Flame, Gift, ShieldCheck, Sparkles, Target, Volume2, Zap } from 'lucide-react';
import { GLOSSARY, MODULES } from '../data/curriculum';
import { STORY_CHAPTERS } from '../data/stories';
import {
  type DragonProverbGift,
  getGuardian,
  getNaturalGuardianStage,
  GUARDIAN_STAGES,
  MASCOT_COSMETICS,
  type MascotMood,
  STREAK_FREEZE_PRICE,
  TOTAL_EVOLUTION_STAGES,
  renderMascotSvg,
} from '../data/mascot';
import type { WordEntry } from '../data/wordDictionary';
import type { NavTab, PracticeSubTab, UserState } from '../types';
import {
  buildDragonSprint,
  DragonSprintQuestion,
  getDragonChestProgress,
  getEvolutionStatus,
  getSmartCoachRecommendation,
  getSpeakTogetherPhrase,
  getWeakWords,
} from '../utils/mascotCoach';
import { AudioButton } from './AudioButton';
import { getTodayWotd } from './DashboardHome';
import { DragonCompanion } from './DragonCompanion';

export const GlossaryModal: React.FC<{ tagKey: string | null; onClose: () => void }> = ({ tagKey, onClose }) => {
  if (!tagKey) return null;
  const info = GLOSSARY[tagKey] || {
    title: tagKey.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    q: 'Slovene grammar reference',
    desc: `This label refers to ${tagKey.replace(/[-_]/g, ' ')}. Check the lesson example and compare forms across gender, number, and case.`,
    example: 'en dober prijatelj · dva dobra prijatelja · dobri prijatelji',
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--gold)] bg-[var(--card)] p-5 text-[var(--ink)] shadow-[var(--shadow-lg)]">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase text-[var(--gold)]">Grammar Reference</span>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs"
          >
            ✕
          </button>
        </div>
        <h2 className="text-xl font-bold">{info.title}</h2>
        <p className="mb-2 text-xs font-semibold text-[var(--mut)]">{info.q}</p>
        <p className="mb-3 text-sm">{info.desc}</p>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
          <span className="block text-[10px] font-bold uppercase text-[var(--mut)]">Example</span>
          <span className="sl text-sm">{info.example}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 min-h-[42px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-sm font-semibold text-[var(--on)]"
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export const WotdModal: React.FC<{
  open: boolean;
  state: UserState;
  onClose: (claimXp: boolean) => void;
  onStartStory: () => void;
  onPlayAudio: (t: string) => void;
  onBookmarkWord?: (word: string, entry: WordEntry) => void;
}> = ({ open, state, onClose, onStartStory, onPlayAudio, onBookmarkWord }) => {
  if (!open) return null;
  const w = getTodayWotd();
  const cleanKey = w.sl.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
  const isSaved = !!state.savedWords?.[cleanKey];
  const rewardCos = MASCOT_COSMETICS.find((c) => c.id === state.dailyGoals?.rewardId) || MASCOT_COSMETICS[1];

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(false);
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-md rounded-3xl border border-[var(--gold)] bg-[var(--card)] p-5 text-[var(--ink)] shadow-[var(--shadow-lg)]">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-[var(--gold)]">✨ Daily Briefing · {w.date}</span>
          <button
            type="button"
            onClick={() => onClose(false)}
            className="h-8 w-8 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs"
          >
            ✕
          </button>
        </div>
        <div className="text-xs font-bold uppercase text-[var(--gold)]">
          {w.cat} · {w.pos}
        </div>
        <h2 className="sl mt-1 text-2xl font-bold text-[var(--gold)]">{w.sl}</h2>
        <p className="text-sm font-semibold">{w.en}</p>
        <div className="my-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs italic text-[var(--mut)]">/{w.p}/</span>
          <div className="flex items-center gap-1.5">
            {onBookmarkWord && (
              <button
                type="button"
                onClick={() =>
                  onBookmarkWord(w.sl, {
                    en: w.en,
                    pos: w.pos,
                  })
                }
                className={`inline-flex min-h-[32px] items-center gap-1 rounded-full border px-2.5 text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save Word'}
              </button>
            )}
            <AudioButton text={w.sl} onPlay={onPlayAudio} />
          </div>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
          <div className="sl font-semibold">{w.x}</div>
          <div className="mt-1 text-[var(--mut)]">{w.xe}</div>
          <div className="mt-2 text-[var(--gold)]">💡 {w.note}</div>
        </div>
        <div className="mt-3 border-t border-[var(--line)] pt-3">
          <div className="mb-2 text-xs font-bold text-[var(--gold)]">
            🐉 Today’s 3 Quests → {rewardCos.icon} {rewardCos.name}
          </div>
          <div className="space-y-1.5">
            {state.dailyGoals?.items.map((it) => {
              const cur = Math.min(it.target, state.dailyStats?.[it.key] || 0);
              return (
                <div
                  key={it.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1.5 text-xs"
                >
                  <span>
                    {cur >= it.target ? '✅' : it.icon} {it.label}
                  </span>
                  <span className="font-bold text-[var(--gold)] tabular-nums">
                    {cur}/{it.target}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onStartStory}
            className="min-h-[42px] flex-1 rounded-xl border border-[var(--gold)]/50 text-xs font-semibold text-[var(--gold)]"
          >
            📖 Start Story
          </button>
          <button
            type="button"
            onClick={() => onClose(true)}
            className="min-h-[42px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-xs font-semibold text-[var(--on)]"
          >
            Let’s Learn (+5 XP)
          </button>
        </div>
      </div>
    </div>
  );
};

export const IntroModal: React.FC<{
  open: boolean;
  state: UserState;
  onClose: (neverAgain: boolean) => void;
  onStartPlacement: (neverAgain: boolean) => void;
}> = ({ open, state, onClose, onStartPlacement }) => {
  const [never, setNever] = useState(false);
  if (!open) return null;
  const guardian = getGuardian(state);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-xl rounded-3xl border border-[var(--gold)]/50 bg-[var(--card)] p-5 sm:p-6 text-[var(--ink)] shadow-[var(--shadow-lg)]">
        <div className="mb-3 flex items-center gap-4">
          <DragonCompanion
            stageObj={guardian}
            equippedCosmetic={state.equippedCosmetic}
            size={84}
            mood="happy"
            trackGaze={false}
            showShadow
            aura
          />
          <div>
            <div className="text-xs font-bold uppercase text-[var(--gold)]">Your Slovene learning companion</div>
            <h2 className="text-2xl font-bold">Živjo! I’m Triglavček.</h2>
            <p className="text-xs text-[var(--mut)]">Welcome to Slovenščina Academy.</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-[var(--ink)]">
          We’ll build your Slovene step by step—from first greetings to branching real-life conversations, interactive stories, and A1–C2 grammar mastery.
        </p>
        <div className="my-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
            <b className="block text-[var(--gold)]">💬 Conversation Practice</b>
            <span className="text-[var(--mut)]">Realistic, branching Slovene dialogues with tailored partner responses and coaching.</span>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
            <b className="block text-[var(--gold)]">📖 Story Mode</b>
            <span className="text-[var(--mut)]">{STORY_CHAPTERS.length} chapters across Slovenia from Dragon Bridge to Mount Triglav.</span>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
            <b className="block text-[var(--gold)]">📚 A1–C2 Modules</b>
            <span className="text-[var(--mut)]">{MODULES.length} structured modules with audio, labs, and multi-modal checks.</span>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-xs">
            <b className="block text-[var(--gold)]">📐 Grammar &amp; Review</b>
            <span className="text-[var(--mut)]">6-case tables, dual number mastery, and spaced-repetition flashcards.</span>
          </div>
        </div>
        <label className="mb-3 flex items-center gap-2 text-xs text-[var(--mut)]">
          <input type="checkbox" checked={never} onChange={(e) => setNever(e.target.checked)} className="h-4 w-4" />
          Don’t show this introduction again
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => onStartPlacement(never)}
            className="min-h-[44px] flex-1 rounded-xl border border-[var(--gold)]/60 bg-[var(--gold-bg)] px-4 text-sm font-semibold text-[var(--gold)] transition-colors hover:border-[var(--gold)] hover:brightness-110"
          >
            🎯 Take 8-Q Level Check
          </button>
          <button
            type="button"
            onClick={() => onClose(never)}
            className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-sm font-semibold text-[var(--on)]"
          >
            Start at Module 1 →
          </button>
        </div>
        <p className="mt-2.5 text-center text-[11px] text-[var(--mut)]">
          Already know some Slovene? Take the 2-minute Level Check to jump straight to your CEFR tier (A1–C2).
        </p>
      </div>
    </div>
  );
};

export const EvolutionModal: React.FC<{
  stage: number | null;
  equippedCosmetic: string;
  bonusGems: number;
  isPreview?: boolean;
  onClose: () => void;
  onPlayAudio: (text: string) => void;
}> = ({ stage, equippedCosmetic, bonusGems, isPreview = false, onClose, onPlayAudio }) => {
  if (!stage) return null;
  const stageObj = GUARDIAN_STAGES[Math.max(0, Math.min(GUARDIAN_STAGES.length - 1, stage - 1))];
  const isSovereign = stageObj.stage === TOTAL_EVOLUTION_STAGES;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto"
    >
      <div
        className={`relative w-full max-w-md overflow-hidden rounded-3xl border p-5 sm:p-6 text-center text-[var(--ink)] shadow-[var(--shadow-lg)] animate-fadeIn ${
          isSovereign
            ? 'border-[#ffd67a] bg-gradient-to-b from-[#2b1038] via-[#1c0c2e] to-[#2e1218]'
            : 'border-[var(--gold)] bg-gradient-to-b from-[#23123f] to-[#150b26]'
        }`}
      >
        <div className="mb-1 flex items-center justify-between">
          <span className="rounded-full border border-[var(--gold)]/45 bg-[var(--gold-bg)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">
            {isPreview
              ? `Preview · Stage ${stageObj.stage}/${TOTAL_EVOLUTION_STAGES}`
              : `Evolution Awakening · Stage ${stageObj.stage}/${TOTAL_EVOLUTION_STAGES}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close evolution modal"
            className="h-8 w-8 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs"
          >
            ✕
          </button>
        </div>

        <div className="my-4 flex justify-center">
          <DragonCompanion
            stageObj={stageObj}
            equippedCosmetic={equippedCosmetic}
            size={isSovereign ? 128 : 114}
            mood="celebrate"
            trackGaze
            showShadow
            aura
            onClick={() => onPlayAudio(stageObj.slBattleCry)}
            title="Tap Triglavček to hear his Dragon Cry!"
          />
        </div>

        <div className="sl text-sm font-bold uppercase tracking-wider text-[#ffd67a]">{stageObj.sl}</div>
        <h2 className="font-display mt-0.5 text-xl font-black text-[#fff9f2] sm:text-2xl">{stageObj.name}</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#dfd3eb]">{stageObj.quote}</p>

        {/* Battle Cry Audio */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[var(--gold)]/35 bg-black/25 px-3.5 py-2.5 text-left">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--gold)]">Dragon Cry</div>
            <div className="sl text-sm font-bold text-[#fffaf2]" lang="sl">
              “{stageObj.slBattleCry}”
            </div>
          </div>
          <AudioButton text={stageObj.slBattleCry} onPlay={onPlayAudio} compact />
        </div>

        {/* Unlocked Traits */}
        {stageObj.traits && stageObj.traits.length > 0 && (
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {stageObj.traits.map((tr) => (
              <span
                key={tr}
                className="rounded-full border border-[var(--gold)]/35 bg-[var(--gold-bg)] px-2.5 py-1 text-[11px] font-semibold text-[#ffd67a]"
              >
                ✦ {tr}
              </span>
            ))}
          </div>
        )}

        {!isPreview && bonusGems > 0 && (
          <div className="mt-3 inline-block rounded-full border border-[var(--ok)]/50 bg-[var(--ok-bg)] px-3 py-1 text-xs font-bold text-[var(--ok)]">
            🎁 Evolution Gift: +{bonusGems} 💎 Gems
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-4 min-h-[44px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-sm font-bold text-[var(--on)] shadow-lg"
        >
          {isSovereign ? 'Soar Over Triglav →' : 'Onward Together →'}
        </button>
      </div>
    </div>
  );
};

export type MascotHubTab = 'coach' | 'sprint' | 'workshop';

export interface MascotReaction {
  id: number;
  mood: 'happy' | 'encourage' | 'celebrate';
  text: string;
}

export const FloatingMascot: React.FC<{
  state: UserState;
  currentView: NavTab;
  dueCount: number;
  externalOpenTab: MascotHubTab | null;
  onClearExternalOpen: () => void;
  reaction: MascotReaction | null;
  onEquipCosmetic: (id: string) => void;
  onBuyCosmetic: (id: string, price: number) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle' | 'chime') => void;
  onAwardXp: (amount: number) => void;
  onRecordGoal: (key: 'storyScenes' | 'moduleQs' | 'audioPlays', amount?: number) => void;
  onHealWeakWord: (vocabKey: string, correct: boolean) => void;
  onNavigateAction: (action: { tab: NavTab; moduleId?: number; practiceTab?: PracticeSubTab }) => void;
  onToggleModeratorMode: () => void;
  onSetModeratorStage: (stage: number | null) => void;
  onModeratorUnlockCosmeticsAndGems: () => void;
  onPreviewEvolution: (stage: number) => void;
  onBuyStreakFreeze: () => void;
  onClaimDragonChest: () => DragonProverbGift | null;
  onBookmarkWord: (word: string, entry: WordEntry) => void;
}> = ({
  state,
  currentView,
  dueCount,
  externalOpenTab,
  onClearExternalOpen,
  reaction,
  onEquipCosmetic,
  onBuyCosmetic,
  onPlayAudio,
  onPlayTone,
  onAwardXp,
  onRecordGoal,
  onHealWeakWord,
  onNavigateAction,
  onToggleModeratorMode,
  onSetModeratorStage,
  onModeratorUnlockCosmeticsAndGems,
  onPreviewEvolution,
  onBuyStreakFreeze,
  onClaimDragonChest,
  onBookmarkWord,
}) => {
  const [hubOpen, setHubOpen] = useState(false);
  const [hubTab, setHubTab] = useState<MascotHubTab>('coach');
  const [bounce, setBounce] = useState(false);
  const [previewStage, setPreviewStage] = useState<number | null>(null);
  const [claimedGift, setClaimedGift] = useState<DragonProverbGift | null>(null);

  // Dragon Sprint state
  const [sprintQs, setSprintQs] = useState<DragonSprintQuestion[]>([]);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintPick, setSprintPick] = useState<number | null>(null);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintDone, setSprintDone] = useState(false);

  // Speak-Together check-in state
  const [spokePhraseKey, setSpokePhraseKey] = useState<string | null>(null);

  const guardian = getGuardian(state);
  const naturalStage = getNaturalGuardianStage(state);
  const evo = getEvolutionStatus(state);
  const chest = getDragonChestProgress(state);
  const weakWords = getWeakWords(state);
  const coach = getSmartCoachRecommendation(state, currentView, dueCount);
  const speakPhrase = getSpeakTogetherPhrase(state);
  const activeMood: MascotMood =
    reaction?.mood || (chest.readyCount > 0 ? 'celebrate' : 'idle');

  const startNewSprint = () => {
    setSprintQs(buildDragonSprint(state, currentView));
    setSprintIdx(0);
    setSprintPick(null);
    setSprintScore(0);
    setSprintDone(false);
  };

  useEffect(() => {
    if (externalOpenTab) {
      setHubOpen(true);
      setHubTab(externalOpenTab);
      if (externalOpenTab === 'sprint') {
        startNewSprint();
      }
      onClearExternalOpen();
    }
  }, [externalOpenTab]);

  useEffect(() => {
    if (reaction) {
      setBounce(true);
      const t = setTimeout(() => setBounce(false), 900);
      return () => clearTimeout(t);
    }
  }, [reaction]);

  const openHubTo = (targetTab: MascotHubTab) => {
    setHubOpen(true);
    setHubTab(targetTab);
    if (targetTab === 'sprint' && sprintQs.length === 0) {
      startNewSprint();
    }
  };

  const curQ = sprintQs[sprintIdx];

  return (
    <>
      <div className="fixed bottom-20 left-4 z-40 flex items-end gap-2.5 lg:bottom-6">
        <DragonCompanion
          stageObj={guardian}
          equippedCosmetic={state.equippedCosmetic}
          size={68}
          mood={activeMood}
          trackGaze
          showShadow
          aura
          className={`mascot-float ${bounce ? 'scale-110' : ''}`}
          onClick={() => {
            if (!hubOpen) {
              openHubTo('coach');
            } else {
              setHubOpen(false);
            }
          }}
          title="Open Triglavček interactive study companion"
          ariaLabel="Open Triglavček interactive study companion"
          badge={
            chest.readyCount > 0 ? (
              <span
                title="Triglavček has a Dragon Ember Chest ready to claim!"
                className="absolute -right-1 -top-1 z-20 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--gold)] px-1 text-[10px] font-extrabold text-[#1a0d30] shadow-md"
              >
                🎁
              </span>
            ) : weakWords.length > 0 ? (
              <span
                title={`${weakWords.length} words ready for Dragon Rescue`}
                className="absolute -right-1 -top-1 z-20 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--acc)] px-1 text-[10px] font-bold text-[var(--on)] shadow-md"
              >
                {weakWords.length}
              </span>
            ) : null
          }
        />

        {/* Live Mascot Reaction Bubble */}
        {reaction && !hubOpen && (
          <button
            type="button"
            onClick={() => openHubTo('coach')}
            className={`mb-2 max-w-[210px] rounded-2xl rounded-bl-sm border px-3 py-2 text-left text-xs font-semibold shadow-lg animate-fadeIn ${
              reaction.mood === 'celebrate'
                ? 'border-[var(--gold)] bg-[#281548] text-[#ffd67a]'
                : reaction.mood === 'encourage'
                ? 'border-[var(--acc)]/60 bg-[#23143d] text-[#f5efe6]'
                : 'border-[var(--ok)]/60 bg-[#152e27] text-[#c7f2d4]'
            }`}
          >
            {reaction.text}
          </button>
        )}
      </div>

      {/* Triglavček Interactive Companion Hub Modal */}
      {hubOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setHubOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4 backdrop-blur-sm overflow-y-auto"
        >
          <div className="my-auto max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--gold)]/55 bg-[var(--card)] p-4 sm:p-5 text-[var(--ink)] shadow-[var(--shadow-lg)]">
            {/* Companion Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3">
              <div className="flex items-center gap-3.5">
                <DragonCompanion
                  stageObj={guardian}
                  equippedCosmetic={state.equippedCosmetic}
                  size={74}
                  mood={activeMood}
                  trackGaze
                  showShadow
                  aura
                  onClick={() => {
                    setBounce(true);
                    setTimeout(() => setBounce(false), 700);
                    onPlayAudio(coach.slGreeting);
                  }}
                  title="Tap Triglavček to hear a Slovene cheer!"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                    Stage {guardian.stage}/{TOTAL_EVOLUTION_STAGES} · {guardian.sl}
                  </div>
                  <h2 className="text-base font-bold text-[var(--ink)]">{guardian.name}</h2>
                  {/* Live Dragon Essence + Active Days Progress */}
                  <div className="mt-1.5">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-1 text-[10px] font-semibold">
                      <span className="text-[var(--mut)]">
                        {evo.next
                          ? `Essence ${evo.essence}/${evo.nextThreshold} · Days ${evo.activeDays}/${evo.nextDaysReq} → ${evo.next.shortName}`
                          : `✦ Max Sovereign Form (${evo.essence} Ess · ${evo.activeDays}d)`}
                      </span>
                      <span className="font-bold text-[var(--gold)] tabular-nums">{evo.progressPct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elev)] ring-1 ring-[var(--line)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#d4521c] via-[#e6b44c] to-[#ffd67a] transition-all duration-500"
                        style={{ width: `${evo.progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHubOpen(false)}
                className="h-8 w-8 shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-xs"
              >
                ✕
              </button>
            </div>

            {/* Companion Sub-Navigation */}
            <div className="mt-3 flex gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-1">
              <button
                type="button"
                onClick={() => setHubTab('coach')}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                  hubTab === 'coach' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
                }`}
              >
                <Target className="h-3.5 w-3.5" />
                Coach
              </button>
              <button
                type="button"
                onClick={() => {
                  setHubTab('sprint');
                  if (sprintQs.length === 0 || sprintDone) startNewSprint();
                }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                  hubTab === 'sprint' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                Dragon Sprint
              </button>
              <button
                type="button"
                onClick={() => setHubTab('workshop')}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                  hubTab === 'workshop' ? 'bg-[var(--acc)] text-[var(--on)]' : 'text-[var(--mut)] hover:text-[var(--ink)]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Workshop (💎 {state.gems})
              </button>
            </div>

            {/* TAB 1: COACH & SPEAK TOGETHER */}
            {hubTab === 'coach' && (
              <div className="mt-4 space-y-3.5">
                {/* Dragon Ember Chest Milestone Reward */}
                <div
                  className={`rounded-2xl border p-3.5 transition-colors ${
                    chest.readyCount > 0
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-[var(--gold)]" />
                      <span className="text-xs font-bold text-[var(--ink)]">
                        {chest.readyCount > 0
                          ? `Dragon Ember Chest Ready${chest.readyCount > 1 ? ` (${chest.readyCount})` : ''}!`
                          : 'Dragon Ember Chest'}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[var(--gold)] tabular-nums">
                      {chest.readyCount > 0 ? '+5 💎 & +10 XP' : `${chest.xpIntoCurrent}/${chest.chestThreshold} XP`}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--card)]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#d4521c] via-[#e6b44c] to-[#ffd67a] transition-all duration-500"
                      style={{ width: `${chest.pct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-[var(--mut)]">
                      {chest.readyCount > 0
                        ? 'Triglavček forged a gem & Slovene proverb gift from your XP!'
                        : `Earn ${chest.xpToNext} more XP anywhere to unlock +5 💎 & a Slovene proverb.`}
                    </span>
                    {chest.readyCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const gift = onClaimDragonChest();
                          if (gift) setClaimedGift(gift);
                        }}
                        className="min-h-[34px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-3 text-xs font-bold text-[var(--on)] whitespace-nowrap"
                      >
                        Claim Gift (+5 💎)
                      </button>
                    )}
                  </div>

                  {claimedGift && (
                    <div className="mt-3 rounded-xl border border-[var(--ok)]/45 bg-[var(--card)] p-3 text-xs animate-fadeIn">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[var(--ok)]">Unlocked Slovene Proverb Gift</span>
                        <div className="flex items-center gap-1.5">
                          <AudioButton text={claimedGift.sl} onPlay={onPlayAudio} compact />
                          <button
                            type="button"
                            onClick={() =>
                              onBookmarkWord(claimedGift.sl, {
                                en: claimedGift.en,
                                base: claimedGift.base,
                                pos: 'proverb',
                              })
                            }
                            className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-2 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
                          >
                            {state.savedWords?.[claimedGift.sl.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')] ? (
                              <>
                                <BookmarkCheck className="h-3 w-3 text-[var(--ok)]" />
                                Saved
                              </>
                            ) : (
                              <>
                                <Bookmark className="h-3 w-3 text-[var(--gold)]" />
                                Save
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="sl mt-1 text-sm font-bold text-[var(--ink)]" lang="sl">
                        “{claimedGift.sl}”
                      </div>
                      <div className="text-[var(--gold)]">{claimedGift.en}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--mut)]">{claimedGift.meaning}</div>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[var(--gold)]/35 bg-[var(--bg-elev)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="sl text-sm font-bold text-[var(--gold)]" lang="sl">
                        “{coach.slGreeting}”
                      </div>
                      <div className="text-[11px] text-[var(--mut)]">{coach.enSub}</div>
                    </div>
                    <AudioButton text={coach.slGreeting} onPlay={onPlayAudio} compact />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]">{coach.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHubOpen(false);
                        onNavigateAction(coach.action);
                      }}
                      className="min-h-[36px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-3 text-xs font-semibold text-[var(--on)]"
                    >
                      {coach.actionLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHubTab('sprint');
                        startNewSprint();
                      }}
                      className="min-h-[36px] rounded-xl border border-[var(--gold)]/50 px-3 text-xs font-semibold text-[var(--gold)] hover:bg-[var(--gold-bg)]"
                    >
                      ⚡ 3-Q Sprint
                    </button>
                  </div>
                </div>

                {/* Speak Together Micro-Practice */}
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                      🗣️ Speak Together with Triglavček
                    </span>
                    <AudioButton text={speakPhrase.sl} onPlay={onPlayAudio} compact />
                  </div>
                  <div className="sl mt-1.5 text-base font-bold text-[var(--ink)]" lang="sl">
                    {speakPhrase.sl}
                  </div>
                  <div className="text-xs text-[var(--mut)]">
                    {speakPhrase.en} · <i>/{speakPhrase.pron}/</i>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[var(--mut)]">{speakPhrase.tip}</span>
                    <button
                      type="button"
                      disabled={spokePhraseKey === speakPhrase.sl}
                      onClick={() => {
                        setSpokePhraseKey(speakPhrase.sl);
                        onPlayAudio(speakPhrase.sl);
                        onAwardXp(3);
                        onPlayTone('correct');
                      }}
                      className="shrink-0 rounded-lg border border-[var(--ok)]/45 bg-[var(--ok-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ok)] disabled:opacity-60"
                    >
                      {spokePhraseKey === speakPhrase.sl ? '✓ Practiced (+3 XP)' : 'I Said It (+3 XP)'}
                    </button>
                  </div>
                </div>

                {/* Weak Words Rescue List */}
                {weakWords.length > 0 && (
                  <div className="rounded-2xl border border-[var(--acc)]/35 bg-[var(--acc-soft)]/35 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--ink)]">
                        🛡️ Words Triglavček Wants to Rescue ({weakWords.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setHubTab('sprint');
                          startNewSprint();
                        }}
                        className="text-xs font-bold text-[var(--gold)] underline"
                      >
                        Drill these now
                      </button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {weakWords.map((w) => (
                        <button
                          key={w.key}
                          type="button"
                          onClick={() => onPlayAudio(w.item.sl)}
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 text-xs"
                        >
                          <Volume2 className="h-3 w-3 text-[var(--gold)]" />
                          <span className="sl font-semibold">{w.item.sl}</span>
                          <span className="text-[10px] text-[var(--mut)]">({w.item.en})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: 60-SECOND DRAGON SPRINT */}
            {hubTab === 'sprint' && (
              <div className="mt-4 space-y-3">
                {!sprintDone && curQ ? (
                  <>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-[var(--gold)]">
                        ⚡ {curQ.tag} · Q{sprintIdx + 1}/{sprintQs.length}
                      </span>
                      <span className="font-semibold text-[var(--ok)] tabular-nums">
                        Score: {sprintScore}
                      </span>
                    </div>

                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs text-[var(--mut)]">{curQ.prompt}</div>
                          <div className="sl mt-1 text-xl font-bold text-[var(--ink)]" lang="sl">
                            {curQ.slDisplay}
                          </div>
                          {curQ.pron && (
                            <div className="text-xs italic text-[var(--mut)]">/{curQ.pron}/</div>
                          )}
                        </div>
                        {curQ.audioText && (
                          <AudioButton text={curQ.audioText} onPlay={onPlayAudio} compact />
                        )}
                      </div>

                      <div className="mt-3 space-y-2">
                        {curQ.opts.map((opt, oi) => {
                          const answered = sprintPick !== null;
                          const isAns = oi === curQ.answerIdx;
                          const isPicked = oi === sprintPick;
                          return (
                            <button
                              key={oi}
                              type="button"
                              disabled={answered}
                              onClick={() => {
                                if (answered) return;
                                const ok = oi === curQ.answerIdx;
                                setSprintPick(oi);
                                if (ok) {
                                  setSprintScore((s) => s + 1);
                                  onAwardXp(5);
                                  onPlayTone('correct');
                                } else {
                                  onPlayTone('gentle');
                                }
                                onRecordGoal('moduleQs', 1);
                                if (curQ.vocabKey) {
                                  onHealWeakWord(curQ.vocabKey, ok);
                                }
                              }}
                              className={`w-full rounded-xl border p-2.5 text-left text-sm font-medium transition-colors ${
                                answered
                                  ? isAns
                                    ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                                    : isPicked
                                    ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                                    : 'border-[var(--line)] bg-[var(--card)] opacity-60'
                                  : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {sprintPick !== null && (
                        <div className="mt-3 space-y-2.5">
                          <div
                            className={`rounded-xl p-2.5 text-xs ${
                              sprintPick === curQ.answerIdx
                                ? 'bg-[var(--ok-bg)] text-[var(--ok)]'
                                : 'bg-[var(--gold-bg)] text-[var(--ink)]'
                            }`}
                          >
                            <b>{sprintPick === curQ.answerIdx ? 'Odlično! (+5 XP)' : 'Triglavček says:'}</b>{' '}
                            {curQ.why}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (sprintIdx + 1 < sprintQs.length) {
                                setSprintIdx((i) => i + 1);
                                setSprintPick(null);
                              } else {
                                setSprintDone(true);
                                if (sprintScore === sprintQs.length) {
                                  onAwardXp(5);
                                  onPlayTone('chime');
                                }
                              }
                            }}
                            className="min-h-[40px] w-full rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-xs font-semibold text-[var(--on)]"
                          >
                            {sprintIdx + 1 < sprintQs.length ? 'Next Question →' : 'See Sprint Result →'}
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="rounded-2xl border border-[var(--gold)]/45 bg-[var(--bg-elev)] p-4 text-center">
                    <div className="text-2xl">{sprintScore === sprintQs.length ? '🏆' : '🐉'}</div>
                    <h3 className="mt-1 text-base font-bold text-[var(--ink)]">
                      {sprintScore === sprintQs.length
                        ? 'Perfect Dragon Sprint!'
                        : `Sprint Complete: ${sprintScore}/${sprintQs.length}`}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--mut)]">
                      {sprintScore === sprintQs.length
                        ? 'Triglavček breathes golden sparks! (+5 XP perfect bonus)'
                        : 'Great warm-up! Every repetition strengthens your Slovene instincts.'}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={startNewSprint}
                        className="min-h-[40px] flex-1 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] text-xs font-semibold text-[var(--on)]"
                      >
                        <Flame className="mr-1 inline h-3.5 w-3.5" />
                        Play Another Sprint
                      </button>
                      <button
                        type="button"
                        onClick={() => setHubTab('coach')}
                        className="min-h-[40px] flex-1 rounded-xl border border-[var(--line)] text-xs font-semibold text-[var(--ink)]"
                      >
                        Back to Coach
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: WORKSHOP & EVOLUTION ROADMAP */}
            {hubTab === 'workshop' && (
              <div className="mt-4 space-y-3.5">
                {/* Clear 2-Track Guide: Evolve vs Upgrade */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--gold)]/35 bg-[var(--bg-elev)] p-3 text-xs">
                    <div className="font-bold text-[var(--gold)]">1. Multi-Day Evolution (Stages 1–{TOTAL_EVOLUTION_STAGES})</div>
                    <p className="mt-1 leading-relaxed text-[var(--mut)]">
                      Unlocking each stage requires both <b className="text-[var(--ink)]">Dragon Essence</b> (Stories +15, Return Days +15, Modules +12, Grammar +10, Readings +8) and <b className="text-[var(--ink)]">Active Return Days</b> (up to 21 days for Sovereign).
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--acc)]/35 bg-[var(--bg-elev)] p-3 text-xs">
                    <div className="font-bold text-[var(--acc-2)]">2. How to Upgrade (💎 Gems)</div>
                    <p className="mt-1 leading-relaxed text-[var(--mut)]">
                      Every <b className="text-[var(--ink)]">10 XP</b> earned grants <b className="text-[var(--gold)]">+1 💎</b> (plus Daily 3-Quest Chests). Spend gems below to buy &amp; equip adornments.
                    </p>
                  </div>
                </div>

                {/* Evolution Stages Grid */}
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--gold)]">
                      12-Stage Evolution Path ({state.moderatorMode && state.moderatorStageOverride ? `Testing Stage ${guardian.stage}` : `Stage ${guardian.stage}/${TOTAL_EVOLUTION_STAGES}`})
                    </span>
                    <span className="text-[11px] text-[var(--mut)]">
                      You: {evo.essence} Ess. · {evo.activeDays} Active {evo.activeDays === 1 ? 'Day' : 'Days'}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {GUARDIAN_STAGES.map((st) => {
                      const unlocked = st.stage <= naturalStage || !!state.moderatorMode;
                      const isActive = st.stage === guardian.stage;
                      const isPreview = previewStage === st.stage;
                      return (
                        <button
                          key={st.stage}
                          type="button"
                          onClick={() => {
                            setPreviewStage(st.stage);
                            if (state.moderatorMode) {
                              onSetModeratorStage(st.stage);
                            }
                          }}
                          className={`flex flex-col items-center rounded-xl border p-2 text-center transition-colors ${
                            st.stage === TOTAL_EVOLUTION_STAGES && isActive
                              ? 'mascot-presence-epic border-[var(--gold)] bg-[var(--gold-bg)]'
                              : isActive
                              ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                              : isPreview
                              ? 'border-[var(--acc)] bg-[var(--acc-soft)]'
                              : unlocked
                              ? 'border-[var(--ok)]/40 bg-[var(--card)] hover:border-[var(--gold)]'
                              : 'border-[var(--line)] bg-[var(--card)]/70 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <span dangerouslySetInnerHTML={{ __html: renderMascotSvg(st, state.equippedCosmetic, st.stage === TOTAL_EVOLUTION_STAGES ? 42 : 36) }} />
                          <span className="mt-1 text-[11px] font-bold text-[var(--ink)]">
                            {st.stage}. {st.tier} · {st.shortName}
                          </span>
                          <span className="text-[10px] text-[var(--mut)]">{st.unlockReq}</span>
                          <span
                            className={`mt-1 text-[10px] font-bold ${
                              isActive
                                ? 'text-[var(--gold)]'
                                : unlocked
                                ? 'text-[var(--ok)]'
                                : 'text-[var(--mut)]'
                            }`}
                          >
                            {isActive ? '★ Active' : unlocked ? 'Unlocked' : 'Locked'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {previewStage !== null && (() => {
                    const pst = GUARDIAN_STAGES[previewStage - 1];
                    const canCelebrate = pst.stage <= naturalStage || !!state.moderatorMode;
                    return (
                      <div className="mt-2.5 rounded-xl border border-[var(--gold)]/45 bg-[var(--card)] p-3 text-xs">
                        <div className="flex items-center gap-3">
                          <DragonCompanion
                            stageObj={pst}
                            equippedCosmetic={state.equippedCosmetic}
                            size={60}
                            mood="happy"
                            trackGaze={false}
                            showShadow
                            aura
                          />
                          <div className="min-w-0 flex-1">
                            <div className="font-bold text-[var(--gold)]">
                              Stage {previewStage}: {pst.name}
                            </div>
                            <div className="text-[11px] text-[var(--mut)]">
                              Unlock: {pst.unlockReq} — “{pst.quote}”
                            </div>
                          </div>
                        </div>
                        {pst.traits && pst.traits.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {pst.traits.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-[var(--gold)]/30 bg-[var(--gold-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--gold)]"
                              >
                                ✦ {t}
                              </span>
                            ))}
                          </div>
                        )}
                        {canCelebrate && (
                          <button
                            type="button"
                            onClick={() => onPreviewEvolution(pst.stage)}
                            className="mt-2.5 min-h-[34px] w-full rounded-lg border border-[var(--gold)]/55 bg-[var(--gold-bg)] text-[11px] font-bold text-[var(--gold)] hover:brightness-110"
                          >
                            ✨ Preview Stage {pst.stage} Awakening Ceremony
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Streak Freeze Utility Item */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#7dd3fc]/40 bg-[var(--bg-elev)] p-3 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">❄️</span>
                    <div>
                      <b className="text-[var(--ink)]">Streak Freeze ({state.streakFreezes || 0}/3 stored)</b>
                      <p className="text-[11px] text-[var(--mut)]">
                        Automatically protects your consecutive Learning Streak if you miss a single day.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={(state.streakFreezes || 0) >= 3 || state.gems < STREAK_FREEZE_PRICE}
                    onClick={onBuyStreakFreeze}
                    className="min-h-[36px] rounded-xl border border-[#7dd3fc]/50 bg-[#15283d] px-3.5 text-xs font-semibold text-[#bce8ff] transition-colors hover:brightness-110 disabled:opacity-50"
                  >
                    {(state.streakFreezes || 0) >= 3
                      ? 'Max Stored (3)'
                      : `Buy Freeze · 💎 ${STREAK_FREEZE_PRICE}`}
                  </button>
                </div>

                {/* Cosmetic Upgrades Grid */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--ink)]">Adornment Upgrades</span>
                    <span className="font-bold text-[var(--gold)]">
                      Balance: 💎 {state.gems} gems ({state.unlockedCosmetics.length}/{MASCOT_COSMETICS.length} owned)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {MASCOT_COSMETICS.map((c) => {
                      const owned = state.unlockedCosmetics.includes(c.id);
                      const equipped = state.equippedCosmetic === c.id;
                      const price = c.price || 0;
                      const deficit = Math.max(0, price - state.gems);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={!owned && state.gems < price}
                          onClick={() => (owned ? onEquipCosmetic(c.id) : onBuyCosmetic(c.id, price))}
                          className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left text-xs transition-colors disabled:opacity-55 ${
                            equipped
                              ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                              : owned
                              ? 'border-[var(--ok)]/50 bg-[var(--bg-elev)] hover:border-[var(--gold)]'
                              : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]'
                          }`}
                        >
                          <span className="text-2xl">{c.icon}</span>
                          <div className="min-w-0 flex-1">
                            <b className="block truncate text-[var(--ink)]">{c.name}</b>
                            <span className="block truncate text-[10px] text-[var(--mut)]">{c.desc}</span>
                            <span
                              className={`mt-0.5 block text-[11px] font-semibold ${
                                equipped
                                  ? 'text-[var(--gold)]'
                                  : owned
                                  ? 'text-[var(--ok)]'
                                  : deficit === 0
                                  ? 'text-[var(--gold)]'
                                  : 'text-[var(--mut)]'
                              }`}
                            >
                              {equipped
                                ? '✓ Equipped'
                                : owned
                                ? 'Owned · Tap to equip'
                                : deficit === 0
                                ? `Buy for 💎 ${price}`
                                : `💎 ${price} gems (need ${deficit} more)`}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Moderator Quick-Test Bar */}
                <div className="rounded-xl border border-dashed border-[var(--gold)]/45 bg-[var(--bg-elev)] p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--gold)]">
                      <ShieldCheck className="h-4 w-4" />
                      Moderator Testing Access
                    </div>
                    <button
                      type="button"
                      onClick={onToggleModeratorMode}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        state.moderatorMode
                          ? 'bg-[var(--ok-bg)] text-[var(--ok)] border border-[var(--ok)]/50'
                          : 'bg-[var(--card)] text-[var(--ink)] border border-[var(--line)] hover:border-[var(--gold)]'
                      }`}
                    >
                      {state.moderatorMode ? 'Moderator ON ✓' : 'Enable Moderator Mode'}
                    </button>
                  </div>
                  {state.moderatorMode ? (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={onModeratorUnlockCosmeticsAndGems}
                        className="rounded-lg bg-[var(--acc-soft)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--acc-2)]"
                      >
                        🎁 Unlock All Upgrades &amp; +500 💎
                      </button>
                      {state.moderatorStageOverride && (
                        <button
                          type="button"
                          onClick={() => onSetModeratorStage(null)}
                          className="rounded-lg border border-[var(--line)] bg-[var(--card)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--ink)]"
                        >
                          Use Natural Stage ({naturalStage})
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="mt-1 text-[11px] text-[var(--mut)]">
                      Enable Moderator Mode here or in Settings to unlock all upgrades, gems, and test any evolution stage.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
