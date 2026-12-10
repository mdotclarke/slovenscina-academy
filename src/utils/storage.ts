import type { UserState } from '../types';

export const STORAGE_KEY = 'slovene-academy-a1-c2-v2';
export const SRS_INTERVALS = [0, 1, 2, 4, 8, 16];

export const dateStr = (d: Date): string =>
  new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

export const todayStr = (): string => dateStr(new Date());

export function loadInitialState(): UserState {
  let raw: Partial<UserState> | null = null;
  try {
    raw =
      JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') ||
      JSON.parse(localStorage.getItem('slovene-academy-a1-c2-v1') || 'null');
  } catch {
    raw = null;
  }
  const base: UserState = {
    done: {},
    storyDone: {},
    cards: {},
    mis: {},
    gmis: {},
    gramMastered: {},
    days: {},
    goal: 50,
    activeId: 1,
    sound: true,
    vol: 0.5,
    audioDone: 0,
    unlockedCosmetics: ['none'],
    equippedCosmetic: 'none',
    gems: 0,
    gemRemainder: 0,
    introDismissed: false,
    lightTheme: false,
    largeText: false,
    readingsDone: {},
    savedWords: {},
    streakFreezes: 0,
    frozenDays: {},
    slowSpeech: false,
    strictDiacritics: false,
    ...(raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}),
  };

  if (!base.done || typeof base.done !== 'object' || Array.isArray(base.done)) base.done = {};
  if (!base.storyDone || typeof base.storyDone !== 'object' || Array.isArray(base.storyDone)) base.storyDone = {};
  if (!base.cards || typeof base.cards !== 'object' || Array.isArray(base.cards)) base.cards = {};
  if (!base.mis || typeof base.mis !== 'object' || Array.isArray(base.mis)) base.mis = {};
  if (!base.gmis || typeof base.gmis !== 'object' || Array.isArray(base.gmis)) base.gmis = {};
  if (!base.gramMastered || typeof base.gramMastered !== 'object' || Array.isArray(base.gramMastered)) base.gramMastered = {};
  if (!base.days || typeof base.days !== 'object' || Array.isArray(base.days)) base.days = {};
  if (!base.readingsDone || typeof base.readingsDone !== 'object' || Array.isArray(base.readingsDone)) base.readingsDone = {};
  if (!base.savedWords || typeof base.savedWords !== 'object' || Array.isArray(base.savedWords)) base.savedWords = {};
  if (!base.frozenDays || typeof base.frozenDays !== 'object' || Array.isArray(base.frozenDays)) base.frozenDays = {};
  if (!Array.isArray(base.unlockedCosmetics) || !base.unlockedCosmetics.length) base.unlockedCosmetics = ['none'];
  if (!base.equippedCosmetic) base.equippedCosmetic = 'none';
  if (!Number.isFinite(base.activeId)) base.activeId = 1;
  if (!Number.isFinite(base.goal) || base.goal < 1) base.goal = 50;
  if (!Number.isFinite(base.gems)) base.gems = 0;
  if (!Number.isFinite(base.gemRemainder)) base.gemRemainder = 0;
  if (!Number.isFinite(base.streakFreezes) || (base.streakFreezes ?? 0) < 0) base.streakFreezes = 0;
  if (!Number.isFinite(base.mascotChestsClaimed) || (base.mascotChestsClaimed ?? 0) < 0) base.mascotChestsClaimed = 0;
  if (base.matchBestScore !== undefined && (!Number.isFinite(base.matchBestScore) || base.matchBestScore < 0)) {
    delete base.matchBestScore;
  }
  if (base.matchBestWaveMs !== undefined && (!Number.isFinite(base.matchBestWaveMs) || base.matchBestWaveMs <= 0)) {
    delete base.matchBestWaveMs;
  }

  return base;
}

export function saveState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export const totalXp = (state: UserState): number =>
  Object.values(state.days).reduce((a, b) => a + b, 0);

