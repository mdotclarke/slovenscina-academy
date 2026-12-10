import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { CEFR_LEVELS } from '../data/curriculum';
import { getChapterSceneBackdrop, getGuardian, type MascotMood, TOTAL_EVOLUTION_STAGES } from '../data/mascot';
import { STORY_CHAPTERS } from '../data/stories';
import type { CEFRTier, StoryChapter, StoryScene, UserState } from '../types';
import { getEvolutionStatus } from '../utils/mascotCoach';
import { shuffle } from '../utils/storage';
import { AudioButton } from './AudioButton';
import { DragonCompanion } from './DragonCompanion';
import { InteractiveSloveneText } from './InteractiveSloveneText';

interface StoryModeProps {
  state: UserState;
  initialChapterId?: number;
  onAwardXp: (n: number) => void;
  onRecordGoal: (key: 'storyScenes', amount?: number) => void;
  onCompleteChapter: (chapterId: number, cleanFirstTry: boolean) => void;
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
  onGoHome: () => void;
  onOpenMascotWorkshop: () => void;
}

type ClozeScene = Extract<StoryScene, { type: 'cloze' }>;

interface BankToken {
  tokenId: number;
  word: string;
}

function buildSentenceText(sc: ClozeScene): string {
  return [sc.promptBefore, sc.answer, sc.promptAfter]
    .filter((s) => s.length > 0)
    .join(' ')
    .replace(/\s+([.,!?»”])/g, '$1')
    .replace(/([«„])\s+/g, '$1');
}

