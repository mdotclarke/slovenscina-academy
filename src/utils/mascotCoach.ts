import { CASE_DRILLS, MODULES } from '../data/curriculum';
import {
  computeDragonEssence,
  DRAGON_PROVERB_GIFTS,
  getActiveStudyDays,
  getGuardian,
  GUARDIAN_STAGES,
  TOTAL_EVOLUTION_STAGES,
} from '../data/mascot';
import { STORY_CHAPTERS } from '../data/stories';
import type { NavTab, PracticeSubTab, UserState, VocabItem } from '../types';
import { shuffle, todayStr, totalXp } from './storage';

export interface DragonSprintQuestion {
  id: string;
  tag: string;
  prompt: string;
  slDisplay: string;
  pron?: string;
  audioText?: string;
  opts: string[];
  answerIdx: number;
  why: string;
  vocabKey?: string;
}

export interface CoachRecommendation {
  slGreeting: string;
  enSub: string;
  message: string;
  actionLabel: string;
  action: { tab: NavTab; moduleId?: number; practiceTab?: PracticeSubTab };
}

export function getEvolutionStatus(state: UserState) {
  const current = getGuardian(state);
  const next = GUARDIAN_STAGES.find((g) => g.stage === current.stage + 1) || null;
  const essence = computeDragonEssence(state);
  const activeDays = getActiveStudyDays(state);
  const currentFloor = current.essenceReq;
  const nextThreshold = next ? next.essenceReq : current.essenceReq;
  const nextDaysReq = next ? next.daysReq : current.daysReq;
  const daysNeeded = next ? Math.max(0, nextDaysReq - activeDays) : 0;
  const essenceNeeded = next ? Math.max(0, nextThreshold - essence) : 0;
  const waitingForDays = !!next && essence >= nextThreshold && activeDays < nextDaysReq;

  let progressPct = 100;
  if (next) {
    const essRatio = Math.min(1, Math.max(0, (essence - currentFloor) / Math.max(1, nextThreshold - currentFloor)));
    const prevDays = current.daysReq || 0;
    const dayRatio =
      nextDaysReq > prevDays
        ? Math.min(1, Math.max(0, (activeDays - prevDays) / Math.max(1, nextDaysReq - prevDays)))
        : 1;
    const combined = Math.round((essRatio * 0.65 + dayRatio * 0.35) * 100);
    progressPct = Math.min(96, Math.max(4, combined));
  }

  let nextGoalHint = `Max Sovereign form (Stage ${TOTAL_EVOLUTION_STAGES}/${TOTAL_EVOLUTION_STAGES}) awakened — full aura and wings active!`;
  if (next) {
    if (waitingForDays) {
      nextGoalHint = `Essence ready (${essence}/${nextThreshold})! Return and earn XP on ${daysNeeded} more ${daysNeeded === 1 ? 'day' : 'days'} (${activeDays}/${nextDaysReq} active days) to evolve into ${next.shortName}!`;
    } else if (daysNeeded > 0) {
      nextGoalHint = `${essence}/${nextThreshold} Essence (${essenceNeeded} more) & ${activeDays}/${nextDaysReq} active days to evolve into ${next.shortName}!`;
    } else {
      nextGoalHint = `Active days met (${activeDays}/${nextDaysReq})! Earn ${essenceNeeded} more Essence to evolve into ${next.shortName}!`;
    }
  }

  return {
    totalStages: TOTAL_EVOLUTION_STAGES,
    current,
    next,
    essence,
    activeDays,
    currentFloor,
    nextThreshold,
    nextDaysReq,
    essenceNeeded,
    daysNeeded,
    waitingForDays,
    progressPct,
    nextGoalHint,
  };
}

export function getWeakWords(state: UserState): { key: string; item: VocabItem; misses: number; moduleTitle: string }[] {
  const results: { key: string; item: VocabItem; misses: number; moduleTitle: string }[] = [];
  for (const [key, misses] of Object.entries(state.mis || {})) {
    if (!misses || misses <= 0) continue;
    const [mIdStr, idxStr] = key.split(':');
    const mod = MODULES.find((m) => m.id === Number(mIdStr));
    const item = mod?.w[Number(idxStr)];
    if (mod && item) {
      results.push({ key, item, misses, moduleTitle: mod.t });
    }
  }
  return results.sort((a, b) => b.misses - a.misses).slice(0, 5);
}

export const CHEST_XP_THRESHOLD = 60;

