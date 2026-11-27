import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'pointer' | 'card'>('default');
  const modeRef = useRef<'default' | 'pointer' | 'card'>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer || motionQuery.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;
      let nextMode: 'default' | 'pointer' | 'card' = 'default';
      if (target.closest('a, button, input, textarea, select, [role="button"]')) {
        nextMode = 'pointer';
      } else if (target.closest('[data-cursor="card"]')) {
        nextMode = 'card';
      }
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const ringSize =
    mode === 'pointer' ? 'h-12 w-12 border-[#00ffcc]/60' : mode === 'card' ? 'h-14 w-14 border-[#00d4ff]/50 bg-[#00d4ff]/5' : 'h-9 w-9 border-[#00d4ff]/40';
  const dotSize = mode === 'pointer' ? 'h-1.5 w-1.5 bg-[#00ffcc]' : 'h-2.5 w-2.5 bg-[#00d4ff]';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full transition-[width,height,background-color] duration-200 ${dotSize}`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-200 ${ringSize}`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  );
};