export const StoryMode: React.FC<StoryModeProps> = ({
  state,
  initialChapterId,
  onAwardXp,
  onRecordGoal,
  onCompleteChapter,
  onPlayAudio,
  onPlayTone,
  onGoHome,
  onOpenMascotWorkshop,
}) => {
  const defaultChapter =
    STORY_CHAPTERS.find((c) => c.id === initialChapterId) ||
    STORY_CHAPTERS.find((c) => !state.storyDone[c.id]) ||
    STORY_CHAPTERS[0];

  const [chapterId, setChapterId] = useState<number>(defaultChapter.id);
  const [tierFilter, setTierFilter] = useState<CEFRTier>(defaultChapter.tier);
  const [bankTokens, setBankTokens] = useState<BankToken[]>([]);
  // Maps blankIdx -> tokenId placed in that blank
  const [placements, setPlacements] = useState<Record<number, number>>({});
  const [lockedCorrect, setLockedCorrect] = useState<Record<number, boolean>>({});
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);
  const [checked, setChecked] = useState<boolean>(false);
  const [revealedAll, setRevealedAll] = useState<boolean>(false);
  const [hintShown, setHintShown] = useState<Record<number, boolean>>({});
  const [showFullEnglish, setShowFullEnglish] = useState<boolean>(true);

  const chapterCompletedRef = useRef<boolean>(false);
  const rewardedBlankRef = useRef<Record<number, boolean>>({});
  const hadMissedCheckRef = useRef<boolean>(false);

  const chapter: StoryChapter = useMemo(
    () => STORY_CHAPTERS.find((c) => c.id === chapterId) || STORY_CHAPTERS[0],
    [chapterId]
  );

  const clozeScenes: ClozeScene[] = useMemo(
    () => chapter.scenes.filter((sc): sc is ClozeScene => sc.type === 'cloze'),
    [chapter]
  );

  const guardian = getGuardian(state);
  const evo = getEvolutionStatus(state);

  const initChapterState = (ch: StoryChapter) => {
    const clozes = ch.scenes.filter((sc): sc is ClozeScene => sc.type === 'cloze');
    const tokens: BankToken[] = shuffle(
      clozes.map((sc, idx) => ({ tokenId: idx, word: sc.answer }))
    );
    setBankTokens(tokens);
    setPlacements({});
    setLockedCorrect({});
    setActiveBlankIdx(0);
    setChecked(false);
    setRevealedAll(false);
    setHintShown({});
    chapterCompletedRef.current = false;
    rewardedBlankRef.current = {};
    hadMissedCheckRef.current = false;
  };

  const openChapter = (id: number) => {
    const ch = STORY_CHAPTERS.find((c) => c.id === id) || STORY_CHAPTERS[0];
    setChapterId(ch.id);
    setTierFilter(ch.tier);
    initChapterState(ch);
  };

  useEffect(() => {
    openChapter(defaultChapter.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialChapterId]);

  const tokenById = useMemo(() => {
    const map = new Map<number, BankToken>();
    for (const t of bankTokens) map.set(t.tokenId, t);
    return map;
  }, [bankTokens]);

  const usedTokenIds = useMemo(() => new Set(Object.values(placements)), [placements]);

  const totalBlanks = clozeScenes.length;
  const placedCount = Object.keys(placements).length;

  const evalResults = useMemo(() => {
    return clozeScenes.map((sc, idx) => {
      const tId = placements[idx];
      const tok = tId !== undefined ? tokenById.get(tId) : undefined;
      const pickedWord = tok?.word ?? null;
      const isCorrect = pickedWord !== null && pickedWord === sc.answer;
      return { idx, scene: sc, pickedWord, isCorrect };
    });
  }, [clozeScenes, placements, tokenById]);

  const correctCount = evalResults.filter((r) => r.isCorrect).length;
  const allCorrect = checked && totalBlanks > 0 && correctCount === totalBlanks;
  const cleanFirstTry = allCorrect && !revealedAll && !hadMissedCheckRef.current;

  useEffect(() => {
    if (allCorrect && !revealedAll && !chapterCompletedRef.current) {
      chapterCompletedRef.current = true;
      onCompleteChapter(chapter.id, !hadMissedCheckRef.current);
    }
  }, [allCorrect, revealedAll, chapter.id, onCompleteChapter]);

  const findNextEmptyBlank = (nextPlacements: Record<number, number>, afterIdx: number): number => {
    for (let i = afterIdx + 1; i < totalBlanks; i++) {
      if (nextPlacements[i] === undefined) return i;
    }
    for (let i = 0; i < afterIdx; i++) {
      if (nextPlacements[i] === undefined) return i;
    }
    return afterIdx;
  };

  const handleSelectBankToken = (tok: BankToken) => {
    if (checked || usedTokenIds.has(tok.tokenId)) return;
    if (state.sound) onPlayAudio(tok.word);

    // Determine target blank: use activeBlankIdx if empty & unlocked, otherwise first empty slot
    let targetIdx = activeBlankIdx;
    if (placements[targetIdx] !== undefined || lockedCorrect[targetIdx]) {
      const firstEmpty = clozeScenes.findIndex((_, i) => placements[i] === undefined && !lockedCorrect[i]);
      if (firstEmpty === -1) return;
      targetIdx = firstEmpty;
    }

    const nextPlacements = { ...placements, [targetIdx]: tok.tokenId };
    setPlacements(nextPlacements);
    setActiveBlankIdx(findNextEmptyBlank(nextPlacements, targetIdx));
  };

  const handleBlankClick = (idx: number) => {
    if (lockedCorrect[idx] || revealedAll) {
      setActiveBlankIdx(idx);
      return;
    }
    if (checked) {
      setActiveBlankIdx(idx);
      return;
    }
    if (placements[idx] !== undefined) {
      const next = { ...placements };
      delete next[idx];
      setPlacements(next);
    }
    setActiveBlankIdx(idx);
  };

  const handleCheckStory = () => {
    if (placedCount < totalBlanks) return;
    setChecked(true);

    let newlyEarned = 0;
    const nextLocked: Record<number, boolean> = { ...lockedCorrect };
    let correctThisCheck = 0;

    evalResults.forEach((r) => {
      if (r.isCorrect) {
        correctThisCheck++;
        nextLocked[r.idx] = true;
        if (!rewardedBlankRef.current[r.idx]) {
          rewardedBlankRef.current[r.idx] = true;
          newlyEarned += 5;
        }
      }
    });

    if (correctThisCheck < totalBlanks) {
      hadMissedCheckRef.current = true;
    }

    setLockedCorrect(nextLocked);
    if (newlyEarned > 0) onAwardXp(newlyEarned);
    onRecordGoal('storyScenes', 1);
    onPlayTone(correctThisCheck === totalBlanks ? 'correct' : 'gentle');
  };

  const handleRetryMissed = () => {
    const kept: Record<number, number> = {};
    let firstEmpty = 0;
    let foundFirst = false;

    clozeScenes.forEach((sc, idx) => {
      const tId = placements[idx];
      const tok = tId !== undefined ? tokenById.get(tId) : undefined;
      if (tok && tok.word === sc.answer) {
        kept[idx] = tId;
      } else if (!foundFirst) {
        firstEmpty = idx;
        foundFirst = true;
      }
    });

    setPlacements(kept);
    setChecked(false);
    setRevealedAll(false);
    setActiveBlankIdx(firstEmpty);
  };

  const handleRevealSolutions = () => {
    const solved: Record<number, number> = {};
    const allLocked: Record<number, boolean> = {};
    clozeScenes.forEach((sc, idx) => {
      const tok = bankTokens.find((t) => t.word === sc.answer);
      if (tok) solved[idx] = tok.tokenId;
      allLocked[idx] = true;
    });
    setPlacements(solved);
    setLockedCorrect(allLocked);
    setRevealedAll(true);
    setChecked(true);
  };

  const fullSloveneStory = useMemo(
    () => clozeScenes.map(buildSentenceText).join(' '),
    [clozeScenes]
  );

  const activeScene = clozeScenes[activeBlankIdx];
  const mascotMood: MascotMood = allCorrect
    ? 'celebrate'
    : checked && !allCorrect
    ? 'encourage'
    : hintShown[activeBlankIdx]
    ? 'thinking'
    : placedCount === totalBlanks
    ? 'happy'
    : 'idle';

  const tierChapters = STORY_CHAPTERS.filter((c) => c.tier === tierFilter);
  const splitIdx = Math.ceil(totalBlanks / 2);
  const paragraphs = [
    { offset: 0, items: clozeScenes.slice(0, splitIdx) },
    { offset: splitIdx, items: clozeScenes.slice(splitIdx) },
  ].filter((p) => p.items.length > 0);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="sl text-2xl font-bold text-[var(--ink)]">Story Mode</h1>
        <p className="text-sm text-[var(--mut)]">
          Read the complete Slovene story and place every missing word from the shared word bank below.
        </p>
      </div>

      {/* Tier tabs */}
      <div className="flex flex-wrap gap-1.5">
        {CEFR_LEVELS.map((lv) => {
          const chs = STORY_CHAPTERS.filter((c) => c.tier === lv.code);
          const doneCnt = chs.filter((c) => state.storyDone[c.id]).length;
          return (
            <button
              key={lv.code}
              type="button"
              onClick={() => {
                setTierFilter(lv.code);
                if (chs[0]) openChapter(chs[0].id);
              }}
              className={`min-h-[34px] rounded-full border px-3 text-xs font-semibold transition-colors ${
                tierFilter === lv.code
                  ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                  : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
              }`}
            >
              {lv.code} ({doneCnt}/{chs.length})
            </button>
          );
        })}
      </div>

      {/* Chapter selector */}
      <div className="flex flex-wrap gap-2">
        {tierChapters.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => openChapter(c.id)}
            className={`min-h-[34px] rounded-full border px-3 text-xs font-medium transition-colors ${
              c.id === chapter.id
                ? 'border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)] font-bold'
                : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
            }`}
          >
            {state.storyDone[c.id] ? '✓' : '●'} {c.chNum}: {c.title}
          </button>
        ))}
      </div>

      {/* Main Whole-Story Cloze Workspace */}
      <div className="rounded-[20px] border border-[var(--acc)]/45 bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)] space-y-4">
        {/* Story Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
              🐉 {chapter.slTitle}
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-[var(--ink)]">{chapter.title}</h2>
            <p className="text-xs text-[var(--mut)]">{chapter.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFullEnglish((v) => !v)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--gold)]"
            >
              {showFullEnglish ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showFullEnglish ? 'Hide English' : 'Show English'}
            </button>
            <AudioButton
              text={fullSloveneStory}
              label="Listen to Story"
              compact
              onPlay={onPlayAudio}
            />
            <span className="text-xs font-bold text-[var(--gold)] tabular-nums">
              {placedCount}/{totalBlanks} placed
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="h-2 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--acc)] to-[var(--gold)] transition-all duration-300"
            style={{ width: `${totalBlanks ? (placedCount / totalBlanks) * 100 : 0}%` }}
          />
        </div>

        {/* Triglavček Illustrated Scenic Story Stage */}
        {activeScene && (
          <div className="relative overflow-hidden rounded-2xl border border-[var(--gold)]/35 bg-[#130824] p-3.5 sm:p-4">
            {/* Regional Slovene Landmark Scenery Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              dangerouslySetInnerHTML={{ __html: getChapterSceneBackdrop(chapter.id) }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#110722]/88 via-[#160b2c]/78 to-[#120722]/90"
            />

            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <DragonCompanion
                  stageObj={guardian}
                  equippedCosmetic={state.equippedCosmetic}
                  size={78}
                  mood={mascotMood}
                  trackGaze
                  showShadow
                  aura
                  onClick={() => onPlayAudio(guardian.slBattleCry || 'Živjo!')}
                  title="Tap Triglavček to hear him cheer"
                  ariaLabel="Hear Triglavček cheer"
                />

                {/* Organic Speech Bubble */}
                <div className="relative min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-[#ffd67a]/35 bg-[#120724]/82 px-3.5 py-2.5 text-[#f5efe6] backdrop-blur-sm">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-bold text-[#ffd67a]">{guardian.sl}</span>
                    <span aria-hidden="true" className="text-[#ffd67a]/50">·</span>
                    <span className="font-semibold text-[#dfd2ee] tabular-nums">
                      Scene {activeBlankIdx + 1} of {totalBlanks}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#f5efe6]">
                    {allCorrect && !revealedAll
                      ? `“${guardian.slBattleCry}” — We completed ${chapter.chNum} together (+15 Dragon Essence)!`
                      : checked && !allCorrect
                      ? `Let’s fix the highlighted blanks together—tap a red slot below to see why it fits.`
                      : activeScene.narrative}
                  </p>
                  {hintShown[activeBlankIdx] && !allCorrect && (
                    <p className="mt-1.5 text-xs font-medium text-[#ffd67a] animate-fadeIn">
                      Clue for Blank {activeBlankIdx + 1}: {activeScene.hint}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                {!allCorrect && (
                  <button
                    type="button"
                    onClick={() => setHintShown((prev) => ({ ...prev, [activeBlankIdx]: true }))}
                    disabled={!!hintShown[activeBlankIdx]}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#ffd67a]/50 bg-[#1a0d30]/90 px-3 text-xs font-semibold text-[#ffd67a] transition-colors hover:bg-[#2a1548] disabled:opacity-55 whitespace-nowrap"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {hintShown[activeBlankIdx] ? `Clue #${activeBlankIdx + 1} Shown` : `Ask Triglavček #${activeBlankIdx + 1}`}
                  </button>
                )}
                {(checked || placements[activeBlankIdx] !== undefined) && (
                  <button
                    type="button"
                    onClick={() => {
                      const placedTok = placements[activeBlankIdx] !== undefined ? tokenById.get(placements[activeBlankIdx])?.word : undefined;
                      const sentence = checked && evalResults[activeBlankIdx]?.isCorrect
                        ? buildSentenceText(activeScene)
                        : [activeScene.promptBefore, placedTok || activeScene.answer, activeScene.promptAfter]
                            .filter((s) => s.length > 0)
                            .join(' ');
                      onPlayAudio(sentence);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/20 bg-[#1a0d30]/90 px-3 text-xs font-semibold text-[#f5efe6] hover:border-[#ffd67a] whitespace-nowrap"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#ffd67a]" />
                    Hear Scene {activeBlankIdx + 1}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Full Continuous Story Passage */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4 sm:p-5 space-y-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--mut)]">
            {checked
              ? allCorrect
                ? 'Completed Story · Tap any Slovene word to hear or save'
                : 'Review Your Placements · Correct answers stay locked in green'
              : 'Tap a blank in the passage, then pick a word from the Word Bank (tap a placed word to remove it)'}
          </div>

          {paragraphs.map((para, pIdx) => (
            <div key={pIdx} className={pIdx > 0 ? 'border-t border-[var(--line)]/60 pt-4 space-y-2.5' : 'space-y-2.5'}>
              <p
                className="sl text-base sm:text-lg leading-[2] text-[var(--ink)]"
                lang="sl"
              >
                {para.items.map((scene, localIdx) => {
                  const idx = para.offset + localIdx;
                  const tId = placements[idx];
                  const placedWord = tId !== undefined ? tokenById.get(tId)?.word : undefined;
                  const isSelected = idx === activeBlankIdx && !allCorrect;
                  const isRight = checked && placedWord === scene.answer;
                  const isWrong = checked && placedWord !== undefined && placedWord !== scene.answer;
                  const noSpaceAfter = /^[.,!?»”)]/.test(scene.promptAfter);
                  const noSpaceBefore = /[«„(]$/.test(scene.promptBefore);

                  return (
                    <React.Fragment key={idx}>
                      {localIdx > 0 && ' '}
                      {scene.promptBefore && (
                        <>
                          <InteractiveSloveneText
                            text={scene.promptBefore}
                            onPlayWord={onPlayAudio}
                            mode="full"
                          />
                          {!noSpaceBefore && ' '}
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleBlankClick(idx)}
                        title={
                          checked
                            ? isRight
                              ? `Blank ${idx + 1}: Correct (${scene.answer})`
                              : `Blank ${idx + 1}: "${placedWord || ''}" — ${scene.hint}`
                            : placedWord
                            ? `Tap to return "${placedWord}" to word bank`
                            : `Select blank ${idx + 1}`
                        }
                        className={`inline-flex items-baseline gap-1 rounded-lg px-2 py-0.5 text-base sm:text-lg font-bold transition-colors ${
                          checked
                            ? isRight
                              ? 'border border-[var(--ok)]/50 bg-[var(--ok-bg)] text-[var(--ok)]'
                              : isWrong
                              ? 'border border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                              : 'border border-dashed border-[var(--line)] bg-[var(--card)] text-[var(--mut)]'
                            : placedWord
                            ? isSelected
                              ? 'border-2 border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                              : 'border border-[var(--gold)]/55 bg-[var(--gold-bg)]/60 text-[var(--gold)] hover:border-[var(--bad)]'
                            : isSelected
                            ? 'border-2 border-[var(--gold)] bg-[var(--gold-bg)] text-[var(--gold)]'
                            : 'border border-dashed border-[var(--line)] bg-[var(--card)] text-[var(--mut)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                        }`}
                      >
                        <span className="text-[11px] font-extrabold opacity-75 tabular-nums">
                          {checked ? (isRight ? '✓' : '✕') : `${idx + 1}.`}
                        </span>
                        <span>{placedWord || '_____'}</span>
                      </button>
                      {scene.promptAfter && (
                        <>
                          {!noSpaceAfter && ' '}
                          <InteractiveSloveneText
                            text={scene.promptAfter}
                            onPlayWord={onPlayAudio}
                            mode="full"
                          />
                        </>
                      )}
                    </React.Fragment>
                  );
                })}
              </p>

              {showFullEnglish && (
                <div className="rounded-xl border border-[var(--line)] bg-[var(--card)]/75 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-[var(--mut)]">
                  <span className="mr-2 text-[10px] font-bold uppercase tracking-wider text-[var(--gold)]">
                    English
                  </span>
                  {para.items.map((scene, localIdx) => {
                    const idx = para.offset + localIdx;
                    const isActive = !checked && idx === activeBlankIdx;
                    return (
                      <React.Fragment key={idx}>
                        {localIdx > 0 && ' '}
                        <span
                          className={
                            isActive
                              ? 'rounded bg-[var(--gold-bg)]/70 px-1 py-0.5 text-[var(--ink)] font-medium'
                              : undefined
                          }
                        >
                          <span className="mr-1 text-[10px] font-bold text-[var(--gold)] tabular-nums">
                            {idx + 1}.
                          </span>
                          {scene.translation}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Shared Word Bank (Before Checking) OR Review/Completion Below */}
        {!checked ? (
          <div className="rounded-2xl border border-[var(--gold)]/30 bg-[var(--bg-elev)] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
                  Missing Words Bank ({totalBlanks - placedCount} remaining)
                </div>
                <div className="text-xs text-[var(--mut)]">
                  Placing into <b className="text-[var(--ink)]">Blank {activeBlankIdx + 1}</b> — “
                  {activeScene?.translation}”
                </div>
              </div>
              <div className="flex items-center gap-2">
                {placedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const kept: Record<number, number> = {};
                      for (const [k, v] of Object.entries(placements)) {
                        if (lockedCorrect[Number(k)]) kept[Number(k)] = v;
                      }
                      setPlacements(kept);
                    }}
                    className="min-h-[32px] rounded-lg border border-[var(--line)] bg-[var(--card)] px-2.5 text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
                  >
                    Clear Unchecked
                  </button>
                )}
              </div>
            </div>

            {/* Shared Shuffled Word Bank */}
            <div className="flex flex-wrap gap-2">
              {bankTokens.map((tok) => {
                const isUsed = usedTokenIds.has(tok.tokenId);
                return (
                  <button
                    key={tok.tokenId}
                    type="button"
                    disabled={isUsed}
                    onClick={() => handleSelectBankToken(tok)}
                    lang="sl"
                    className={`sl inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 text-sm sm:text-base font-bold transition-colors ${
                      isUsed
                        ? 'border-[var(--line)]/50 bg-[var(--card)]/40 text-[var(--mut)] line-through opacity-40 cursor-default'
                        : 'border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gold)] hover:bg-[var(--gold-bg)]/40 active:scale-[0.98]'
                    }`}
                  >
                    {!isUsed && <Volume2 className="h-3.5 w-3.5 text-[var(--gold)] opacity-75" />}
                    <span>{tok.word}</span>
                  </button>
                );
              })}
            </div>

            {/* Submit Check Story Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
              <div className="text-xs text-[var(--mut)]">
                {placedCount < totalBlanks
                  ? `Place ${totalBlanks - placedCount} more word${totalBlanks - placedCount === 1 ? '' : 's'} to check the story.`
                  : 'All blanks filled — check your completed story!'}
              </div>
              <button
                type="button"
                disabled={placedCount < totalBlanks}
                onClick={handleCheckStory}
                className="min-h-[44px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-6 text-sm font-bold text-[var(--on)] transition-opacity hover:opacity-95 disabled:opacity-40"
              >
                Check Story ({placedCount}/{totalBlanks})
              </button>
            </div>
          </div>
        ) : allCorrect ? (
          /* All Correct Completion Panel */
          <div className="rounded-2xl border border-[var(--ok)]/45 bg-gradient-to-br from-[#1f1238] to-[#2a1426] p-5 text-[#f5efe6] space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <DragonCompanion
                  stageObj={guardian}
                  equippedCosmetic={state.equippedCosmetic}
                  size={78}
                  mood={revealedAll ? 'idle' : 'celebrate'}
                  trackGaze
                  showShadow
                  aura
                  onClick={() => onPlayAudio(guardian.slBattleCry || 'Čestitke!')}
                  title="Tap Triglavček to celebrate!"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />
                    <span>
                      {revealedAll
                        ? `${chapter.chNum} Story Reviewed`
                        : cleanFirstTry
                        ? `${chapter.chNum} Clean First-Try Mastery · +30 XP & +3 💎`
                        : `${chapter.chNum} Story Complete · +20 XP & +1 💎`}
                    </span>
                  </div>
                  <h3 className="text-base font-bold">
                    {revealedAll
                      ? 'Full story revealed & reviewed!'
                      : cleanFirstTry
                      ? `Perfect run! Triglavček breathes a Golden Spark!`
                      : `All ${totalBlanks}/${totalBlanks} missing words matched!`}
                  </h3>
                  <p className="text-xs text-[#dfd2ee]">
                    {guardian.name} says: “{guardian.slBattleCry}” — {guardian.quote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {STORY_CHAPTERS.find((c) => c.id === chapter.id + 1) ? (
                  <button
                    type="button"
                    onClick={() => openChapter(chapter.id + 1)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs sm:text-sm font-semibold text-[var(--on)]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Next Chapter →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="min-h-[42px] rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs sm:text-sm font-semibold text-[var(--on)]"
                  >
                    Return Home
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => openChapter(chapter.id)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[var(--gold)]/50 px-4 text-xs font-semibold text-[var(--gold)] hover:bg-[var(--gold-bg)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Play Again
                </button>
              </div>
            </div>

            {/* Live Evolution Growth Bar inside Story Reward */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#ffd67a]">
                    Stage {guardian.stage}/{TOTAL_EVOLUTION_STAGES} · {guardian.sl}
                    {!revealedAll && ' (+15 Dragon Essence earned)'}
                  </span>
                  <span className="font-bold text-[#ffd67a] tabular-nums">{evo.progressPct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#d4521c] via-[#e6b44c] to-[#ffd67a] transition-all duration-500"
                    style={{ width: `${evo.progressPct}%` }}
                  />
                </div>
                <div className="mt-1 text-[11px] text-[#dfd2ee]">{evo.nextGoalHint}</div>
              </div>
              <button
                type="button"
                onClick={onOpenMascotWorkshop}
                className="min-h-[36px] shrink-0 rounded-xl border border-[var(--gold)]/55 bg-black/25 px-3 text-xs font-semibold text-[#ffd67a] hover:bg-black/40 whitespace-nowrap"
              >
                Visit Triglavček Workshop →
              </button>
            </div>
          </div>
        ) : (
          /* Partial Check Feedback + Retry Missed Words */
          <div className="rounded-2xl border border-[var(--bad)]/40 bg-[var(--bg-elev)] p-4 space-y-3 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-bold text-[var(--ink)]">
                  {correctCount} / {totalBlanks} blanks right!
                </div>
                <p className="text-xs text-[var(--mut)]">
                  Green blanks are locked. Use the clues below to place the remaining {totalBlanks - correctCount} word
                  {totalBlanks - correctCount === 1 ? '' : 's'}.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleRetryMissed}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-br from-[var(--acc)] to-[#b53f10] px-4 text-xs font-bold text-[var(--on)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry Missed Blanks
                </button>
                <button
                  type="button"
                  onClick={handleRevealSolutions}
                  className="min-h-[40px] rounded-xl border border-[var(--line)] bg-[var(--card)] px-3.5 text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)]"
                >
                  Reveal Answers
                </button>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[var(--line)] pt-2.5">
              {evalResults
                .filter((r) => !r.isCorrect)
                .map((r) => (
                  <div
                    key={r.idx}
                    className="rounded-xl border border-[var(--bad)]/35 bg-[var(--bad-bg)] px-3 py-2 text-xs text-[var(--ink)]"
                  >
                    <b className="text-[var(--bad)]">Blank {r.idx + 1}</b> (you placed “{r.pickedWord}”):{' '}
                    <span className="text-[var(--mut)]">{r.scene.hint}</span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
