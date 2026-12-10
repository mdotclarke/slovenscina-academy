import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, BookmarkCheck, Flame, Play, RotateCcw, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import { MODULES } from '../data/curriculum';
import { getGuardian } from '../data/mascot';
import { ALL_DICTIONARY_ENTRIES, getExposedDictionaryEntries, type WordEntry } from '../data/wordDictionary';
import type { UserState } from '../types';
import { getWeakWords } from '../utils/mascotCoach';
import { shuffle } from '../utils/storage';
import { DragonCompanion } from './DragonCompanion';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type DeckSource = 'active' | 'weak' | 'exposed' | 'tier_a' | 'tier_b' | 'tier_c';

interface MatchPairItem {
  id: string;
  sl: string;
  en: string;
  pron?: string;
  vocabKey?: string;
  pos?: string;
}

interface BoardCard {
  uid: string;
  pairId: string;
  side: 'sl' | 'en';
  label: string;
  vocabKey?: string;
}

interface PairMatchGameProps {
  state: UserState;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle' | 'chime') => void;
  onAwardXp: (amount: number) => void;
  onRecordGoal: (key: 'storyScenes' | 'moduleQs' | 'audioPlays', amount?: number) => void;
  onBookmarkWord: (word: string, entry: WordEntry) => void;
  onHealWeakWord: (vocabKey: string, ok: boolean) => void;
  onRecordMatchBest: (score: number, fastestWaveMs: number | null) => void;
}

const ROUND_DURATION_MS = 60_000;