export function getDragonChestProgress(state: UserState) {
  const xp = totalXp(state);
  const totalEarned = Math.floor(xp / CHEST_XP_THRESHOLD);
  const claimed = Math.min(totalEarned, Math.max(0, state.mascotChestsClaimed || 0));
  const readyCount = Math.max(0, totalEarned - claimed);
  const xpIntoCurrent = xp % CHEST_XP_THRESHOLD;
  const pct = readyCount > 0 ? 100 : Math.min(100, Math.round((xpIntoCurrent / CHEST_XP_THRESHOLD) * 100));
  const nextGift = DRAGON_PROVERB_GIFTS[claimed % DRAGON_PROVERB_GIFTS.length];
  return {
    totalXpVal: xp,
    chestThreshold: CHEST_XP_THRESHOLD,
    totalEarned,
    claimed,
    readyCount,
    xpIntoCurrent,
    xpToNext: CHEST_XP_THRESHOLD - xpIntoCurrent,
    pct,
    nextGift,
  };
}

export function getSmartCoachRecommendation(
  state: UserState,
  currentView: NavTab,
  dueCount: number
): CoachRecommendation {
  const chest = getDragonChestProgress(state);
  const weak = getWeakWords(state);
  const activeMod = MODULES.find((m) => m.id === state.activeId) || MODULES[0];
  const nextStory = STORY_CHAPTERS.find((c) => !state.storyDone[c.id]) || STORY_CHAPTERS[0];
  const todayXp = state.days[todayStr()] || 0;

  if (chest.readyCount > 0 && currentView === 'home') {
    return {
      slGreeting: 'Imava zaklad za naju!',
      enSub: 'We have a treasure waiting!',
      message: `Your XP charged ${chest.readyCount === 1 ? 'a Dragon Ember Chest' : `${chest.readyCount} Dragon Ember Chests`}! Claim +5 💎 Gems, +10 XP & a new Slovene proverb gift above.`,
      actionLabel: `Play ${nextStory.chNum} Story →`,
      action: { tab: 'story' },
    };
  }

  if (currentView === 'story') {
    return {
      slGreeting: 'Beriva zgodbo skupaj!',
      enSub: 'Let’s read the story together!',
      message: `Look at my story beat and numbered English cues for each blank—and tap “Ask Triglavček” anytime for a case or ending clue. Clean first-try solves earn +3 💎 Gems!`,
      actionLabel: `Drill ${activeMod.t} Vocab →`,
      action: { tab: 'learn', moduleId: activeMod.id },
    };
  }

  if (weak.length > 0 && currentView !== 'review') {
    const top = weak[0];
    return {
      slGreeting: 'Poglejva to besedo skupaj!',
      enSub: 'Let’s look at this word together!',
      message: `You stumbled on “${top.item.sl}” (${top.item.en}) recently. Run a quick Dragon Sprint below to lock it in and heal weak words!`,
      actionLabel: `Open ${top.moduleTitle}`,
      action: { tab: 'learn', moduleId: Number(top.key.split(':')[0]) },
    };
  }

  if (dueCount >= 3 && currentView !== 'review') {
    return {
      slGreeting: 'Čas za hitro ponovitev!',
      enSub: 'Time for a quick review!',
      message: `You have ${dueCount} flashcards ready for spaced repetition. Clearing them keeps your memory sharp and charges my Ember Chest.`,
      actionLabel: `Review ${dueCount} Cards →`,
      action: { tab: 'review' },
    };
  }

  if (currentView === 'learn') {
    return {
      slGreeting: 'Korak za korakom naprej!',
      enSub: 'Step by step forward!',
      message: `Focus on Module ${activeMod.id} (${activeMod.g.t})—then test those same endings inside ${nextStory.chNum}: ${nextStory.title}!`,
      actionLabel: `Open ${nextStory.chNum} Story →`,
      action: { tab: 'story' },
    };
  }

  if (currentView === 'review') {
    return {
      slGreeting: 'Ponavljanje krepi spomin!',
      enSub: 'Review strengthens memory!',
      message: 'Every card you rate earns XP toward my Dragon Ember Chest (+5 💎). Try the 60-Second Pair Match game too for high-speed recall!',
      actionLabel: 'Play 60s Pair Match →',
      action: { tab: 'hub', practiceTab: 'match' },
    };
  }

  if (currentView === 'hub') {
    return {
      slGreeting: 'Govori pogumno!',
      enSub: 'Speak boldly!',
      message: 'Try switching English off in Conversation Practice, shadowing Video Dialogues, or beating your best score in Pari na Čas!',
      actionLabel: `Continue ${nextStory.chNum} Story →`,
      action: { tab: 'story' },
    };
  }

  if (currentView === 'grammar') {
    return {
      slGreeting: 'Končnice povedo zgodbo!',
      enSub: 'Endings tell the story!',
      message: 'Compare Feminine -o (Accusative) vs. Instrumental -om after "z/s". Put these endings straight into action in Story Mode!',
      actionLabel: `Try ${nextStory.chNum} Story →`,
      action: { tab: 'story' },
    };
  }

  if (todayXp < state.goal) {
    const remaining = state.goal - todayXp;
    return {
      slGreeting: 'Zmoreva to skupaj!',
      enSub: 'We can do this together!',
      message: `You’re ${remaining} XP away from today’s ${state.goal} XP goal. Travel with me in ${nextStory.chNum} (${nextStory.title}) or continue Module ${activeMod.id}!`,
      actionLabel: `Continue ${nextStory.chNum} Story →`,
      action: { tab: 'story' },
    };
  }

  return {
    slGreeting: 'Bravo, mojster!',
    enSub: 'Bravo, master!',
    message: `You hit today’s XP goal! Join me in ${nextStory.chNum}: ${nextStory.title} (+15 Dragon Essence) or play a branching dialogue.`,
    actionLabel: `Play ${nextStory.chNum} Story →`,
    action: { tab: 'story' },
  };
}

