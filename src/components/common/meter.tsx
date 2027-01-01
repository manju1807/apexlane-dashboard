import { cn } from '@/lib/utils';

interface MeterProps {
  /** From 0 to 100. */
  share: number;
  className?: string;
}

/** Repeats a number shown next to it, so screen readers skip it. */
export function Meter({ share, className }: MeterProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block h-1.5 overflow-hidden rounded-full bg-(--tone-soft) xl:h-1',
        className
      )}
    >
      <span
        className="block h-full animate-progress-in rounded-full bg-(--tone)"
        style={{ width: `${Math.min(100, Math.max(0, share))}%` }}
      />
    </span>
  );
}
