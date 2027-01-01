'use client';

import { animate } from 'animejs';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';

const formatWhole = (value: number): string => String(Math.round(value));

interface NumberTickerProps {
  value: number;
  /** Must be a stable function: the number counts up again when it changes. */
  format?: (value: number) => string;
  suffix?: string;
  className?: string;
}

/** Magic UI's NumberTicker, driven by anime.js instead of the Motion library. */
export function NumberTicker({
  value,
  format = formatWhole,
  suffix = '',
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    const show = (next: number) => {
      shown.current = next;
      if (ref.current) {
        ref.current.textContent = `${format(next)}${suffix}`;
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
  }, [value, format, suffix]);

  return (
    <span className={className}>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {format(0)}
        {suffix}
      </span>
    </span>
  );
}