export function getSpeakTogetherPhrase(state: UserState): { sl: string; en: string; pron: string; tip: string } {
  const activeMod = MODULES.find((m) => m.id === state.activeId) || MODULES[0];
  const daySeed = new Date().getDate() + new Date().getHours();
  const item = activeMod.w[daySeed % activeMod.w.length] || activeMod.w[0];
  return {
    sl: item.x || item.sl,
    en: item.xe || item.en,
    pron: item.p,
    tip: `From Module ${activeMod.id}: "${item.sl}" = ${item.en}`,
  };
}

export function buildDragonSprint(state: UserState, currentView: NavTab): DragonSprintQuestion[] {
  const weak = getWeakWords(state);
  const activeMod = MODULES.find((m) => m.id === state.activeId) || MODULES[0];
  const allWords = MODULES.flatMap((m) => m.w);
  const qs: DragonSprintQuestion[] = [];
  const usedSl = new Set<string>();

  const makeVocabQ = (item: VocabItem, tag: string, vocabKey?: string): DragonSprintQuestion => {
    const distractors = shuffle(allWords.filter((w) => w.en !== item.en && w.sl !== item.sl))
      .slice(0, 3)
      .map((w) => w.en);
    const opts = shuffle([item.en, ...distractors]);
    return {
      id: `vq-${item.sl}-${Math.random()}`,
      tag,
      prompt: 'What does this Slovene expression mean?',
      slDisplay: item.sl,
      pron: item.p,
      audioText: item.sl,
      opts,
      answerIdx: opts.indexOf(item.en),
      why: `“${item.sl}” means “${item.en}” — e.g. "${item.x}" (${item.xe})`,
      vocabKey,
    };
  };

  // 1. Prioritize weak words if any exist
  for (const w of weak) {
    if (qs.length >= 2) break;
    if (!usedSl.has(w.item.sl)) {
      usedSl.add(w.item.sl);
      qs.push(makeVocabQ(w.item, 'Weak-Word Rescue', w.key));
    }
  }

  // 2. If on Grammar view or if needed, include a Case Drill
  if ((currentView === 'grammar' || qs.length < 2) && CASE_DRILLS.length > 0) {
    const drill = shuffle(CASE_DRILLS)[0];
    const opts = shuffle(drill.o);
    qs.push({
      id: `cd-${drill.a}-${Math.random()}`,
      tag: 'Case Challenge',
      prompt: drill.q,
      slDisplay: drill.q.replace('Complete: ', ''),
      audioText: drill.a,
      opts,
      answerIdx: opts.indexOf(drill.a),
      why: `${drill.hint} Correct form: “${drill.a}”.`,
    });
  }

  // 3. Fill remaining up to 3 questions from active module + neighbors
  // MODULES is sorted by CEFR tier, so module ids are not array positions:
  // look up the module that actually follows the active one.
  const activeIdx = MODULES.findIndex((m) => m.id === activeMod.id);
  const previewMod = MODULES[Math.min(MODULES.length - 1, activeIdx + 1)] ?? activeMod;
  const candidatePool = shuffle([
    ...activeMod.w.map((w, i) => ({ w, key: `${activeMod.id}:${i}`, tag: `Module ${activeMod.id}` })),
    ...(previewMod.id === activeMod.id
      ? []
      : previewMod.w.map((w, i) => ({
          w,
          key: `${previewMod.id}:${i}`,
          tag: 'Preview Challenge',
        }))),
  ]);

  for (const cand of candidatePool) {
    if (qs.length >= 3) break;
    if (!usedSl.has(cand.w.sl)) {
      usedSl.add(cand.w.sl);
      qs.push(makeVocabQ(cand.w, cand.tag, cand.key));
    }
  }

  return qs.slice(0, 3);
}
