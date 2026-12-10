export type CEFRTier = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type NavTab = 'home' | 'story' | 'learn' | 'review' | 'grammar' | 'hub' | 'lesson' | 'settings';

export type PracticeSubTab = 'video' | 'roleplay' | 'reader' | 'match';

export type ReviewSubTab = 'cards' | 'learnt' | 'dictionary' | 'wordbook';

export interface VocabItem {
  sl: string;
  en: string;
  p: string;
  g: '' | 'm' | 'f' | 'n';
  x: string;
  xe: string;
}

export interface ModuleLesson {
  id: string;
  title: string;
  summary: string;
}

export interface ModuleLab {
  dialogue: [string, string][];
  reading: string;
  prompt: string;
  pron: string;
  culture: string;
}

export interface CurriculumModule {
  id: number;
  tier: CEFRTier;
  lvl: string;
  e: string;
  t: string;
  sl: string;
  tag: string;
  dur: string;
  desc: string;
  lessons: ModuleLesson[];
  g: {
    t: string;
    h: string;
  };
  w: VocabItem[];
  lab?: ModuleLab;
}

export interface StoryToken {
  w: string;
  gloss: string;
  note: string;
}

export interface MorphBreakdown {
  part: string;
  role: string;
  meaning: string;
}

export type StoryScene =
  | {
      type: 'flashcard';
      narrative: string;
      sl: string;
      en: string;
      pron: string;
      shortWord?: string;
      note: string;
    }
  | {
      type: 'annotate';
      narrative: string;
      tokens: StoryToken[];
      question: string;
      options: string[];
      answer: number;
      hint: string;
    }
  | {
      type: 'morph';
      narrative: string;
      baseWord: string;
      breakdown: MorphBreakdown[];
      question: string;
      options: string[];
      answer: number;
      hint: string;
    }
  | {
      type: 'cloze';
      narrative: string;
      promptBefore: string;
      promptAfter: string;
      answer: string;
      options: string[];
      translation: string;
      hint: string;
    }
  | {
      type: 'match';
      narrative: string;
      pairs: [string, string][];
      hint: string;
    }
  | {
      type: 'build';
      narrative: string;
      en: string;
      answer: string;
      tiles: string[];
      hint: string;
    }
  | {
      type: 'dialogue';
      narrative: string;
      npc: string;
      npcEn: string;
      options: { sl: string; en: string; ok: boolean }[];
      hint: string;
    }
  | {
      type: 'type';
      narrative: string;
      en: string;
      answer: string;
      pron: string;
      shortWord?: string;
      hint: string;
    }
  | {
      type: 'choice';
      narrative: string;
      sl: string;
      options: string[];
      answer: number;
      hint: string;
    };

export interface StoryChapter {
  id: number;
  tier: CEFRTier;
  chNum: string;
  title: string;
  slTitle: string;
  summary: string;
  scenes: StoryScene[];
}

export interface ConversationReplyOption {
  id: string;
  sl: string;
  en: string;
  tone: 'Polite' | 'Natural' | 'Casual' | 'Question' | 'Formal' | 'Grammar check';
  isNatural: boolean;
  feedback: string;
  /** Optional node ID to branch to; if omitted, uses node's defaultNext or ends */
  nextNodeId?: string;
  /** NPC reaction specifically tailored to what the learner just said */
  npcReactionSl?: string;
  npcReactionEn?: string;
}

export interface ConversationCustomMatcher {
  keywords: string[];
  minMatches?: number;
  sampleSl: string;
  feedback: string;
  nextNodeId?: string;
  npcReactionSl?: string;
  npcReactionEn?: string;
}

export interface ConversationNode {
  id: string;
  speaker: string;
  npcSl: string;
  npcEn: string;
  contextTip?: string;
  replies: ConversationReplyOption[];
  customMatchers?: ConversationCustomMatcher[];
  /** Fallback suggested phrasing if user wants to type their own reply */
  suggestedPatterns?: string[];
}

export interface ConversationScenario {
  id: string;
  e: string;
  t: string;
  slTitle: string;
  lvl: string;
  tier: CEFRTier;
  setting: string;
  partnerRole: string;
  intro: string;
  goals: string[];
  startNodeId: string;
  nodes: Record<string, ConversationNode>;
  takeaways: { sl: string; en: string; note: string }[];
}

export interface VideoSpeaker {
  name: string;
  role: string;
  avatar: string;
  pitch: number;
}

export interface VideoLine {
  speakerIdx: 0 | 1;
  sl: string;
  en: string;
  /** Optional conversational beat/pause after this turn in ms */
  pauseAfterMs?: number;
  /** Optional quick rhythm or usage note */
  note?: string;
}

export interface VideoQuestion {
  q: string;
  opts: string[];
  a: number;
  why: string;
}

export interface VideoDialogue {
  id: string;
  tier: CEFRTier;
  lvl: string;
  t: string;
  enTitle: string;
  setting: string;
  summary: string;
  poster: 'cafe' | 'greetings' | 'station' | 'weekend' | 'meeting' | 'city' | 'pharmacy' | 'apartment' | 'dinner' | 'podcast' | 'postoffice' | 'nature';
  speakers: [VideoSpeaker, VideoSpeaker];
  lines: VideoLine[];
  questions: VideoQuestion[];
}

export interface SavedWordEntry {
  sl: string;
  en: string;
  base?: string;
  pos?: string;
  addedAt: number;
}

export interface DailyGoalItem {
  id: string;
  label: string;
  key: 'storyScenes' | 'moduleQs' | 'audioPlays';
  target: number;
  icon: string;
}

export interface UserState {
  done: Record<number, number>;
  storyDone: Record<number, boolean>;
  cards: Record<string, { b: number; due: number }>;
  mis: Record<string, number>;
  gmis: Record<string, number>;
  gramMastered: Record<string, boolean>;
  days: Record<string, number>;
  goal: number;
  activeId: number;
  sound: boolean;
  vol: number;
  audioDone: number;
  unlockedCosmetics: string[];
  equippedCosmetic: string;
  gems: number;
  gemRemainder: number;
  introDismissed: boolean;
  lightTheme: boolean;
  largeText: boolean;
  wotdSeenDate?: string;
  wotdXp?: string;
  moderatorMode?: boolean;
  moderatorStageOverride?: number | null;
  lastCelebratedStage?: number;
  dailyStats?: {
    date: string;
    storyScenes: number;
    moduleQs: number;
    audioPlays: number;
    xpEarned: number;
    claimed: boolean;
  };
  dailyGoals?: {
    date: string;
    rewardId: string;
    items: DailyGoalItem[];
  };
  readingsDone?: Record<string, number>;
  savedWords?: Record<string, SavedWordEntry>;
  streakFreezes?: number;
  frozenDays?: Record<string, boolean>;
  slowSpeech?: boolean;
  strictDiacritics?: boolean;
  comebackXpDate?: string;
  placementDone?: CEFRTier;
  matchBestScore?: number;
  matchBestWaveMs?: number;
  mascotChestsClaimed?: number;
}
