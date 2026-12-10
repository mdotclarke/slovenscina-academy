import React, { useEffect, useMemo, useState } from 'react';
import { DashboardHome } from './components/DashboardHome';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GrammarHub } from './components/GrammarHub';
import { LearnModules } from './components/LearnModules';
import { EvolutionModal, FloatingMascot, GlossaryModal, IntroModal, MascotHubTab, MascotReaction, WotdModal } from './components/Modals';
import { PracticeHub } from './components/PracticeHub';
import { PlacementModal } from './components/PlacementModal';
import { ReviewView } from './components/ReviewView';
import { SettingsView } from './components/SettingsView';
import { StoryMode } from './components/StoryMode';
import { TitleBanner } from './components/TitleBanner';
import { CONVERSATION_SCENARIOS } from './data/conversations';
import { MODULES, READING_EXTENSIONS, STORIES } from './data/curriculum';
import {
  DRAGON_PROVERB_GIFTS,
  type DragonProverbGift,
  getGuardian,
  getNaturalGuardianStage,
  GUARDIAN_STAGES,
  MASCOT_COSMETICS,
  STREAK_FREEZE_PRICE,
  TOTAL_EVOLUTION_STAGES,
} from './data/mascot';
import { STORY_CHAPTERS } from './data/stories';
import {
  ALL_DICTIONARY_ENTRIES,
  getExposedDictionaryEntries,
  type WordEntry,
} from './data/wordDictionary';
import type { CEFRTier, CurriculumModule, NavTab, PracticeSubTab, ReviewSubTab, UserState } from './types';
import { getDragonChestProgress, getEvolutionStatus } from './utils/mascotCoach';
import { applyStreakFreezeIfNeeded, checkAndApplyComebackBonus, dateStr, loadInitialState, playTone, saveState, speakSlovene, SRS_INTERVALS, todayStr } from './utils/storage';

const PREMOD_BACKUP_KEY = 'slovene-academy-premod-backup-v1';

function ensureDailyGoalsForState(prev: UserState): UserState {
  const baselineStage = getNaturalGuardianStage(prev);
  const clampedCelebrated = Math.min(prev.lastCelebratedStage ?? baselineStage, baselineStage);
  const d = todayStr();
  if (
    prev.dailyStats?.date === d &&
    prev.dailyGoals?.date === d &&
    Array.isArray(prev.dailyGoals.items)
  ) {
    return prev.lastCelebratedStage !== clampedCelebrated ? { ...prev, lastCelebratedStage: clampedCelebrated } : prev;
  }
  const locked = MASCOT_COSMETICS.filter(
    (c) => c.id !== 'none' && !prev.unlockedCosmetics.includes(c.id)
  );
  const rewardCos = locked.length
    ? locked[Math.floor(Math.random() * locked.length)]
    : MASCOT_COSMETICS[MASCOT_COSMETICS.length - 1];
  const activeMod = MODULES.find((m) => m.id === prev.activeId) || MODULES[0];
  const isAdv = ['B2', 'C1', 'C2'].includes(activeMod.tier);

  return {
    ...prev,
    lastCelebratedStage: clampedCelebrated,
    dailyStats: { date: d, storyScenes: 0, moduleQs: 0, audioPlays: 0, xpEarned: 0, claimed: false },
    dailyGoals: {
      date: d,
      rewardId: rewardCos.id,
      items: [
        { id: 'g_story', label: `Complete ${isAdv ? 4 : 3} story or dialogue scenes`, key: 'storyScenes', target: isAdv ? 4 : 3, icon: '📖' },
        { id: 'g_mod', label: `Answer ${isAdv ? 6 : 4} module or grammar checks`, key: 'moduleQs', target: isAdv ? 6 : 4, icon: '🎯' },
        { id: 'g_audio', label: `Listen to ${isAdv ? 4 : 3} Slovene pronunciations`, key: 'audioPlays', target: isAdv ? 4 : 3, icon: '🔊' },
      ],
    },
  };
}

