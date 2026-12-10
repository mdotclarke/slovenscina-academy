import React, { useState } from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { startSlovenePronunciationCheck, supportsSpeechRecognition } from '../utils/storage';

interface AudioButtonProps {
  text: string;
  label?: string;
  onPlay: (text: string) => void;
  compact?: boolean;
}

export const AudioButton: React.FC<AudioButtonProps> = ({ text, label = 'Listen', onPlay, compact = false }) => {
  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPlay(text);
        }}
        aria-label={`Pronounce ${text}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/30 bg-[var(--acc-soft)] text-[var(--gold)] transition-transform hover:bg-[var(--acc)] hover:text-[var(--on)] active:scale-95"
      >
        <Volume2 className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onPlay(text);
      }}
      aria-label={`Pronounce ${text}`}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] py-1 pl-1 pr-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--gold)]/50 active:scale-[0.98]"
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--gold)]/25 bg-[var(--acc-soft)] text-[var(--gold)]">
        <Volume2 className="h-3.5 w-3.5" />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
};

export const VocabVisualBadge: React.FC<{ slWord: string; enWord: string; tier: string }> = ({
  slWord,
  enWord,
  tier,
}) => {
  const s = slWord.toLowerCase();
  const icon = /kava|čaj|mleko|voda/.test(s)
    ? '☕'
    : /jabol|sadje|kruh|sir|rogljič|sladkor|jed|sladica|hrana/.test(s)
    ? '🥐'
    : /ljubljan|tržnic|mesto|center|trgovin|vlak|letališč|pot/.test(s)
    ? '🏔️'
    : /mama|oče|brat|sestra|otrok|družin|prijatelj|natakar|služb|poklic/.test(s)
    ? '👥'
    : /ponedeljek|torek|sreda|četrtek|petek|vikend|ura|danes|jutri|včeraj/.test(s)
    ? '🗓️'
    : tier === 'A1'
    ? '🌱'
    : tier === 'A2'
    ? '🧭'
    : tier === 'B1'
    ? '💬'
    : tier === 'B2'
    ? '🏛️'
    : tier === 'C1'
    ? '🎓'
    : '👑';

  return (
    <div
      role="img"
      aria-label={`Visual badge for ${enWord}`}
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] text-2xl"
    >
      {icon}
    </div>
  );
};

export const SpeakCheckButton: React.FC<{
  targetText: string;
  onSuccess?: () => void;
}> = ({ targetText, onSuccess }) => {
  const [status, setStatus] = useState<'idle' | 'listening' | 'pass' | 'miss' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const stopRef = React.useRef<(() => void) | null>(null);

  if (!supportsSpeechRecognition()) return null;

  const handleToggle = () => {
    if (status === 'listening') {
      stopRef.current?.();
      setStatus('idle');
      return;
    }
    setStatus('listening');
    setFeedback('');
    stopRef.current = startSlovenePronunciationCheck(targetText, {
      onResult: (heard, matched) => {
        setFeedback(`Heard: "${heard}"`);
        setStatus(matched ? 'pass' : 'miss');
        if (matched) onSuccess?.();
      },
      onError: (msg) => {
        setFeedback(msg);
        setStatus('error');
      },
    });
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
          status === 'listening'
            ? 'border-[var(--acc)] bg-[var(--acc)] text-[var(--on)] animate-pulse'
            : status === 'pass'
            ? 'border-[var(--ok)] bg-[var(--ok-bg)] text-[var(--ok)]'
            : 'border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--gold)]'
        }`}
      >
        <Mic className="h-3.5 w-3.5" />
        {status === 'listening' ? 'Listening...' : status === 'pass' ? 'Matched ✓' : 'Speak Check'}
      </button>
      {feedback && (
        <span
          className={`text-[11px] font-medium ${
            status === 'pass' ? 'text-[var(--ok)]' : status === 'miss' ? 'text-[var(--gold)]' : 'text-[var(--mut)]'
          }`}
        >
          {feedback}
        </span>
      )}
    </div>
  );
};
