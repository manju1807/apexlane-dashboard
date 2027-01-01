import { cn } from '@/lib/utils';
import { TONE_CLASSES, type Tone } from './tone';

interface ScoreRingProps {
  label: string;
  /** From 0 to 100, or null when there is nothing to score yet. */
  value: number | null;
  tone: Tone;
}

export function ScoreRing({ label, value, tone }: ScoreRingProps) {
  const text = value === null ? 'N/A' : `${Math.round(value)}%`;

  return (
    <div
      className={cn(
        'text-center text-[13px] text-muted-foreground',
        TONE_CLASSES[tone]
      )}
    >
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label={`${label} ${text}`}
        fill="none"
        strokeWidth="7"
        className="mx-auto mb-1 w-15"
      >
        <circle cx="32" cy="32" r="27" className="stroke-(--tone-soft)" />
        {Boolean(value) && (
          <circle
            cx="32"
            cy="32"
            r="27"
            pathLength="100"
            strokeDasharray={`${value} 100`}
            strokeLinecap="round"
            transform="rotate(-90 32 32)"
            className="stroke-(--tone)"
          />
        )}
        <text
          x="32"
          y="36.5"
          textAnchor="middle"
          strokeWidth="0"
          className="fill-foreground text-sm font-semibold"
        >
          {text}
        </text>
      </svg>
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
