import React, { useEffect, useMemo, useRef, useState } from 'react';
import { type MascotMood, renderMascotSvg } from '../data/mascot';

interface DragonCompanionProps {
  stageObj: { stage?: number; svg: string; sl?: string };
  equippedCosmetic: string;
  size?: number;
  mood?: MascotMood;
  interactive?: boolean;
  trackGaze?: boolean;
  showShadow?: boolean;
  aura?: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
  title?: string;
  ariaLabel?: string;
  className?: string;
}

export const DragonCompanion: React.FC<DragonCompanionProps> = ({
  stageObj,
  equippedCosmetic,
  size = 64,
  mood = 'idle',
  interactive = true,
  trackGaze = true,
  showShadow = true,
  aura = false,
  badge,
  onClick,
  title,
  ariaLabel,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hopping, setHopping] = useState(false);
  const prevMoodRef = useRef<MascotMood>(mood);
  const hopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerHop = () => {
    setHopping(false);
    requestAnimationFrame(() => {
      setHopping(true);
      if (hopTimerRef.current) clearTimeout(hopTimerRef.current);
      hopTimerRef.current = setTimeout(() => setHopping(false), 560);
    });
  };

  useEffect(() => {
    return () => {
      if (hopTimerRef.current) clearTimeout(hopTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (mood !== prevMoodRef.current) {
      if (mood === 'celebrate' || mood === 'happy') {
        triggerHop();
      }
      prevMoodRef.current = mood;
    }
  }, [mood]);

  useEffect(() => {
    if (!trackGaze) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = hostRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 1) return;
        const strength = Math.min(1, dist / 240);
        const nx = Math.round(((dx / dist) * 1.55 * strength) * 10) / 10;
        const ny = Math.round(((dy / dist) * 1.25 * strength) * 10) / 10;
        setLook((prev) => (prev.x === nx && prev.y === ny ? prev : { x: nx, y: ny }));
      });
    };

    const handleLeave = () => setLook({ x: 0, y: 0 });

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handleLeave);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', handleLeave);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [trackGaze]);

  const svgHtml = useMemo(
    () => renderMascotSvg(stageObj, equippedCosmetic, size, mood, trackGaze ? look : undefined),
    [stageObj, equippedCosmetic, size, mood, trackGaze, look]
  );

  const stageNum = stageObj.stage || 1;
  const auraClass = aura
    ? stageNum >= 12
      ? 'bg-[radial-gradient(circle,rgba(255,214,122,0.34)_0%,rgba(212,82,28,0.18)_46%,transparent_72%)]'
      : stageNum >= 7
      ? 'bg-[radial-gradient(circle,rgba(167,139,250,0.28)_0%,rgba(230,180,76,0.14)_48%,transparent_72%)]'
      : 'bg-[radial-gradient(circle,rgba(230,180,76,0.22)_0%,rgba(212,82,28,0.1)_48%,transparent_72%)]'
    : '';

  const sprite = (
    <div ref={hostRef} className={`relative inline-flex flex-col items-center select-none ${hopping ? 'mascot-hop' : ''}`}>
      {aura && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-2.5 rounded-full blur-md ${auraClass}`}
        />
      )}
      <span
        className="mascot-unboxed relative z-10 block leading-none"
        dangerouslySetInnerHTML={{ __html: svgHtml }}
      />
      {showShadow && (
        <span
          aria-hidden="true"
          className="pointer-events-none relative z-0 -mt-1 block h-2 w-[62%] rounded-full bg-black/45 blur-[4px]"
        />
      )}
      {badge}
    </div>
  );

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={() => {
          triggerHop();
          onClick();
        }}
        title={title}
        aria-label={ariaLabel || title || 'Interact with Triglavček'}
        className={`group relative inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 transition-transform duration-200 hover:scale-[1.06] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${className}`}
      >
        {sprite}
      </button>
    );
  }

  return (
    <div
      onClick={interactive ? triggerHop : undefined}
      title={title}
      className={`relative inline-flex shrink-0 items-center justify-center ${
        interactive ? 'cursor-pointer transition-transform duration-200 hover:scale-[1.04]' : ''
      } ${className}`}
    >
      {sprite}
    </div>
  );
};
