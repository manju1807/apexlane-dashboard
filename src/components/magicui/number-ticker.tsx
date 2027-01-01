'use client';

import { animate } from 'animejs';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';

interface NumberTickerProps {
  value: number;
  suffix?: string;
  className?: string;
}

/** Magic UI's NumberTicker, driven by anime.js instead of the Motion library. */
export function NumberTicker({
  value,
  suffix = '',
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    const show = (next: number) => {
      shown.current = next;
      if (ref.current) {
        ref.current.textContent = `${Math.round(next)}${suffix}`;
      }
    };
    if (prefersReducedMotion()) {
      show(value);
      return;
    }
    const counter = { value: shown.current };
    const animation = animate(counter, {
      value,
      duration: 1000,
      ease: 'outExpo',
      onUpdate: () => show(counter.value),
      onComplete: () => show(value),
    });
    return () => {
      animation.cancel();
    };
  }, [value, suffix]);

  return (
    <span className={className}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        0{suffix}
      </span>
    </span>
  );
}
