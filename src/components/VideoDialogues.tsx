import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Gauge,
  Mic,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { VIDEO_DIALOGUES } from '../data/videoDialogues';
import type { VideoDialogue } from '../types';
import { speakSloveneTurn, stopSpeech } from '../utils/storage';
import { AudioButton } from './AudioButton';
import { InteractiveSloveneText } from './InteractiveSloveneText';

interface VideoDialoguesProps {
  onPlayAudio: (text: string) => void;
  onPlayTone: (type: 'correct' | 'gentle') => void;
  onAwardXp: (amount: number) => void;
}

const POSTER_THEMES: Record<
  VideoDialogue['poster'],
  { gradient: string; badge: string; icon: string }
> = {
  cafe: {
    gradient: 'from-[#331a12] via-[#1c0e2e] to-[#0a0512]',
    badge: 'Ljubljana Riverside',
    icon: '☕',
  },
  greetings: {
    gradient: 'from-[#182949] via-[#1b1138] to-[#0a0512]',
    badge: 'Language Studio',
    icon: '👋',
  },
  station: {
    gradient: 'from-[#102d38] via-[#171236] to-[#0a0512]',
    badge: 'Ljubljana Station',
    icon: '🚆',
  },
  weekend: {
    gradient: 'from-[#1b3328] via-[#1b1136] to-[#0a0512]',
    badge: 'Weekend Call',
    icon: '🌲',
  },
  meeting: {
    gradient: 'from-[#282046] via-[#170f2e] to-[#0a0512]',
    badge: 'Team Sync',
    icon: '💼',
  },
  city: {
    gradient: 'from-[#311c3d] via-[#181232] to-[#0a0512]',
    badge: 'Radio Studio',
    icon: '🎙️',
  },
  pharmacy: {
    gradient: 'from-[#14302c] via-[#141736] to-[#0a0512]',
    badge: 'Downtown Pharmacy',
    icon: '💊',
  },
  apartment: {
    gradient: 'from-[#2e2418] via-[#1b1233] to-[#0a0512]',
    badge: 'Šiška Flat Tour',
    icon: '🗝️',
  },
  dinner: {
    gradient: 'from-[#381b1a] via-[#1d1130] to-[#0a0512]',
    badge: 'Traditional Gostilna',
    icon: '🥟',
  },
  podcast: {
    gradient: 'from-[#22193f] via-[#140e29] to-[#0a0512]',
    badge: 'Cultural Podcast',
    icon: '🖋️',
  },
  postoffice: {
    gradient: 'from-[#332712] via-[#1d1532] to-[#0a0512]',
    badge: 'Central Post Office',
    icon: '📮',
  },
  nature: {
    gradient: 'from-[#102e23] via-[#121c33] to-[#0a0512]',
    badge: 'Triglav Ecology',
    icon: '🌿',
  },
};