function multiplierForStreak(streak: number): number {
  if (streak >= 6) return 4;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

function buildPairPool(source: DeckSource, state: UserState): MatchPairItem[] {
  const seenSl = new Set<string>();
  const seenEn = new Set<string>();
  const pool: MatchPairItem[] = [];

  const pushUnique = (item: MatchPairItem) => {
    const slKey = item.sl.trim().toLowerCase();
    const enKey = item.en.trim().toLowerCase();
    if (!slKey || !enKey || slKey.length > 36 || enKey.length > 42) return;
    if (seenSl.has(slKey) || seenEn.has(enKey)) return;
    seenSl.add(slKey);
    seenEn.add(enKey);
    pool.push(item);
  };

  if (source === 'weak') {
    const weak = getWeakWords(state);
    for (const w of weak) {
      pushUnique({
        id: `wk-${w.key}`,
        sl: w.item.sl,
        en: w.item.en,
        pron: w.item.p,
        vocabKey: w.key,
      });
    }
    for (const [key, saved] of Object.entries(state.savedWords || {})) {
      pushUnique({
        id: `wb-${key}`,
        sl: saved.sl,
        en: saved.en,
        pos: saved.pos,
      });
    }
  } else if (source === 'exposed') {
    const exposed = getExposedDictionaryEntries(state);
    for (const e of exposed) {
      pushUnique({
        id: `ex-${e.entry.key}`,
        sl: e.entry.sl,
        en: e.entry.en,
        pos: e.entry.pos,
        vocabKey: e.entry.vocabKeys[0],
      });
    }
  } else if (source === 'tier_a' || source === 'tier_b' || source === 'tier_c') {
    const allowedTiers =
      source === 'tier_a' ? ['A1', 'A2'] : source === 'tier_b' ? ['B1', 'B2'] : ['C1', 'C2'];
    for (const mod of MODULES) {
      if (!allowedTiers.includes(mod.tier)) continue;
      mod.w.forEach((w, idx) => {
        pushUnique({
          id: `m-${mod.id}-${idx}`,
          sl: w.sl,
          en: w.en,
          pron: w.p,
          vocabKey: `${mod.id}:${idx}`,
        });
      });
    }
  }

  // Default or pad from active module + nearby modules so board is always rich & playable
  const activeIdx = Math.max(
    0,
    MODULES.findIndex((m) => m.id === state.activeId)
  );
  const neighborOrder: number[] = [activeIdx];
  for (let offset = 1; offset < MODULES.length; offset++) {
    if (activeIdx + offset < MODULES.length) neighborOrder.push(activeIdx + offset);
    if (activeIdx - offset >= 0) neighborOrder.push(activeIdx - offset);
  }
  for (const mIdx of neighborOrder) {
    if (source !== 'active' && pool.length >= 28) break;
    if (source === 'active' && pool.length >= 36) break;
    const mod = MODULES[mIdx];
    mod.w.forEach((w, idx) => {
      pushUnique({
        id: `act-${mod.id}-${idx}`,
        sl: w.sl,
        en: w.en,
        pron: w.p,
        vocabKey: `${mod.id}:${idx}`,
      });
    });
  }

  if (pool.length < 16) {
    for (const entry of ALL_DICTIONARY_ENTRIES) {
      if (pool.length >= 24) break;
      pushUnique({
        id: `dict-${entry.key}`,
        sl: entry.sl,
        en: entry.en,
        pos: entry.pos,
      });
    }
  }

  return pool;
}

function dealWaveCards(
  pool: MatchPairItem[],
  pairCount: number,
  recentIds: Set<string>
): { wavePairs: MatchPairItem[]; cards: BoardCard[]; nextRecent: Set<string> } {
  const fresh = pool.filter((p) => !recentIds.has(p.id));
  const sourceList = fresh.length >= pairCount ? shuffle(fresh) : shuffle(pool);
  const chosen = sourceList.slice(0, pairCount);
  const nextRecent = new Set(fresh.length >= pairCount ? recentIds : []);
  chosen.forEach((c) => nextRecent.add(c.id));

  const cards: BoardCard[] = shuffle(
    chosen.flatMap((pair) => [
      { uid: `${pair.id}::sl`, pairId: pair.id, side: 'sl' as const, label: pair.sl, vocabKey: pair.vocabKey },
      { uid: `${pair.id}::en`, pairId: pair.id, side: 'en' as const, label: pair.en, vocabKey: pair.vocabKey },
    ])
  );

  return { wavePairs: chosen, cards, nextRecent };
}

export const PairMatchGame: React.FC<PairMatchGameProps> = ({
  state,
  onPlayAudio,
  onPlayTone,
  onAwardXp,
  onRecordGoal,
  onBookmarkWord,
  onHealWeakWord,
  onRecordMatchBest,
}) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [deckSource, setDeckSource] = useState<DeckSource>('active');
  const [pairCount, setPairCount] = useState<6 | 8>(6);
  const [speakOnTap, setSpeakOnTap] = useState<boolean>(true);

  const [cards, setCards] = useState<BoardCard[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<Record<string, boolean>>({});
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [mismatchUids, setMismatchUids] = useState<[string, string] | null>(null);

  const [timeLeftMs, setTimeLeftMs] = useState<number>(ROUND_DURATION_MS);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestCombo, setBestCombo] = useState<number>(1);
  const [pairsMatched, setPairsMatched] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [wavesCleared, setWavesCleared] = useState<number>(0);
  const [fastestWaveMs, setFastestWaveMs] = useState<number | null>(null);
  const [xpAwarded, setXpAwarded] = useState<number>(0);
  const [playedPairs, setPlayedPairs] = useState<MatchPairItem[]>([]);
  const [isNewBestScore, setIsNewBestScore] = useState<boolean>(false);

  const endTimeRef = useRef<number>(0);
  const waveStartRef = useRef<number>(0);
  const recentIdsRef = useRef<Set<string>>(new Set());
  const waveTransitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mismatchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishedRef = useRef<boolean>(false);

  const statsRef = useRef({
    score: 0,
    wavesCleared: 0,
    pairsMatched: 0,
    fastestWaveMs: null as number | null,
  });
  statsRef.current = { score, wavesCleared, pairsMatched, fastestWaveMs };

  const activeModule = useMemo(
    () => MODULES.find((m) => m.id === state.activeId) || MODULES[0],
    [state.activeId]
  );
  const weakCount = useMemo(() => getWeakWords(state).length, [state]);
  const exposedCount = useMemo(() => getExposedDictionaryEntries(state).length, [state]);
  const pairPool = useMemo(() => buildPairPool(deckSource, state), [deckSource, state]);

  const clearTimers = useCallback(() => {
    if (waveTransitionTimerRef.current) {
      clearTimeout(waveTransitionTimerRef.current);
      waveTransitionTimerRef.current = null;
    }
    if (mismatchTimerRef.current) {
      clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const finishRound = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    const { score: finalScore, wavesCleared: finalWaves, pairsMatched: finalPairs, fastestWaveMs: finalFastest } =
      statsRef.current;

    const earned =
      finalPairs === 0
        ? 0
        : Math.min(45, 5 + finalWaves * 6 + Math.floor(finalScore / 500) * 5);

    setXpAwarded(earned);
    setIsNewBestScore(finalScore > 0 && finalScore > (state.matchBestScore || 0));
    setPhase('ROUND_SUMMARY');
    onPlayTone(finalPairs >= 4 ? 'chime' : 'gentle');

    if (earned > 0) onAwardXp(earned);
    if (finalPairs >= 4) onRecordGoal('moduleQs', 1);
    onRecordMatchBest(finalScore, finalFastest);
  }, [clearTimers, onAwardXp, onPlayTone, onRecordGoal, onRecordMatchBest, state.matchBestScore]);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const id = setInterval(() => {
      const remaining = Math.max(0, endTimeRef.current - Date.now());
      setTimeLeftMs(remaining);
      if (remaining <= 0) {
        finishRound();
      }
    }, 100);
    return () => clearInterval(id);
  }, [phase, finishRound]);

  const startRound = useCallback(() => {
    clearTimers();
    finishedRef.current = false;
    const freshPool = buildPairPool(deckSource, state);
    recentIdsRef.current = new Set();
    const dealt = dealWaveCards(freshPool, pairCount, recentIdsRef.current);
    recentIdsRef.current = dealt.nextRecent;

    const now = Date.now();
    endTimeRef.current = now + ROUND_DURATION_MS;
    waveStartRef.current = now;

    setCards(dealt.cards);
    setMatchedPairIds({});
    setSelectedUid(null);
    setMismatchUids(null);
    setTimeLeftMs(ROUND_DURATION_MS);
    setScore(0);
    setStreak(0);
    setBestCombo(1);
    setPairsMatched(0);
    setMistakes(0);
    setWavesCleared(0);
    setFastestWaveMs(null);
    setXpAwarded(0);
    setIsNewBestScore(false);
    setPlayedPairs(dealt.wavePairs);
    setPhase('PLAYING');
  }, [clearTimers, deckSource, pairCount, state]);

  const dealNextWave = useCallback(() => {
    const dealt = dealWaveCards(pairPool, pairCount, recentIdsRef.current);
    recentIdsRef.current = dealt.nextRecent;
    waveStartRef.current = Date.now();
    setCards(dealt.cards);
    setMatchedPairIds({});
    setSelectedUid(null);
    setMismatchUids(null);
    setPlayedPairs((prev) => {
      const seen = new Set(prev.map((p) => p.id));
      const extras = dealt.wavePairs.filter((p) => !seen.has(p.id));
      return [...prev, ...extras];
    });
  }, [pairCount, pairPool]);

  const handleCardTap = (card: BoardCard) => {
    if (phase !== 'PLAYING' || matchedPairIds[card.pairId] || mismatchUids) return;

    if (card.side === 'sl' && speakOnTap) {
      onPlayAudio(card.label);
    }

    if (!selectedUid) {
      setSelectedUid(card.uid);
      return;
    }

    if (selectedUid === card.uid) {
      setSelectedUid(null);
      return;
    }

    const firstCard = cards.find((c) => c.uid === selectedUid);
    if (!firstCard) {
      setSelectedUid(card.uid);
      return;
    }

    // Same-side tap smoothly switches selection instead of counting as a mismatch
    if (firstCard.side === card.side) {
      setSelectedUid(card.uid);
      return;
    }

    setSelectedUid(null);

    if (firstCard.pairId === card.pairId) {
      const nextStreak = streak + 1;
      const mult = multiplierForStreak(nextStreak);
      const pts = 100 * mult;
      const nextMatched = { ...matchedPairIds, [card.pairId]: true };
      const matchedInWave = Object.keys(nextMatched).length;

      setMatchedPairIds(nextMatched);
      setStreak(nextStreak);
      setBestCombo((b) => Math.max(b, mult));
      setPairsMatched((p) => p + 1);
      setScore((s) => s + pts);
      onPlayTone('correct');

      if (card.vocabKey) {
        onHealWeakWord(card.vocabKey, true);
      }

      if (matchedInWave >= pairCount) {
        const waveMs = Math.max(500, Date.now() - waveStartRef.current);
        setWavesCleared((w) => {
          const nextW = w + 1;
          setScore((s) => s + 150 * nextW);
          return nextW;
        });
        setFastestWaveMs((prev) => (prev === null ? waveMs : Math.min(prev, waveMs)));
        onPlayTone('chime');
        waveTransitionTimerRef.current = setTimeout(() => {
          if (!finishedRef.current) dealNextWave();
        }, 260);
      }
    } else {
      setMistakes((m) => m + 1);
      setStreak(0);
      setMismatchUids([firstCard.uid, card.uid]);
      onPlayTone('gentle');
      mismatchTimerRef.current = setTimeout(() => {
        setMismatchUids(null);
      }, 240);
    }
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedUid(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase]);

  const currentMultiplier = multiplierForStreak(streak);
  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timePct = Math.max(0, Math.min(100, (timeLeftMs / ROUND_DURATION_MS) * 100));
  const timerUrgency =
    timeLeftMs <= 7000
      ? { bar: 'bg-[var(--bad)]', text: 'text-[var(--bad)]', label: 'Final Seconds!' }
      : timeLeftMs <= 15000
      ? { bar: 'bg-[var(--gold)]', text: 'text-[var(--gold)]', label: 'Hurry!' }
      : { bar: 'bg-[var(--ok)]', text: 'text-[var(--ok)]', label: 'Clock Running' };

  const deckOptions: { id: DeckSource; label: string; sub: string }[] = [
    {
      id: 'active',
      label: `Current Module (${activeModule.tier})`,
      sub: `${activeModule.t} + neighbors`,
    },
    {
      id: 'weak',
      label: weakCount > 0 ? `Weak Words Rescue (${weakCount})` : 'Saved & Rescue Mix',
      sub: weakCount > 0 ? 'Targets missed words first' : 'Wordbook + active tier',
    },
    {
      id: 'exposed',
      label: exposedCount >= 6 ? `Your Studied Words (${exposedCount})` : 'Starter Vocabulary',
      sub: exposedCount >= 6 ? 'From lessons & stories' : 'Builds up as you explore',
    },
    { id: 'tier_a', label: 'A1–A2 Foundation', sub: 'Everyday essentials' },
    { id: 'tier_b', label: 'B1–B2 Fluency', sub: 'Abstract & work Slovene' },
    { id: 'tier_c', label: 'C1–C2 Mastery', sub: 'Nuance, idioms & literature' },
  ];

  const accuracyPct =
    pairsMatched + mistakes > 0 ? Math.round((pairsMatched / (pairsMatched + mistakes)) * 100) : 100;

  return (
    <div className="space-y-4">
      {phase === 'TITLE_MENU' && (
        <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-6 shadow-[var(--shadow)] space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                60-Second Combo Arcade
              </div>
              <h2 className="sl mt-0.5 text-2xl font-bold text-[var(--ink)]">Pari na Čas · Pair Match</h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--mut)]">
                Tap matching Slovene and English cards before the 60-second timer expires. Consecutive matches build a{' '}
                <strong className="text-[var(--gold)]">2× → 4× combo multiplier</strong>; clearing a board seamlessly
                deals the next wave for bonus points.
              </p>
            </div>

            {(state.matchBestScore || state.matchBestWaveMs) && (
              <div className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2.5 text-xs">
                {state.matchBestScore ? (
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--mut)]">Best Score</div>
                    <div className="font-bold text-[var(--gold)] tabular-nums">{state.matchBestScore}</div>
                  </div>
                ) : null}
                {state.matchBestWaveMs ? (
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--mut)]">Fastest Clear</div>
                    <div className="font-bold text-[var(--ok)] tabular-nums">
                      {(state.matchBestWaveMs / 1000).toFixed(1)}s
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Deck Selector */}
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--mut)]">
              1. Choose Vocabulary Pool
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {deckOptions.map((opt) => {
                const active = deckSource === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDeckSource(opt.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]/60'
                    }`}
                  >
                    <div className={`text-xs font-bold ${active ? 'text-[var(--gold)]' : 'text-[var(--ink)]'}`}>
                      {opt.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--mut)]">{opt.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Board Size & Tap Audio Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[var(--mut)]">Board size:</span>
              {([6, 8] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setPairCount(cnt)}
                  className={`min-h-[36px] rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                    pairCount === cnt
                      ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
                  }`}
                >
                  {cnt} Pairs ({cnt * 2} cards)
                </button>
              ))}

              <button
                type="button"
                onClick={() => setSpeakOnTap((v) => !v)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  speakOnTap
                    ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                    : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--mut)] hover:text-[var(--ink)]'
                }`}
              >
                {speakOnTap ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {speakOnTap ? 'Audio on Tap: ON' : 'Audio on Tap: OFF'}
              </button>
            </div>

            <button
              type="button"
              onClick={startRound}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-6 text-sm font-bold text-[var(--on)] transition-opacity hover:opacity-95 whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" />
              Start 60s Game
            </button>
          </div>
        </section>
      )}

      {phase === 'PLAYING' && (
        <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-4">
          {/* Compact Single-Row HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div>
                <div className={`text-[10px] font-bold uppercase tracking-wider ${timerUrgency.text}`}>
                  {timerUrgency.label}
                </div>
                <div className={`text-xl font-extrabold tabular-nums ${timerUrgency.text}`}>{secondsLeft}s</div>
              </div>

              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Score</div>
                <div className="text-xl font-extrabold text-[var(--ink)] tabular-nums">{score}</div>
              </div>

              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Combo</div>
                <div
                  className={`inline-flex items-center gap-1 text-xl font-extrabold tabular-nums ${
                    currentMultiplier >= 4
                      ? 'text-[var(--gold)]'
                      : currentMultiplier >= 2
                      ? 'text-[var(--acc)]'
                      : 'text-[var(--ink)]'
                  }`}
                >
                  {currentMultiplier >= 2 && <Flame className="h-4 w-4" />}
                  {currentMultiplier}×
                </div>
              </div>

              <div className="hidden sm:block">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Waves / Pairs</div>
                <div className="text-sm font-bold text-[var(--ink)] tabular-nums">
                  Wave {wavesCleared + 1} · {pairsMatched} matched
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSpeakOnTap((v) => !v)}
                aria-label="Toggle Slovene audio on card tap"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
              >
                {speakOnTap ? <Volume2 className="h-3.5 w-3.5 text-[var(--gold)]" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{speakOnTap ? 'Audio' : 'Muted'}</span>
              </button>
              <button
                type="button"
                onClick={startRound}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </button>
              <button
                type="button"
                onClick={finishRound}
                className="min-h-[36px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)] whitespace-nowrap"
              >
                Finish
              </button>
            </div>
          </div>

          {/* Smooth Countdown Progress Track */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elev)]" aria-hidden="true">
            <div
              className={`h-full transition-[width] duration-100 ease-linear ${timerUrgency.bar}`}
              style={{ width: `${timePct}%` }}
            />
          </div>

          {/* Match Card Grid */}
          <div
            className={`grid grid-cols-2 gap-2.5 ${
              pairCount === 8 ? 'sm:grid-cols-4' : 'sm:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {cards.map((card) => {
              const isMatched = !!matchedPairIds[card.pairId];
              const isSelected = selectedUid === card.uid;
              const isMismatch =
                mismatchUids !== null && (mismatchUids[0] === card.uid || mismatchUids[1] === card.uid);

              return (
                <button
                  key={card.uid}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleCardTap(card)}
                  lang={card.side === 'sl' ? 'sl' : 'en'}
                  className={`flex min-h-[72px] sm:min-h-[82px] flex-col items-center justify-center rounded-xl border px-2.5 py-2 text-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${
                    isMatched
                      ? 'border-[var(--ok)]/40 bg-[var(--ok-bg)] text-[var(--ok)] opacity-45 cursor-default'
                      : isMismatch
                      ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)] scale-[0.98]'
                      : isSelected
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--ink)] ring-1 ring-[var(--gold)] -translate-y-0.5'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)] active:scale-[0.98]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isMatched
                        ? 'text-[var(--ok)]'
                        : isMismatch
                        ? 'text-[var(--bad)]'
                        : card.side === 'sl'
                        ? 'text-[var(--gold)]'
                        : 'text-[var(--mut)]'
                    }`}
                  >
                    {isMatched ? '✓ Matched' : card.side === 'sl' ? 'Slovene' : 'English'}
                  </span>
                  <span
                    className={`mt-1 leading-snug ${
                      card.side === 'sl' ? 'sl text-sm sm:text-base font-bold' : 'text-xs sm:text-sm font-medium'
                    }`}
                  >
                    {card.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {phase === 'ROUND_SUMMARY' && (() => {
        const guardian = getGuardian(state);
        const cheerMood = bestCombo >= 3 || pairsMatched >= 10 ? 'celebrate' : pairsMatched > 0 ? 'happy' : 'encourage';
        return (
        <section className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-6 shadow-[var(--shadow)] space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <DragonCompanion
                stageObj={guardian}
                equippedCosmetic={state.equippedCosmetic}
                size={76}
                mood={cheerMood}
                trackGaze
                showShadow
                aura
                onClick={() => onPlayAudio(guardian.slBattleCry || 'Bravo!')}
                title="Tap Triglavček!"
              />
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                  <Trophy className="h-4 w-4" />
                  <span>{isNewBestScore ? 'New Personal Best!' : 'Round Complete'}</span>
                </div>
                <h2 className="sl mt-1 text-2xl font-bold text-[var(--ink)]">
                  {score > 0 ? `${score} Points` : 'Time Up!'}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--mut)]">
                  {xpAwarded > 0
                    ? `${guardian.sl} cheers: “Bravo!” Earned +${xpAwarded} XP toward Dragon Essence & Chest rewards.`
                    : `${guardian.sl} says: “Vaja dela mojstra!” Try another 60s burst to charge XP.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={startRound}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-bold text-[var(--on)] hover:opacity-95 whitespace-nowrap"
              >
                <Zap className="h-3.5 w-3.5" />
                Play Again
              </button>
              <button
                type="button"
                onClick={() => setPhase('TITLE_MENU')}
                className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)] whitespace-nowrap"
              >
                Change Deck
              </button>
            </div>
          </div>

          {/* 4-Metric Summary Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Pairs Matched</div>
              <div className="mt-0.5 text-lg font-extrabold text-[var(--ink)] tabular-nums">
                {pairsMatched} <span className="text-xs font-normal text-[var(--mut)]">({wavesCleared} waves)</span>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Peak Combo</div>
              <div className="mt-0.5 text-lg font-extrabold text-[var(--gold)] tabular-nums">{bestCombo}×</div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Accuracy</div>
              <div className="mt-0.5 text-lg font-extrabold text-[var(--ok)] tabular-nums">{accuracyPct}%</div>
            </div>
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--mut)]">Fastest Clear</div>
              <div className="mt-0.5 text-lg font-extrabold text-[var(--ink)] tabular-nums">
                {fastestWaveMs ? `${(fastestWaveMs / 1000).toFixed(1)}s` : '—'}
              </div>
            </div>
          </div>

          {/* Quick Review & Wordbook Save List */}
          {playedPairs.length > 0 && (
            <div className="border-t border-[var(--line)] pt-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--mut)]">
                Words From This Run · Tap to hear or save
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {playedPairs.map((pair) => {
                  const cleanKey = pair.sl.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
                  const saved = !!state.savedWords?.[cleanKey];
                  return (
                    <div
                      key={pair.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => onPlayAudio(pair.sl)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left"
                      >
                        <Volume2 className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]" />
                        <div className="min-w-0">
                          <div className="sl truncate font-bold text-[var(--ink)]">{pair.sl}</div>
                          <div className="truncate text-[11px] text-[var(--mut)]">{pair.en}</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onBookmarkWord(pair.sl, {
                            en: pair.en,
                            pos: pair.pos || 'vocabulary',
                          })
                        }
                        title={saved ? 'Remove from Wordbook' : 'Save to Wordbook'}
                        className={`inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold transition-colors ${
                          saved
                            ? 'border-[var(--ok)]/40 bg-[var(--ok-bg)] text-[var(--ok)]'
                            : 'border-[var(--line)] bg-[var(--card)] text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="h-3 w-3" /> : <Bookmark className="h-3 w-3" />}
                        {saved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
        );
      })()}
    </div>
  );
};