export default function App() {
  const [initialBoot] = useState(() => {
    const freezeRes = applyStreakFreezeIfNeeded(ensureDailyGoalsForState(loadInitialState()));
    const comebackRes = checkAndApplyComebackBonus(freezeRes.nextState);
    return {
      nextState: comebackRes.nextState,
      freezeUsedForDate: freezeRes.freezeUsedForDate,
      comebackAwarded: comebackRes.bonusAwarded,
    };
  });
  const [state, setState] = useState<UserState>(initialBoot.nextState);
  const [tab, setTab] = useState<NavTab>('home');
  const [practiceTab, setPracticeTab] = useState<PracticeSubTab>('roleplay');
  const [reviewSubTab, setReviewSubTab] = useState<ReviewSubTab>('cards');
  const [learnFilter, setLearnFilter] = useState<'All' | CEFRTier>('All');
  const [activeModuleId, setActiveModuleId] = useState<number | null>(null);
  const [storyStartChapter, setStoryStartChapter] = useState<number | undefined>(undefined);
  const [completedScenarios, setCompletedScenarios] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('slovene-academy-scenarios-v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [glossaryTag, setGlossaryTag] = useState<string | null>(null);
  const [wotdOpen, setWotdOpen] = useState<boolean>(false);
  const [placementOpen, setPlacementOpen] = useState<boolean>(false);
  const [introOpen, setIntroOpen] = useState<boolean>(() => !initialBoot.nextState.introDismissed);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [mascotOpenTab, setMascotOpenTab] = useState<MascotHubTab | null>(null);
  const [mascotReaction, setMascotReaction] = useState<MascotReaction | null>(null);
  const [evolutionCeremony, setEvolutionCeremony] = useState<{
    stage: number;
    bonusGems: number;
    isPreview: boolean;
  } | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 3400);
  };

  const triggerMascotReaction = (mood: MascotReaction['mood'], text: string) => {
    const id = Date.now() + Math.random();
    setMascotReaction({ id, mood, text });
    setTimeout(() => {
      setMascotReaction((cur) => (cur && cur.id === id ? null : cur));
    }, 3600);
  };

  useEffect(() => {
    saveState(state);
    document.body.classList.toggle('light-theme', !!state.lightTheme);
    document.body.classList.toggle('large-type', !!state.largeText);
  }, [state]);

  useEffect(() => {
    if (initialBoot.freezeUsedForDate) {
      showToast(`❄️ A Streak Freeze protected your streak for ${initialBoot.freezeUsedForDate}!`);
      if (initialBoot.comebackAwarded) {
        triggerMascotReaction('celebrate', 'Dobrodošli nazaj! +15 XP comeback spark!');
      }
    } else if (initialBoot.comebackAwarded) {
      showToast('🐉 Dobrodošli nazaj! Welcome-back spark: +15 XP');
      triggerMascotReaction('celebrate', 'Vesel sem, da si spet tukaj! +15 XP');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const naturalStage = getNaturalGuardianStage(state);

  useEffect(() => {
    const celebrated = state.lastCelebratedStage ?? 1;
    if (naturalStage > celebrated) {
      const targetStage = GUARDIAN_STAGES[naturalStage - 1];
      setState((prev) => ({
        ...prev,
        lastCelebratedStage: naturalStage,
        gems: (prev.gems || 0) + 15,
      }));
      setEvolutionCeremony({ stage: naturalStage, bonusGems: 15, isPreview: false });
      playTone('chime', state.sound);
      if (state.sound && targetStage?.slBattleCry) {
        speakSlovene(targetStage.slBattleCry);
      }
    }
  }, [naturalStage, state.lastCelebratedStage, state.sound]);

  const handlePreviewEvolution = (stageNum: number) => {
    const targetStage = GUARDIAN_STAGES[Math.max(0, Math.min(GUARDIAN_STAGES.length - 1, stageNum - 1))];
    setEvolutionCeremony({ stage: targetStage.stage, bonusGems: 0, isPreview: true });
    playTone('chime', state.sound);
    if (state.sound && targetStage.slBattleCry) {
      speakSlovene(targetStage.slBattleCry);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('slovene-academy-scenarios-v1', JSON.stringify(completedScenarios));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedScenarios]);

  const awardXp = (amount: number) => {
    const d = todayStr();
    setState((prev) => {
      const next = ensureDailyGoalsForState(prev);
      const rem = (next.gemRemainder || 0) + Math.max(0, amount);
      const earnedGems = Math.floor(rem / 10);
      return {
        ...next,
        days: { ...next.days, [d]: (next.days[d] || 0) + amount },
        gems: (next.gems || 0) + earnedGems,
        gemRemainder: rem % 10,
        dailyStats: next.dailyStats
          ? { ...next.dailyStats, xpEarned: (next.dailyStats.xpEarned || 0) + amount }
          : next.dailyStats,
      };
    });
  };

  const recordGoal = (key: 'storyScenes' | 'moduleQs' | 'audioPlays', amount = 1) => {
    setState((prev) => {
      const next = ensureDailyGoalsForState(prev);
      if (!next.dailyStats || !next.dailyGoals) return next;
      const updatedStats = { ...next.dailyStats, [key]: (next.dailyStats[key] || 0) + amount };
      const allDone = next.dailyGoals.items.every((it) => (updatedStats[it.key] || 0) >= it.target);
      let unlocked = next.unlockedCosmetics;
      let equipped = next.equippedCosmetic;
      const d = todayStr();
      let days = next.days;

      if (allDone && !updatedStats.claimed) {
        updatedStats.claimed = true;
        const rid = next.dailyGoals.rewardId;
        if (!unlocked.includes(rid)) {
          unlocked = [...unlocked, rid];
          equipped = rid;
        }
        days = { ...days, [d]: (days[d] || 0) + 30 };
        const cos = MASCOT_COSMETICS.find((c) => c.id === rid);
        showToast(`🎁 Daily Tri-Goal Complete! Unlocked ${cos ? cos.name : 'Mascot Adornment'} +30 XP!`);
      }

      return {
        ...next,
        dailyStats: updatedStats,
        unlockedCosmetics: unlocked,
        equippedCosmetic: equipped,
        days,
      };
    });
  };

  const handlePlayAudio = (text: string) => {
    speakSlovene(text, state.slowSpeech ? 0.72 : 0.88);
    recordGoal('audioPlays', 1);
  };

  const handlePlayTone = (type: 'correct' | 'gentle' | 'chime') => {
    playTone(type, state.sound);
  };

  const handleBuyStreakFreeze = () => {
    setState((prev) => {
      const count = prev.streakFreezes || 0;
      if (count >= 3 || prev.gems < STREAK_FREEZE_PRICE) return prev;
      showToast('❄️ Streak Freeze stocked! Your streak is protected if you miss 1 day.');
      triggerMascotReaction('happy', 'Ledeni ščit pripravljen! (Streak Freeze ready)');
      return {
        ...prev,
        gems: prev.gems - STREAK_FREEZE_PRICE,
        streakFreezes: count + 1,
      };
    });
  };

  const handleClaimDragonChest = (): DragonProverbGift | null => {
    const progress = getDragonChestProgress(state);
    if (progress.readyCount <= 0) return null;
    const gift = DRAGON_PROVERB_GIFTS[progress.claimed % DRAGON_PROVERB_GIFTS.length];
    const d = todayStr();
    setState((prev) => {
      const next = ensureDailyGoalsForState(prev);
      const curProg = getDragonChestProgress(next);
      if (curProg.readyCount <= 0) return prev;
      return {
        ...next,
        mascotChestsClaimed: (next.mascotChestsClaimed || 0) + 1,
        gems: (next.gems || 0) + 5,
        days: { ...next.days, [d]: (next.days[d] || 0) + 10 },
        dailyStats: next.dailyStats
          ? { ...next.dailyStats, xpEarned: (next.dailyStats.xpEarned || 0) + 10 }
          : next.dailyStats,
      };
    });
    playTone('chime', state.sound);
    if (state.sound) speakSlovene(gift.sl, state.slowSpeech ? 0.72 : 0.88);
    showToast(`🎁 Dragon Ember Chest claimed: +5 💎 Gems, +10 XP & “${gift.sl}”`);
    triggerMascotReaction('celebrate', `Zaklad! +5 💎 · “${gift.sl}”`);
    return gift;
  };

  const handleBookmarkWord = (word: string, entry: WordEntry) => {
    const clean = word.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    if (!clean) return;
    setState((prev) => {
      const cur = prev.savedWords || {};
      if (cur[clean]) {
        const next = { ...cur };
        delete next[clean];
        showToast(`Removed "${clean}" from your Wordbook.`);
        return { ...prev, savedWords: next };
      }
      showToast(`🔖 Saved "${clean}" to your personal Wordbook!`);
      return {
        ...prev,
        savedWords: {
          ...cur,
          [clean]: {
            sl: clean,
            en: entry.en,
            base: entry.base,
            pos: entry.pos,
            addedAt: Date.now(),
          },
        },
      };
    });
  };

  const handleRemoveSavedWord = (wordKey: string) => {
    setState((prev) => {
      const next = { ...(prev.savedWords || {}) };
      delete next[wordKey];
      return { ...prev, savedWords: next };
    });
  };

  const handleCompleteReading = (readingId: string, score: number, total: number) => {
    const prevBest = state.readingsDone?.[readingId] || 0;
    const newlyMastered = prevBest < total && score >= total;
    setState((prev) => ({
      ...prev,
      readingsDone: {
        ...(prev.readingsDone || {}),
        [readingId]: Math.max(prev.readingsDone?.[readingId] || 0, score),
      },
    }));
    if (newlyMastered) {
      awardXp(15);
      recordGoal('storyScenes', 1);
      showToast('📖 Reading Studio text mastered! +15 XP & +8 Dragon Essence');
      triggerMascotReaction('celebrate', 'Odlično branje! (+15 XP)');
    } else if (score > prevBest) {
      awardXp(5);
      showToast('📖 Progress saved in Reading Studio! +5 XP');
    }
  };

  const handleApplyPlacement = (tier: CEFRTier, startModuleId: number) => {
    setPlacementOpen(false);
    setState((prev) => ({
      ...prev,
      activeId: startModuleId,
      placementDone: tier,
    }));
    setLearnFilter(tier);
    setActiveModuleId(null);
    setTab('learn');
    awardXp(15);
    showToast(`🎯 Placement complete: Recommended starting level ${tier} (+15 XP)!`);
    triggerMascotReaction('celebrate', `Pripravljena za ${tier}! (+15 XP)`);
  };

  const [hasPreModBackup, setHasPreModBackup] = useState<boolean>(() => {
    try {
      return !!localStorage.getItem(PREMOD_BACKUP_KEY);
    } catch {
      return false;
    }
  });

  const handleToggleModeratorMode = () => {
    setState((prev) => {
      const enabling = !prev.moderatorMode;
      if (enabling) {
        try {
          if (!localStorage.getItem(PREMOD_BACKUP_KEY)) {
            localStorage.setItem(
              PREMOD_BACKUP_KEY,
              JSON.stringify({ state: prev, completedScenarios })
            );
            setHasPreModBackup(true);
          }
        } catch {
          // ignore quota error
        }
        showToast('🧪 Moderator Mode enabled — all bonuses & testing controls unlocked!');
        triggerMascotReaction('celebrate', 'Moderator Mode active! Test any stage or upgrade.');
        return { ...prev, moderatorMode: true };
      }
      showToast('Moderator Mode turned off.');
      return { ...prev, moderatorMode: false, moderatorStageOverride: null };
    });
  };

  const handleSetModeratorStage = (stage: number | null) => {
    setState((prev) => ({ ...prev, moderatorMode: true, moderatorStageOverride: stage }));
    if (stage) {
      triggerMascotReaction('happy', `Testing Stage ${stage} Triglavček!`);
    } else {
      showToast('Mascot stage set back to natural progress.');
    }
  };

  const handleModeratorUnlockAllRewards = () => {
    const d = todayStr();
    const allCosmeticIds = MASCOT_COSMETICS.map((c) => c.id);
    setState((prev) => {
      const next = ensureDailyGoalsForState(prev);
      return {
        ...next,
        moderatorMode: true,
        gems: Math.max(next.gems || 0, 0) + 500,
        unlockedCosmetics: allCosmeticIds,
        days: { ...next.days, [d]: (next.days[d] || 0) + 200 },
        dailyStats: next.dailyStats
          ? {
              ...next.dailyStats,
              storyScenes: 99,
              moduleQs: 99,
              audioPlays: 99,
              xpEarned: (next.dailyStats.xpEarned || 0) + 200,
              claimed: true,
            }
          : next.dailyStats,
      };
    });
    showToast('🎁 Unlocked all 10 mascot upgrades, Daily Chest, +500 💎 & +200 XP!');
    triggerMascotReaction('celebrate', 'Vse nagrade odklenjene! (+500 💎)');
  };

  const handleModeratorUnlockAllContent = () => {
    const doneModules: Record<number, number> = {};
    MODULES.forEach((m) => {
      doneModules[m.id] = 100;
    });
    const doneStories: Record<number, boolean> = {};
    STORY_CHAPTERS.forEach((ch) => {
      doneStories[ch.id] = true;
    });
    const doneGrammar: Record<string, boolean> = { dual_spotlight: true };
    MODULES.forEach((m) => {
      doneGrammar[`mod_${m.id}`] = true;
    });
    const doneReadings: Record<string, number> = {};
    STORIES.forEach((s) => {
      doneReadings[s.id] = READING_EXTENSIONS[s.id]?.questions?.length || 3;
    });
    const doneScenarios: Record<string, boolean> = {};
    CONVERSATION_SCENARIOS.forEach((sc) => {
      doneScenarios[sc.id] = true;
    });
    setCompletedScenarios(doneScenarios);
    setState((prev) => {
      const daysWithHistory = { ...prev.days };
      for (let offset = 0; offset < 21; offset++) {
        const dt = new Date();
        dt.setDate(dt.getDate() - offset);
        const ds = dateStr(dt);
        if (!daysWithHistory[ds] || daysWithHistory[ds] < 50) {
          daysWithHistory[ds] = 50;
        }
      }
      return {
        ...prev,
        moderatorMode: true,
        done: doneModules,
        storyDone: doneStories,
        gramMastered: doneGrammar,
        readingsDone: doneReadings,
        days: daysWithHistory,
        streakFreezes: 3,
        moderatorStageOverride: null,
      };
    });
    showToast(`🏆 Unlocked all ${MODULES.length} modules, ${STORY_CHAPTERS.length} story chapters, ${STORIES.length} readings & 21 active days!`);
    triggerMascotReaction('celebrate', `Stage ${TOTAL_EVOLUTION_STAGES} Sovereign unlocked!`);
  };

  const handleRestorePreModBackup = () => {
    try {
      const raw = localStorage.getItem(PREMOD_BACKUP_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.state) {
        setState(ensureDailyGoalsForState({ ...parsed.state, moderatorMode: false, moderatorStageOverride: null }));
      }
      if (parsed.completedScenarios) {
        setCompletedScenarios(parsed.completedScenarios);
      }
      localStorage.removeItem(PREMOD_BACKUP_KEY);
      setHasPreModBackup(false);
      showToast('↺ Restored your exact pre-moderator progress.');
    } catch {
      showToast('Could not restore backup.');
    }
  };

  const dueKeys = useMemo(() => {
    const now = Date.now();
    return Object.keys(state.cards).filter((k) => state.cards[k].due <= now);
  }, [state.cards]);

  const guardian = getGuardian(state);
  const evo = getEvolutionStatus(state);
  const chestProgress = getDragonChestProgress(state);
  const exposedWordCount = useMemo(() => getExposedDictionaryEntries(state).length, [state]);

  const navItems: { id: NavTab; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'story', icon: '📖', label: 'Story' },
    { id: 'learn', icon: '📚', label: 'Learn' },
    { id: 'review', icon: '🔁', label: dueKeys.length ? `Review (${dueKeys.length})` : 'Review' },
    { id: 'grammar', icon: '📐', label: 'Grammar' },
    { id: 'hub', icon: '💬', label: 'Practice' },
    { id: 'settings', icon: '⚙', label: 'Settings' },
  ];

  const handleNavigate = (nextTab: NavTab) => {
    setTab(nextTab);
    if (nextTab !== 'learn') setActiveModuleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeModule = MODULES.find((m) => m.id === state.activeId) || MODULES[0];

  return (
    <div className="min-h-screen pb-24 lg:pb-10">
      <TitleBanner
        state={state}
        guardian={guardian}
        evo={evo}
        activeModule={activeModule}
        currentTab={tab}
        mascotMood={mascotReaction?.mood || (chestProgress.readyCount > 0 ? 'celebrate' : 'idle')}
        onOpenMascot={(targetTab) => setMascotOpenTab(targetTab)}
        onPlayAudio={handlePlayAudio}
        onResumeModule={(id) => {
          setState((s) => ({ ...s, activeId: id }));
          setActiveModuleId(id);
          setTab('learn');
        }}
      />

      {/* Responsive Shell: Sticky Side Navigation Rail (lg+) + Main Content */}
      <div className="mx-auto max-w-[1080px] px-4 pt-5 lg:flex lg:items-start lg:gap-6">
        <aside
          aria-label="Primary desktop navigation"
          className="hidden lg:sticky lg:top-5 lg:flex lg:w-52 lg:shrink-0 lg:flex-col lg:gap-3"
        >
          <nav className="flex flex-col gap-1 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-2.5 shadow-[var(--shadow)]">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[42px] items-center justify-between gap-2.5 rounded-xl px-3 text-left text-sm transition-colors ${
                    active
                      ? 'bg-[var(--gold-bg)] font-bold text-[var(--gold)] ring-1 ring-[var(--gold)]/35'
                      : 'font-medium text-[var(--mut)] hover:bg-[var(--bg-elev)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span aria-hidden="true" className="text-base">
                      {item.icon}
                    </span>
                    <span className="truncate">{item.id === 'review' ? 'Review' : item.label}</span>
                  </span>
                  {item.id === 'review' && dueKeys.length > 0 && (
                    <span className="text-xs font-bold text-[var(--acc-2)] tabular-nums">
                      {dueKeys.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setReviewSubTab(exposedWordCount > 0 ? 'learnt' : 'dictionary');
              handleNavigate('review');
            }}
            className={`rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
              tab === 'review' && (reviewSubTab === 'learnt' || reviewSubTab === 'dictionary')
                ? 'border-[var(--gold)] bg-[var(--gold-bg)]'
                : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]/60'
            }`}
          >
            <div className="text-xs font-bold text-[var(--gold)]">📖 Dictionary &amp; Words</div>
            <div className="mt-0.5 text-[11px] text-[var(--mut)] tabular-nums">
              {exposedWordCount} learnt · {ALL_DICTIONARY_ENTRIES.length} total
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPlacementOpen(true)}
            className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--gold)]/60"
          >
            <div className="text-xs font-bold text-[var(--gold)]">🎯 Level Check</div>
            <div className="mt-0.5 text-[11px] text-[var(--mut)]">Calibrate A1–C2 anytime</div>
          </button>
        </aside>

        <main className="min-w-0 flex-1 max-w-[840px]">
        <ErrorBoundary key={tab} area={tab} onRecover={() => setTab('home')}>
        {tab === 'home' && (
          <DashboardHome
            state={state}
            dueCount={dueKeys.length}
            completedScenarios={completedScenarios}
            onNavigate={handleNavigate}
            onOpenModule={(id) => {
              setState((s) => ({ ...s, activeId: id }));
              setActiveModuleId(id);
              setTab('learn');
            }}
            onOpenStory={(chId) => {
              setStoryStartChapter(chId);
              setTab('story');
            }}
            onOpenCefrLearn={(tier) => {
              setLearnFilter(tier);
              setActiveModuleId(null);
              setTab('learn');
            }}
            onOpenConversationPractice={() => {
              setPracticeTab('roleplay');
              setTab('hub');
            }}
            onSetGoal={(g) => setState((s) => ({ ...s, goal: g }))}
            onToggleSound={() => setState((s) => ({ ...s, sound: !s.sound }))}
            onOpenWotd={() => setWotdOpen(true)}
            onOpenMascotHub={(t) => setMascotOpenTab(t)}
            onPlayAudio={handlePlayAudio}
            onPlayTone={handlePlayTone}
            onAwardXp={awardXp}
            onRecordGoal={recordGoal}
            onHealWeakWord={(vocabKey, ok) => {
              setState((s) => ({
                ...s,
                mis: {
                  ...s.mis,
                  [vocabKey]: ok ? Math.max(0, (s.mis[vocabKey] || 0) - 1) : (s.mis[vocabKey] || 0) + 1,
                },
              }));
            }}
            onOpenPlacement={() => setPlacementOpen(true)}
            onBuyStreakFreeze={handleBuyStreakFreeze}
            onOpenDictionary={(mode) => {
              setReviewSubTab(mode);
              handleNavigate('review');
            }}
            onOpenPairMatch={() => {
              setPracticeTab('match');
              handleNavigate('hub');
            }}
          />
        )}

        {tab === 'story' && (
          <StoryMode
            state={state}
            initialChapterId={storyStartChapter}
            onAwardXp={awardXp}
            onRecordGoal={recordGoal}
            onCompleteChapter={(chId, cleanFirstTry) => {
              const bonusXp = cleanFirstTry ? 30 : 20;
              const bonusGems = cleanFirstTry ? 3 : 1;
              setState((s) => {
                const already = !!s.storyDone[chId];
                if (!already) {
                  showToast(
                    cleanFirstTry
                      ? `🐉 Clean First-Try Story Mastery! +${bonusXp} XP & +${bonusGems} 💎`
                      : `🐉 Chapter complete! Triglavček is proud: +${bonusXp} XP & +${bonusGems} 💎`
                  );
                } else if (cleanFirstTry) {
                  showToast(`🐉 Clean replay mastery! +${bonusXp} XP & +${bonusGems} 💎`);
                }
                return {
                  ...s,
                  gems: (s.gems || 0) + bonusGems,
                  storyDone: { ...s.storyDone, [chId]: true },
                };
              });
              triggerMascotReaction(
                'celebrate',
                cleanFirstTry ? `Bravissimo! +${bonusXp} XP & +${bonusGems} 💎` : `Odlično! Chapter finished (+${bonusXp} XP)`
              );
              awardXp(bonusXp);
              if (cleanFirstTry) playTone('chime', state.sound);
            }}
            onPlayAudio={handlePlayAudio}
            onPlayTone={handlePlayTone}
            onGoHome={() => handleNavigate('home')}
            onOpenMascotWorkshop={() => setMascotOpenTab('workshop')}
          />
        )}

        {tab === 'learn' && (
          <LearnModules
            state={state}
            filterTier={learnFilter}
            onChangeFilter={setLearnFilter}
            activeModuleId={activeModuleId}
            onOpenModule={(id) => {
              setState((s) => ({ ...s, activeId: id }));
              setActiveModuleId(id);
            }}
            onCloseModule={() => setActiveModuleId(null)}
            onOpenGlossary={(tag) => setGlossaryTag(tag)}
            onPlayAudio={handlePlayAudio}
            onPlayTone={handlePlayTone}
            onGradeQuestion={(vocabKey, ok) => {
              if (ok) {
                awardXp(10);
                triggerMascotReaction('happy', 'Bravo! +10 XP');
              } else {
                triggerMascotReaction('encourage', 'Ni problema — I saved this word for a Dragon Sprint!');
              }
              setState((s) => ({
                ...s,
                mis: {
                  ...s.mis,
                  [vocabKey]: ok ? Math.max(0, (s.mis[vocabKey] || 0) - 1) : (s.mis[vocabKey] || 0) + 1,
                },
              }));
              recordGoal('moduleQs', 1);
            }}
            onFinishModule={(mod: CurriculumModule, pct: number) => {
              const pass = pct >= 60;
              setState((s) => {
                const newCards = { ...s.cards };
                if (pass) {
                  mod.w.forEach((_, idx) => {
                    const k = `${mod.id}:${idx}`;
                    if (!newCards[k]) newCards[k] = { b: 0, due: Date.now() };
                  });
                }
                const nextMod = MODULES[MODULES.findIndex((m) => m.id === mod.id) + 1];
                return {
                  ...s,
                  done: pass ? { ...s.done, [mod.id]: Math.max(s.done[mod.id] || 0, pct) } : s.done,
                  cards: newCards,
                  activeId: pass && nextMod ? nextMod.id : s.activeId,
                };
              });
              if (pass) awardXp(15);
              if (pct >= 80) {
                awardXp(10);
                showToast('🐉 Triglavček found a bonus gift: +10 XP!');
              }
            }}
          />
        )}

        {tab === 'review' && (
          <ReviewView
            state={state}
            subTab={reviewSubTab}
            onChangeSubTab={setReviewSubTab}
            dueKeys={dueKeys}
            onPlayAudio={handlePlayAudio}
            onOpenGlossary={(tag) => setGlossaryTag(tag)}
            onRateCard={(key, good) => {
              if (good) awardXp(5);
              setState((s) => {
                if (key.startsWith('dict:')) return s;
                const curCard = s.cards[key] || { b: 0, due: Date.now() };
                const nextBox = good ? Math.min(curCard.b + 1, 5) : 0;
                const trackMistake = !good && !key.startsWith('wb:');
                return {
                  ...s,
                  cards: {
                    ...s.cards,
                    [key]: { b: nextBox, due: Date.now() + SRS_INTERVALS[nextBox] * 864e5 },
                  },
                  mis: trackMistake ? { ...s.mis, [key]: (s.mis[key] || 0) + 1 } : s.mis,
                };
              });
            }}
            onRemoveSavedWord={handleRemoveSavedWord}
            onBookmarkWord={handleBookmarkWord}
            onOpenModule={(id) => {
              setState((s) => ({ ...s, activeId: id }));
              setActiveModuleId(id);
              setTab('learn');
            }}
            onOpenStory={(chId) => {
              setStoryStartChapter(chId);
              setTab('story');
            }}
            onGoHome={() => handleNavigate('home')}
          />
        )}

        {tab === 'grammar' && (
          <GrammarHub
            state={state}
            onOpenGlossary={(tag) => setGlossaryTag(tag)}
            onAwardXp={awardXp}
            onRecordGoal={recordGoal}
            onMasterRule={(ruleId, xpAmount) => {
              awardXp(xpAmount);
              recordGoal('moduleQs', 1);
              setState((s) => {
                if (!s.gramMastered[ruleId]) {
                  showToast('✨ Rule Mastered! +15 XP & Mastery Badge unlocked!');
                }
                return { ...s, gramMastered: { ...s.gramMastered, [ruleId]: true } };
              });
            }}
            onPlayTone={handlePlayTone}
          />
        )}

        {tab === 'hub' && (
          <PracticeHub
            state={state}
            subTab={practiceTab}
            onChangeSubTab={setPracticeTab}
            completedScenarios={completedScenarios}
            readingsDone={state.readingsDone || {}}
            savedWords={state.savedWords || {}}
            slowSpeech={!!state.slowSpeech}
            onToggleSlowSpeech={() => setState((s) => ({ ...s, slowSpeech: !s.slowSpeech }))}
            onCompleteReading={handleCompleteReading}
            onBookmarkWord={handleBookmarkWord}
            onCompleteScenario={(scenarioId, earnedXp) => {
              setCompletedScenarios((prev) => ({ ...prev, [scenarioId]: true }));
              awardXp(earnedXp);
              recordGoal('storyScenes', 1);
              showToast(`💬 Conversation complete! +${earnedXp} XP`);
              triggerMascotReaction('celebrate', `Super pogovor! +${earnedXp} XP`);
            }}
            onPlayAudio={handlePlayAudio}
            onPlayTone={handlePlayTone}
            onAwardXp={awardXp}
            onRecordGoal={recordGoal}
            onHealWeakWord={(vocabKey, ok) => {
              setState((s) => ({
                ...s,
                mis: {
                  ...s.mis,
                  [vocabKey]: ok ? Math.max(0, (s.mis[vocabKey] || 0) - 1) : (s.mis[vocabKey] || 0) + 1,
                },
              }));
            }}
            onRecordMatchBest={(score, fastestWaveMs) => {
              setState((s) => {
                const nextBestScore = Math.max(s.matchBestScore || 0, score);
                const nextFastest =
                  fastestWaveMs == null
                    ? s.matchBestWaveMs
                    : s.matchBestWaveMs == null
                    ? fastestWaveMs
                    : Math.min(s.matchBestWaveMs, fastestWaveMs);
                if (nextBestScore === s.matchBestScore && nextFastest === s.matchBestWaveMs) {
                  return s;
                }
                return {
                  ...s,
                  matchBestScore: nextBestScore > 0 ? nextBestScore : s.matchBestScore,
                  matchBestWaveMs: nextFastest,
                };
              });
            }}
          />
        )}

        {tab === 'settings' && (
          <SettingsView
            state={state}
            hasPreModBackup={hasPreModBackup}
            onBackHome={() => handleNavigate('home')}
            onToggleTheme={() => setState((s) => ({ ...s, lightTheme: !s.lightTheme }))}
            onToggleLargeText={() => setState((s) => ({ ...s, largeText: !s.largeText }))}
            onToggleSound={() => setState((s) => ({ ...s, sound: !s.sound }))}
            onToggleSlowSpeech={() => setState((s) => ({ ...s, slowSpeech: !s.slowSpeech }))}
            onToggleStrictDiacritics={() => setState((s) => ({ ...s, strictDiacritics: !s.strictDiacritics }))}
            onOpenPlacement={() => setPlacementOpen(true)}
            onSetGoal={(g) => setState((s) => ({ ...s, goal: g }))}
            onReplayIntro={() => {
              setState((s) => ({ ...s, introDismissed: false }));
              setIntroOpen(true);
            }}
            onImportProgress={(imported) => setState(ensureDailyGoalsForState(imported))}
            onToast={showToast}
            onToggleModeratorMode={handleToggleModeratorMode}
            onSetModeratorStage={handleSetModeratorStage}
            onModeratorUnlockAllRewards={handleModeratorUnlockAllRewards}
            onModeratorUnlockAllContent={handleModeratorUnlockAllContent}
            onRestorePreModBackup={handleRestorePreModBackup}
            onPreviewEvolution={handlePreviewEvolution}
          />
        )}
        </ErrorBoundary>
        </main>
      </div>

      {/* Mobile / Tablet Bottom Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--line)] bg-[#130924] px-1 py-1.5 shadow-[0_-6px_24px_rgba(0,0,0,0.45)] lg:hidden"
      >
        {navItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[48px] flex-1 flex-col items-center justify-center rounded-xl px-1 text-[11px] transition-colors ${
                active ? 'font-bold text-[#e6b44c]' : 'font-medium text-[#a799ba] hover:text-[#f5efe6]'
              }`}
            >
              <span aria-hidden="true" className="mb-0.5 text-base">
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating Mascot & Modals */}
      <FloatingMascot
        state={state}
        currentView={tab}
        dueCount={dueKeys.length}
        externalOpenTab={mascotOpenTab}
        onClearExternalOpen={() => setMascotOpenTab(null)}
        reaction={mascotReaction}
        onEquipCosmetic={(id) => {
          setState((s) => ({ ...s, equippedCosmetic: id }));
          showToast('✨ Triglavček equipped a new look!');
        }}
        onBuyCosmetic={(id, price) => {
          setState((s) => {
            if (s.gems < price || s.unlockedCosmetics.includes(id)) return s;
            showToast('🎉 New cosmetic unlocked and equipped!');
            return {
              ...s,
              gems: s.gems - price,
              unlockedCosmetics: [...s.unlockedCosmetics, id],
              equippedCosmetic: id,
            };
          });
        }}
        onPlayAudio={handlePlayAudio}
        onPlayTone={handlePlayTone}
        onAwardXp={awardXp}
        onRecordGoal={recordGoal}
        onHealWeakWord={(vocabKey, ok) => {
          setState((s) => ({
            ...s,
            mis: {
              ...s.mis,
              [vocabKey]: ok ? Math.max(0, (s.mis[vocabKey] || 0) - 1) : (s.mis[vocabKey] || 0) + 1,
            },
          }));
        }}
        onNavigateAction={(action) => {
          if (action.tab === 'learn' && action.moduleId) {
            setState((s) => ({ ...s, activeId: action.moduleId! }));
            setActiveModuleId(action.moduleId);
            setTab('learn');
          } else if (action.tab === 'hub') {
            if (action.practiceTab) setPracticeTab(action.practiceTab);
            setTab('hub');
          } else {
            handleNavigate(action.tab);
          }
        }}
        onToggleModeratorMode={handleToggleModeratorMode}
        onSetModeratorStage={handleSetModeratorStage}
        onModeratorUnlockCosmeticsAndGems={handleModeratorUnlockAllRewards}
        onBuyStreakFreeze={handleBuyStreakFreeze}
        onPreviewEvolution={handlePreviewEvolution}
        onClaimDragonChest={handleClaimDragonChest}
        onBookmarkWord={handleBookmarkWord}
      />

      <PlacementModal
        open={placementOpen}
        onClose={() => setPlacementOpen(false)}
        onApplyPlacement={handleApplyPlacement}
        onPlayTone={handlePlayTone}
      />
      <EvolutionModal
        stage={evolutionCeremony?.stage ?? null}
        equippedCosmetic={state.equippedCosmetic}
        bonusGems={evolutionCeremony?.bonusGems ?? 0}
        isPreview={evolutionCeremony?.isPreview ?? false}
        onClose={() => setEvolutionCeremony(null)}
        onPlayAudio={handlePlayAudio}
      />
      <GlossaryModal tagKey={glossaryTag} onClose={() => setGlossaryTag(null)} />
      <WotdModal
        open={wotdOpen}
        state={state}
        onClose={(claimXp) => {
          setWotdOpen(false);
          if (claimXp && state.wotdXp !== todayStr()) {
            setState((s) => ({ ...s, wotdXp: todayStr() }));
            awardXp(5);
          }
        }}
        onStartStory={() => {
          setWotdOpen(false);
          handleNavigate('story');
        }}
        onPlayAudio={handlePlayAudio}
        onBookmarkWord={handleBookmarkWord}
      />
      <IntroModal
        open={introOpen}
        state={state}
        onClose={(neverAgain) => {
          setIntroOpen(false);
          if (neverAgain) setState((s) => ({ ...s, introDismissed: true }));
        }}
        onStartPlacement={(neverAgain) => {
          setIntroOpen(false);
          if (neverAgain) setState((s) => ({ ...s, introDismissed: true }));
          setPlacementOpen(true);
        }}
      />

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-md rounded-xl border border-[var(--gold)] bg-[#23143d] px-4 py-3 text-center text-xs font-medium text-[#f5efe6] shadow-lg lg:bottom-6"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