export const VideoDialogues: React.FC<VideoDialoguesProps> = ({
  onPlayAudio,
  onPlayTone,
  onAwardXp,
}) => {
  const [vidId, setVidId] = useState<string>(VIDEO_DIALOGUES[0].id);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playNonce, setPlayNonce] = useState<number>(0);
  const [beatWaiting, setBeatWaiting] = useState<'none' | 'natural' | 'shadow'>('none');
  const [speed, setSpeed] = useState<0.75 | 0.9 | 1.05>(0.9);
  const [shadowMode, setShadowMode] = useState<boolean>(false);
  const [showEnglish, setShowEnglish] = useState<boolean>(true);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [completedVideos, setCompletedVideos] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('slovene-academy-videos-v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const cancelTurnRef = useRef<(() => void) | null>(null);
  const beatTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const vid = VIDEO_DIALOGUES.find((v) => v.id === vidId) || VIDEO_DIALOGUES[0];
  const safeIdx = Math.min(activeLineIdx, vid.lines.length - 1);
  const activeLine = vid.lines[safeIdx];
  const activeSpeaker = vid.speakers[activeLine.speakerIdx];
  const theme = POSTER_THEMES[vid.poster];

  const clearPlaybackHandles = useCallback(() => {
    if (cancelTurnRef.current) {
      cancelTurnRef.current();
      cancelTurnRef.current = null;
    }
    if (beatTimerRef.current) {
      clearTimeout(beatTimerRef.current);
      beatTimerRef.current = null;
    }
    stopSpeech();
    setBeatWaiting('none');
  }, []);

  useEffect(() => {
    return () => clearPlaybackHandles();
  }, [clearPlaybackHandles]);

  useEffect(() => {
    try {
      localStorage.setItem('slovene-academy-videos-v1', JSON.stringify(completedVideos));
    } catch {
      // ignore storage errors
    }
  }, [completedVideos]);

  // Continuous rhythmic playback engine
  useEffect(() => {
    if (!isPlaying) {
      clearPlaybackHandles();
      return;
    }

    const line = vid.lines[safeIdx];
    const spk = vid.speakers[line.speakerIdx];
    setBeatWaiting('none');

    let alive = true;
    cancelTurnRef.current = speakSloveneTurn(line.sl, {
      rate: speed,
      pitch: spk.pitch,
      onEnd: () => {
        if (!alive) return;
        const basePause = line.pauseAfterMs ?? 450;
        const pauseMs = shadowMode ? Math.max(1750, basePause * 2.5) : basePause;
        setBeatWaiting(shadowMode ? 'shadow' : 'natural');

        beatTimerRef.current = setTimeout(() => {
          if (!alive) return;
          setBeatWaiting('none');
          if (safeIdx + 1 < vid.lines.length) {
            setActiveLineIdx(safeIdx + 1);
          } else {
            setIsPlaying(false);
            setCompletedVideos((prev) => ({ ...prev, [vid.id]: true }));
          }
        }, pauseMs);
      },
    });

    return () => {
      alive = false;
      if (cancelTurnRef.current) {
        cancelTurnRef.current();
        cancelTurnRef.current = null;
      }
        if (beatTimerRef.current) {
          clearTimeout(beatTimerRef.current);
          beatTimerRef.current = null;
        }
      };
    }, [isPlaying, safeIdx, playNonce, vid, speed, shadowMode, clearPlaybackHandles]);

  const handleSelectVideo = (nextId: string) => {
    setIsPlaying(false);
    clearPlaybackHandles();
    setVidId(nextId);
    setActiveLineIdx(0);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (safeIdx >= vid.lines.length - 1 && beatWaiting === 'none') {
        // Restart from beginning if user hits Play at the end of a finished clip
        setActiveLineIdx(0);
      }
      setIsPlaying(true);
    }
  };

  const handleJumpToLine = (idx: number, autoplay = true) => {
    clearPlaybackHandles();
    setActiveLineIdx(idx);
    setPlayNonce((n) => n + 1);
    if (autoplay) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleAnswerQuestion = (qIdx: number, optIdx: number) => {
    const existing = quizAnswers[vid.id]?.[qIdx];
    if (existing !== undefined) return;

    const q = vid.questions[qIdx];
    const ok = optIdx === q.a;

    setQuizAnswers((prev) => {
      const nextForVid = { ...(prev[vid.id] || {}), [qIdx]: optIdx };
      const allAnswered = Object.keys(nextForVid).length === vid.questions.length;
      if (allAnswered && !completedVideos[vid.id]) {
        setCompletedVideos((c) => ({ ...c, [vid.id]: true }));
      }
      return { ...prev, [vid.id]: nextForVid };
    });

    if (ok) {
      onAwardXp(10);
      onPlayTone('correct');
    } else {
      onPlayTone('gentle');
    }
  };

  const vidAnswers = quizAnswers[vid.id] || {};
  const correctCount = vid.questions.filter((q, i) => vidAnswers[i] === q.a).length;

  return (
    <div className="space-y-4">
      {/* Scene Picker */}
      <div className="flex flex-wrap gap-2">
        {VIDEO_DIALOGUES.map((v) => {
          const active = v.id === vid.id;
          const done = !!completedVideos[v.id];
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => handleSelectVideo(v.id)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)]'
                  : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
              }`}
            >
              <span>{v.lvl}:</span>
              <span className="font-semibold">{v.t}</span>
              {done && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />}
            </button>
          );
        })}
      </div>

      {/* Main Video Stage Card */}
      <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--shadow)]">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold)]">
              {vid.lvl} · {vid.setting}
            </div>
            <h2 className="sl mt-1 text-xl font-bold text-[var(--ink)]">{vid.t}</h2>
            <p className="mt-0.5 text-xs text-[var(--mut)]">{vid.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowEnglish((s) => !s)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
          >
            {showEnglish ? (
              <EyeOff className="h-3.5 w-3.5 text-[var(--gold)]" />
            ) : (
              <Eye className="h-3.5 w-3.5 text-[var(--gold)]" />
            )}
            {showEnglish ? 'Hide Subtitles' : 'Show Subtitles'}
          </button>
        </div>

        {/* Simulated Cinematic Player */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0a0512] text-[#f5efe6]">
          <div className={`relative flex flex-col justify-between bg-gradient-to-br ${theme.gradient} p-4 sm:p-5`}>
            {/* Top HUD */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-semibold text-[#f5efe6]">
                <span>{theme.icon}</span>
                <span>{theme.badge}</span>
                <span className="text-[#e6b44c] tabular-nums">
                  Turn {safeIdx + 1} / {vid.lines.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {beatWaiting === 'shadow' && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#e6b44c]/60 bg-[#e6b44c]/20 px-2.5 py-1 text-[11px] font-bold text-[#ffd67a] animate-pulse">
                    <Mic className="h-3 w-3" /> Your turn — repeat aloud!
                  </span>
                )}
                <AudioButton
                  text={activeLine.sl}
                  onPlay={(txt) => {
                    setIsPlaying(false);
                    onPlayAudio(txt);
                  }}
                  compact
                />
              </div>
            </div>

            {/* Two-Speaker Visual Stage */}
            <div className="my-5 grid grid-cols-2 gap-3 sm:gap-5">
              {vid.speakers.map((spk, idx) => {
                const speakingNow = activeLine.speakerIdx === idx;
                return (
                  <button
                    key={spk.name}
                    type="button"
                    onClick={() => {
                      const firstLineBySpeaker = vid.lines.findIndex((l) => l.speakerIdx === idx);
                      if (firstLineBySpeaker >= 0) handleJumpToLine(firstLineBySpeaker, false);
                    }}
                    className={`flex flex-col items-center rounded-2xl border px-3 py-3.5 text-center transition-all duration-300 ${
                      speakingNow
                        ? 'scale-[1.02] border-[#e6b44c]/75 bg-[#1a0d30]/90 shadow-[0_0_24px_rgba(230,180,76,0.22)]'
                        : 'border-white/10 bg-black/25 opacity-60 hover:opacity-85'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl transition-transform ${
                        speakingNow
                          ? 'border-2 border-[#e6b44c] bg-[#e6b44c]/15'
                          : 'border border-white/15 bg-white/5'
                      }`}
                    >
                      {spk.avatar}
                    </div>
                    <div className="mt-2 text-sm font-bold text-[#f5efe6]">{spk.name}</div>
                    <div className="text-[11px] text-[#cbbdd9]">{spk.role}</div>

                    {/* Speaking Rhythm Visualizer */}
                    <div className="mt-2 flex h-4 items-end justify-center gap-1" aria-hidden="true">
                      {speakingNow && isPlaying && beatWaiting === 'none' ? (
                        <>
                          <span className="h-2 w-1 rounded-full bg-[#e6b44c] animate-pulse" />
                          <span className="h-4 w-1 rounded-full bg-[#ff9b6a] animate-pulse" />
                          <span className="h-3 w-1 rounded-full bg-[#e6b44c] animate-pulse" />
                          <span className="h-4 w-1 rounded-full bg-[#ff9b6a] animate-pulse" />
                        </>
                      ) : speakingNow ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#e6b44c]">
                          Speaking
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#8d7da6]">Listening</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Subtitle Caption Box */}
            <div className="rounded-xl border border-[#e6b44c]/30 bg-[#0b0614]/88 p-3.5 backdrop-blur-sm">
              <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-extrabold uppercase tracking-wider text-[#e6b44c]">
                  {activeSpeaker.avatar} {activeSpeaker.name}
                </span>
                {activeLine.note && (
                  <span className="text-[#ffd67a]/90">{activeLine.note}</span>
                )}
              </div>
              <div className="sl text-lg font-bold leading-snug text-[#fffaf2]" lang="sl">
                {activeLine.sl}
              </div>
              {showEnglish && (
                <div className="mt-1 text-xs text-[#cbbdd9]">{activeLine.en}</div>
              )}
            </div>

            {/* Interactive Turn Progress Scrubber */}
            <div className="mt-3 flex items-center gap-1.5" role="group" aria-label="Dialogue turns timeline">
              {vid.lines.map((ln, idx) => {
                const isCur = idx === safeIdx;
                const isPast = idx < safeIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    title={`Turn ${idx + 1}: ${vid.speakers[ln.speakerIdx].name}`}
                    onClick={() => handleJumpToLine(idx, isPlaying)}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      isCur
                        ? 'bg-[#e6b44c] ring-2 ring-[#e6b44c]/35'
                        : isPast
                        ? 'bg-[#e2551b]/80 hover:bg-[#e6b44c]/80'
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Playback & Rhythm Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/5 px-3 py-2.5 sm:px-4">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleJumpToLine(Math.max(0, safeIdx - 1), isPlaying)}
                disabled={safeIdx === 0}
                aria-label="Previous turn"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 text-xs font-semibold text-[#f5efe6] disabled:opacity-40 hover:border-[#e6b44c]"
              >
                <SkipBack className="h-3.5 w-3.5" />
                Prev
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-br from-[#e2551b] to-[#b53f10] px-4 text-xs font-bold text-[#fffaf2] shadow-sm hover:opacity-95"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pause Scene' : safeIdx > 0 && safeIdx < vid.lines.length - 1 ? 'Resume Scene' : 'Play Full Scene'}
              </button>

              <button
                type="button"
                onClick={() => handleJumpToLine(Math.min(vid.lines.length - 1, safeIdx + 1), isPlaying)}
                disabled={safeIdx >= vid.lines.length - 1}
                aria-label="Next turn"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 text-xs font-semibold text-[#f5efe6] disabled:opacity-40 hover:border-[#e6b44c]"
              >
                Next
                <SkipForward className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleJumpToLine(0, true)}
                aria-label="Replay from start"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#cbbdd9] hover:border-[#e6b44c] hover:text-[#f5efe6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Tempo / Speed */}
              <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-black/30 p-0.5 text-[11px]">
                <Gauge className="ml-1.5 h-3.5 w-3.5 text-[#e6b44c]" />
                {([0.75, 0.9, 1.05] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeed(r)}
                    className={`rounded-lg px-2 py-1 font-semibold transition-colors ${
                      speed === r ? 'bg-[#e6b44c] text-[#140924]' : 'text-[#cbbdd9] hover:text-white'
                    }`}
                  >
                    {r === 0.75 ? '0.75×' : r === 0.9 ? '0.9×' : '1.05×'}
                  </button>
                ))}
              </div>

              {/* Shadowing Rhythm Pause Toggle */}
              <button
                type="button"
                onClick={() => setShadowMode((m) => !m)}
                title="Add a pause after every line so you can repeat aloud in rhythm"
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-xl border px-2.5 text-[11px] font-semibold transition-colors ${
                  shadowMode
                    ? 'border-[#e6b44c] bg-[#e6b44c]/20 text-[#ffd67a]'
                    : 'border-white/15 bg-black/30 text-[#cbbdd9] hover:text-white'
                }`}
              >
                <Mic className="h-3 w-3" />
                Shadow Pause {shadowMode ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* Synchronized Two-Speaker Script */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              Interactive Dialogue Script
            </h3>
            <span className="text-xs text-[var(--mut)]">
              Click any line to hear or jump to that beat
            </span>
          </div>

          <div className="space-y-2">
            {vid.lines.map((ln, idx) => {
              const spk = vid.speakers[ln.speakerIdx];
              const isCur = idx === safeIdx;
              const isRight = ln.speakerIdx === 1;
              return (
                <div
                  key={idx}
                  onClick={() => handleJumpToLine(idx, false)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleJumpToLine(idx, false);
                    }
                  }}
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition-all ${
                    isCur
                      ? 'border-[var(--gold)] bg-[var(--gold-bg)] shadow-sm'
                      : 'border-[var(--line)] bg-[var(--bg-elev)] hover:border-[var(--gold)]/50'
                  } ${isRight ? 'ml-3 sm:ml-6' : 'mr-3 sm:mr-6'}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-bold text-[var(--gold)]">
                        {spk.avatar} {spk.name}
                      </span>
                      <span className="text-[var(--mut)]">· Turn {idx + 1}</span>
                      {ln.note && <span className="text-[var(--acc-2)]">· {ln.note}</span>}
                    </div>
                    <div className="sl mt-0.5 text-sm font-semibold text-[var(--ink)]" lang="sl">
                      <InteractiveSloveneText text={ln.sl} mode="hover" />
                    </div>
                    {showEnglish && (
                      <div className="mt-0.5 text-xs text-[var(--mut)]">{ln.en}</div>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={`Play line ${idx + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      clearPlaybackHandles();
                      setIsPlaying(false);
                      setActiveLineIdx(idx);
                      cancelTurnRef.current = speakSloveneTurn(ln.sl, {
                        rate: speed,
                        pitch: spk.pitch,
                      });
                    }}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gold)]"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Multi-Question Comprehension Check */}
        <div className="mt-5 space-y-3 border-t border-[var(--line)] pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--ink)]">Comprehension Check</h3>
            <span className="text-xs font-bold text-[var(--gold)] tabular-nums">
              {correctCount}/{vid.questions.length} correct
            </span>
          </div>

          {vid.questions.map((q, qi) => {
            const picked = vidAnswers[qi];
            const answered = picked !== undefined;
            const isCorrect = picked === q.a;

            return (
              <div
                key={qi}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5"
              >
                <p className="text-sm font-bold text-[var(--ink)]">
                  {qi + 1}. <InteractiveSloveneText text={q.q} onPlayWord={onPlayAudio} mode="full" />
                </p>
                <div className="mt-2 space-y-1.5">
                  {q.opts.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswerQuestion(qi, oi)}
                      className={`w-full rounded-lg border p-2.5 text-left text-sm font-medium transition-colors ${
                        answered
                          ? oi === q.a
                            ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
                            : oi === picked
                            ? 'border-[var(--bad)] bg-[var(--bad-bg)] text-[var(--bad)]'
                            : 'border-[var(--line)] bg-[var(--card)] opacity-65'
                          : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--gold)]'
                      }`}
                    >
                      <InteractiveSloveneText text={opt} mode="hover" />
                    </button>
                  ))}
                </div>
                {answered && (
                  <div
                    className={`mt-2 rounded-lg p-2.5 text-xs ${
                      isCorrect
                        ? 'bg-[var(--ok-bg)] text-[var(--ok)]'
                        : 'bg-[var(--gold-bg)] text-[var(--ink)]'
                    }`}
                  >
                    <b>{isCorrect ? 'Correct! (+10 XP)' : 'Not quite.'}</b>{' '}
                    <InteractiveSloveneText text={q.why} onPlayWord={onPlayAudio} mode="full" />
                  </div>
                )}
              </div>
            );
          })}

          {Object.keys(vidAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers((prev) => ({ ...prev, [vid.id]: {} }))}
              className="min-h-[34px] rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--gold)]"
            >
              ↻ Reset Comprehension Check
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
