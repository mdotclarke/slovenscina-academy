import React, { useMemo, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { lookupSloveneWord, type WordEntry } from '../data/wordDictionary';

interface InteractiveSloveneTextProps {
  text: string;
  onPlayWord?: (word: string) => void;
  /** 'full' allows clicking words to pronounce/pin (for passages); 'hover' keeps parent buttons clickable */
  mode?: 'full' | 'hover';
  className?: string;
  savedWords?: Record<string, boolean>;
  onBookmarkWord?: (word: string, entry: WordEntry) => void;
}

interface ParsedToken {
  raw: string;
  leading: string;
  word: string;
  trailing: string;
}

function splitTokens(text: string): ParsedToken[] {
  return text.split(/(\s+)/).map((part) => {
    if (!part || /^\s+$/.test(part)) {
      return { raw: part, leading: '', word: '', trailing: '' };
    }
    const match = part.match(/^([("'«„]*)(.*?)([.,!?…;:'"»”)]*)$/);
    if (!match) {
      return { raw: part, leading: '', word: part, trailing: '' };
    }
    return {
      raw: part,
      leading: match[1] || '',
      word: match[2] || '',
      trailing: match[3] || '',
    };
  });
}

export const InteractiveSloveneText: React.FC<InteractiveSloveneTextProps> = ({
  text,
  onPlayWord,
  mode = 'full',
  className = '',
  savedWords,
  onBookmarkWord,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  const tokens = useMemo(() => splitTokens(text), [text]);
  const activeIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx;

  return (
    <span className={className} lang="sl">
      {tokens.map((tok, idx) => {
        if (!tok.word) {
          return <React.Fragment key={idx}>{tok.raw}</React.Fragment>;
        }

        const entry = lookupSloveneWord(tok.word);
        if (!entry) {
          return <React.Fragment key={idx}>{tok.raw}</React.Fragment>;
        }

        const isOpen = activeIdx === idx;
        const cleanKey = tok.word.toLowerCase();
        const isSaved = !!savedWords?.[cleanKey];

        return (
          <React.Fragment key={idx}>
            {tok.leading}
            <span
              className="relative inline-block"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
            >
              {mode === 'full' ? (
                <span
                  role="button"
                  tabIndex={0}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPinnedIdx((cur) => (cur === idx ? null : idx));
                    onPlayWord?.(tok.word);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPinnedIdx((cur) => (cur === idx ? null : idx));
                      onPlayWord?.(tok.word);
                    }
                  }}
                  className={`cursor-pointer rounded px-0.5 transition-colors underline decoration-dotted underline-offset-4 ${
                    isOpen
                      ? 'bg-[var(--gold-bg)] text-[var(--gold)] decoration-[var(--gold)]'
                      : isSaved
                      ? 'decoration-[var(--ok)]/75 hover:bg-[var(--gold-bg)]'
                      : 'decoration-[var(--gold)]/45 hover:bg-[var(--gold-bg)] hover:decoration-[var(--gold)]'
                  }`}
                >
                  {tok.word}
                </span>
              ) : (
                <span
                  className={`rounded px-0.5 transition-colors underline decoration-dotted underline-offset-4 ${
                    isOpen
                      ? 'bg-[var(--gold-bg)] decoration-[var(--gold)]'
                      : 'decoration-[var(--gold)]/35 hover:bg-[var(--gold-bg)] hover:decoration-[var(--gold)]'
                  }`}
                >
                  {tok.word}
                </span>
              )}

              {isOpen && (
                <span
                  role="tooltip"
                  className={`${
                    mode === 'full' && onBookmarkWord ? 'pointer-events-auto' : 'pointer-events-none'
                  } absolute bottom-full left-1/2 z-50 mb-1.5 w-max min-w-[160px] max-w-[260px] -translate-x-1/2 rounded-xl border border-[var(--gold)]/60 bg-[#1a0d30] px-3 py-2 text-left text-xs text-[#f5efe6] shadow-xl`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#ffd67a]">{tok.word}</span>
                    {mode === 'full' && onBookmarkWord && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookmarkWord(tok.word, entry);
                        }}
                        className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                          isSaved
                            ? 'bg-[#204c39] text-[#63cf91]'
                            : 'bg-[#2f1c4d] text-[#ffd67a] hover:bg-[#3f2568]'
                        }`}
                      >
                        {isSaved ? <Check className="h-2.5 w-2.5" /> : <Bookmark className="h-2.5 w-2.5" />}
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    )}
                  </span>
                  <span className="mt-0.5 block font-medium text-[#fffaf2]">{entry.en}</span>
                  {(entry.base || entry.pos) && (
                    <span className="mt-1 block text-[10px] text-[#cbbdd9]">
                      {entry.base ? `Base: ${entry.base}` : ''}
                      {entry.base && entry.pos ? ' · ' : ''}
                      {entry.pos || ''}
                    </span>
                  )}
                </span>
              )}
            </span>
            {tok.trailing}
          </React.Fragment>
        );
      })}
    </span>
  );
};