export const isStreakDayProtected = (state: UserState, ds: string): boolean =>
  (state.days[ds] || 0) > 0 || !!state.frozenDays?.[ds];

export const calcStreak = (state: UserState): number => {
  let n = 0;
  const d = new Date();
  if (!isStreakDayProtected(state, dateStr(d))) d.setDate(d.getDate() - 1);
  while (isStreakDayProtected(state, dateStr(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
};

export function applyStreakFreezeIfNeeded(state: UserState): { nextState: UserState; freezeUsedForDate: string | null } {
  const freezes = state.streakFreezes || 0;
  if (freezes <= 0) return { nextState: state, freezeUsedForDate: null };

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yStr = dateStr(yesterdayDate);

  const twoDaysAgoDate = new Date();
  twoDaysAgoDate.setDate(twoDaysAgoDate.getDate() - 2);
  const twoStr = dateStr(twoDaysAgoDate);

  const missedYesterday = (state.days[yStr] || 0) <= 0 && !state.frozenDays?.[yStr];
  const activeBeforeYesterday = isStreakDayProtected(state, twoStr);

  if (missedYesterday && activeBeforeYesterday) {
    return {
      freezeUsedForDate: yStr,
      nextState: {
        ...state,
        streakFreezes: freezes - 1,
        frozenDays: { ...(state.frozenDays || {}), [yStr]: true },
      },
    };
  }
  return { nextState: state, freezeUsedForDate: null };
}

export function checkAndApplyComebackBonus(state: UserState): {
  nextState: UserState;
  bonusAwarded: boolean;
  missedDays: number;
} {
  const today = todayStr();
  if (state.comebackXpDate === today) {
    return { nextState: state, bonusAwarded: false, missedDays: 0 };
  }
  const activeDates = Object.entries(state.days || {})
    .filter(([ds, xp]) => ds < today && xp > 0)
    .map(([ds]) => ds)
    .sort();
  if (activeDates.length === 0) {
    return { nextState: state, bonusAwarded: false, missedDays: 0 };
  }
  const lastActive = activeDates[activeDates.length - 1];
  const lastMs = new Date(`${lastActive}T00:00:00Z`).getTime();
  const todayMs = new Date(`${today}T00:00:00Z`).getTime();
  const diffDays = Math.round((todayMs - lastMs) / 86400000);
  if (diffDays >= 2) {
    return {
      bonusAwarded: true,
      missedDays: diffDays,
      nextState: {
        ...state,
        comebackXpDate: today,
        days: { ...state.days, [today]: (state.days[today] || 0) + 15 },
      },
    };
  }
  return { nextState: state, bonusAwarded: false, missedDays: 0 };
}

export const shuffle = <T,>(arr: T[]): T[] => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const normText = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[.,!?…—–\-:;'"()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const stripDiacritics = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const fuzzyMatch = (a: string, b: string, strictDiacritics = false): boolean => {
  const x = normText(a);
  const y = normText(b);
  if (x === y) return true;
  if (strictDiacritics) return false;
  return stripDiacritics(x) === stripDiacritics(y);
};

export function hasSloveneTtsVoice(): boolean {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    const voices = window.speechSynthesis.getVoices?.() || [];
    if (voices.length === 0) return true; // Voices may still be async-loading
    return voices.some((v) => v.lang.toLowerCase().startsWith('sl'));
  } catch {
    return false;
  }
}

export function stopSpeech(): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // speech synthesis unsupported
  }
}

export function speakSlovene(text: string, rate = 0.88): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/…/g, ''));
      u.lang = 'sl-SI';
      u.rate = rate;
      window.speechSynthesis.speak(u);
    }
  } catch {
    // speech synthesis unsupported
  }
}

