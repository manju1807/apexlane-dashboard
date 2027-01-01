'use client';

import { animate } from 'animejs';
import { useEffect, useId, useRef } from 'react';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';

// 270 degrees of a circle, open at the bottom.
const ARC = 'M 43.4 156.6 A 80 80 0 1 1 156.6 156.6';
const DASHES = '9 5';

interface CompletionGaugeProps {
  percent: number;
  label: string;
}

export function CompletionGauge({ percent, label }: CompletionGaugeProps) {
  const id = useId();
  const arcRef = useRef<SVGPathElement>(null);
  const share = percent / 100;

  useEffect(() => {
    if (!arcRef.current || prefersReducedMotion()) {
      return;
    }
    const animation = animate(arcRef.current, {
      strokeDashoffset: [share, 0],
      duration: 1400,
      ease: 'inOutCubic',
    });
    return () => {
      animation.revert();
    };
  }, [share]);

  return (
    <div className="relative mx-auto w-full max-w-44 min-w-0 xl:max-w-38">
      <svg viewBox="0 0 200 180" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="var(--color-brand)" />
            <stop offset="1" stopColor="var(--color-brand-end)" />
          </linearGradient>
          {/* The mask draws the arc; the dashes under it stay still. */}
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse">
            <path
              ref={arcRef}
              d={ARC}
              stroke="white"
              strokeWidth="24"
              pathLength={1}
              strokeDasharray={`${share} 2`}
            />
          </mask>
        </defs>
        <path
          d={ARC}
          stroke="var(--color-brand)"
          strokeOpacity="0.15"
          strokeWidth="18"
          strokeDasharray={DASHES}
        />
        <path
          d={ARC}
          stroke={`url(#${id}-fill)`}
          strokeWidth="18"
          strokeDasharray={DASHES}
          mask={`url(#${id}-mask)`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
        <span className="text-xs text-muted-foreground">{label}</span>
        <NumberTicker
          value={percent}
          suffix="%"
          className="text-2xl font-semibold xl:text-xl"
        />
      </div>
    </div>
  );
}
