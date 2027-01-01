import { cn } from '@/lib/utils';
import { TONE_CLASSES, type Tone } from './tone';

const DIAL_ARC = 'M10 62A52 52 0 0 1 114 62';
// The limit always sits at 80% of the dial.
const LIMIT_SHARE = 80;
const CLOSE_TO_LIMIT = 0.85;
// Bars share one scale, so routes can be compared.
const BAR_MAX_SPEED = 120;

const getSpeedTone = (speed: number, limit: number): Tone => {
  if (speed > limit) {
    return 'destructive';
  }
  return speed / limit > CLOSE_TO_LIMIT ? 'warning' : 'info';
};

const toBarWidth = (speed: number): string =>
  `${Math.min(100, (speed / BAR_MAX_SPEED) * 100)}%`;

interface SpeedDialProps {
  speed: number;
  limit: number;
}

export function SpeedDial({ speed, limit }: SpeedDialProps) {
  const share = Math.min(100, (speed / limit) * LIMIT_SHARE);

  return (
    <svg
      viewBox="0 0 124 74"
      role="img"
      aria-label={`${speed} of ${limit} km/h`}
      fill="none"
      strokeLinecap="round"
      className={cn(
        'w-full max-w-42 xl:max-w-29.5',
        TONE_CLASSES[getSpeedTone(speed, limit)]
      )}
    >
      <path d={DIAL_ARC} strokeWidth="12" className="stroke-(--tone-soft)" />
      <path
        d={DIAL_ARC}
        pathLength="100"
        strokeDasharray={`${share} 100`}
        strokeWidth="12"
        className="stroke-(--tone)"
      />
      <path
        d="M95.6 37.6L111 26.4"
        strokeWidth="2.5"
        className="stroke-foreground"
      />
      <text
        x="62"
        y="58"
        textAnchor="middle"
        className="fill-foreground text-[25px] font-semibold"
      >
        {speed}
      </text>
      <text
        x="62"
        y="72"
        textAnchor="middle"
        className="fill-muted-foreground text-[9.5px] font-medium"
      >
        limit {limit} km/h
      </text>
    </svg>
  );
}

interface SpeedCellProps {
  /** Null when nothing is moving. */
  speed: number | null;
  limit: number;
}

export function SpeedCell({ speed, limit }: SpeedCellProps) {
  const isOver = speed !== null && speed > limit;

  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="relative h-2.5 w-33 shrink-0 max-md:w-24"
      >
        <span
          className="absolute inset-y-0 left-0 rounded-full border bg-muted"
          style={{ width: toBarWidth(limit) }}
        />
        {speed !== null && (
          <span
            className={cn(
              'absolute inset-y-0 left-0 rounded-full bg-linear-to-r',
              isOver
                ? 'from-destructive-300 to-destructive-500'
                : 'from-info-300 to-info-500'
            )}
            style={{ width: toBarWidth(speed) }}
          />
        )}
        <span
          className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-foreground"
          style={{ left: toBarWidth(limit) }}
        />
      </span>
      <span>
        <span
          className={cn(
            'block',
            isOver &&
              'font-medium text-destructive-900 dark:text-destructive-300'
          )}
        >
          {speed === null ? '—' : `${speed.toFixed(1)} km/h`}
        </span>
        <span className="block text-xs/4 text-muted-foreground">
          limit {limit} km/h
        </span>
      </span>
    </span>
  );
}