export function speakSloveneTurn(
  text: string,
  options: { rate?: number; pitch?: number; onEnd?: () => void } = {}
): () => void {
  const { rate = 0.9, pitch = 1.0, onEnd } = options;
  let finished = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  let cancelled = false;

  const done = () => {
    if (finished || cancelled) return;
    finished = true;
    if (fallbackTimer) clearTimeout(fallbackTimer);
    onEnd?.();
  };

  const cleanText = text.replace(/…/g, '').trim();
  // Estimate spoken duration in ms as a safety fallback if browser TTS stalls or is unavailable
  const words = Math.max(1, cleanText.split(/\s+/).length);
  const estMs = Math.max(1500, Math.round((words * 470) / Math.max(0.6, rate)) + 450);

  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = 'sl-SI';
      u.rate = rate;
      u.pitch = pitch;

      const voices = window.speechSynthesis.getVoices?.() || [];
      const slVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('sl'));
      if (slVoices.length > 0) {
        u.voice = slVoices[0];
      }

      u.onend = () => done();
      u.onerror = () => done();

      fallbackTimer = setTimeout(() => done(), estMs + 2500);
      window.speechSynthesis.speak(u);

      // Chrome/iframe safety: if speaking never starts within 700ms, let fallback timer handle rhythm
      return () => {
        cancelled = true;
        if (fallbackTimer) clearTimeout(fallbackTimer);
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      };
    }
  } catch {
    // fallback below
  }

  fallbackTimer = setTimeout(() => done(), estMs);
  return () => {
    cancelled = true;
    if (fallbackTimer) clearTimeout(fallbackTimer);
  };
}

export function supportsSpeechRecognition(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return !!(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startSlovenePronunciationCheck(
  targetPhrase: string,
  callbacks: {
    onResult: (heard: string, matched: boolean) => void;
    onError: (msg: string) => void;
  }
): () => void {
  const w = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: ((e: { error?: string }) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
    webkitSpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: ((e: { error?: string }) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
  };

  const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Rec) {
    callbacks.onError('Speech recognition is not supported in this browser.');
    return () => {};
  }

  let settled = false;
  try {
    const rec = new Rec();
    rec.lang = 'sl-SI';
    rec.interimResults = false;
    rec.maxAlternatives = 3;

    rec.onresult = (e) => {
      settled = true;
      const firstRow = e.results?.[0];
      let bestTranscript = '';
      let matched = false;
      const targetNorm = stripDiacritics(normText(targetPhrase));
      const targetWords = targetNorm.split(' ').filter(Boolean);

      if (firstRow) {
        for (let i = 0; i < firstRow.length; i++) {
          const cand = firstRow[i]?.transcript || '';
          if (i === 0) bestTranscript = cand;
          const candNorm = stripDiacritics(normText(cand));
          if (fuzzyMatch(cand, targetPhrase)) {
            bestTranscript = cand;
            matched = true;
            break;
          }
          const candWords = candNorm.split(' ');
          const hits = targetWords.filter((tw) => candWords.includes(tw)).length;
          if (targetWords.length > 0 && hits / targetWords.length >= 0.65) {
            bestTranscript = cand;
            matched = true;
            break;
          }
        }
      }
      callbacks.onResult(bestTranscript || '...', matched);
    };

    rec.onerror = (e) => {
      if (settled) return;
      settled = true;
      callbacks.onError(e?.error === 'not-allowed' ? 'Microphone access was denied.' : 'Could not capture clear audio — try again.');
    };

    rec.onend = () => {
      if (!settled) {
        settled = true;
        callbacks.onError('No speech detected — tap Speak and try again.');
      }
    };

    rec.start();
    return () => {
      settled = true;
      try {
        rec.stop();
      } catch {
        // ignore
      }
    };
  } catch {
    callbacks.onError('Could not start microphone check.');
    return () => {};
  }
}

export function playTone(type: 'correct' | 'gentle' | 'chime', enabled: boolean): void {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (type === 'correct') {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'gentle') {
      osc.frequency.setValueAtTime(220, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else {
      osc.frequency.setValueAtTime(523, now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch {
    // audio context unsupported
  }
}
