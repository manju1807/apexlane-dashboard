import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { TONE_CLASSES, type Tone } from './tone';

const STATUS_TONES = {
  Available: 'success',
  Completed: 'success',
  Valid: 'success',
  Active: 'info',
  'In Progress': 'info',
  'On Trip': 'info',
  Scheduled: 'primary',
  'Expiring Soon': 'warning',
  'Long stop': 'warning',
  Expired: 'destructive',
  Speed: 'destructive',
  Speeding: 'destructive',
  Idle: 'muted',
  Offline: 'muted',
} satisfies Record<string, Tone>;

export type Status = keyof typeof STATUS_TONES;

export function ToneBadge({ tone, label }: { tone: Tone; label: string }) {
  return (
    <Badge
      className={cn(
        'h-6 bg-(--tone-soft) px-2.5 font-semibold text-(--tone-ink)',
        TONE_CLASSES[tone]
      )}
    >
      {label}
    </Badge>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return <ToneBadge tone={STATUS_TONES[status]} label={status} />;
}
