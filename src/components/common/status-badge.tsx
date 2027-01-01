import { Badge } from '@/components/ui/badge';

// Text mixes each theme colour with the foreground to stay readable on its tint.
const GREEN =
  'bg-success-100 text-[color-mix(in_srgb,var(--color-success-900)_60%,black)] dark:bg-success-500/20 dark:text-success-300';
const CYAN =
  'bg-info-100 text-[color-mix(in_srgb,var(--color-info-900)_60%,black)] dark:bg-info-500/20 dark:text-info-300';
const PURPLE =
  'bg-primary-100 text-primary-900 dark:bg-primary-500/20 dark:text-primary-300';
const AMBER =
  'bg-warning-100 text-[color-mix(in_srgb,var(--color-warning-900)_60%,black)] dark:bg-warning-500/20 dark:text-warning-300';
const RED =
  'bg-destructive-100 text-[color-mix(in_srgb,var(--color-destructive-900)_80%,black)] dark:bg-destructive-500/20 dark:text-destructive-300';
const GRAY =
  'bg-secondary-100 text-secondary-900 dark:bg-secondary-500/20 dark:text-secondary-200';

const STATUS_COLORS = {
  Available: GREEN,
  Completed: GREEN,
  Valid: GREEN,
  Active: CYAN,
  'In Progress': CYAN,
  'On Trip': CYAN,
  Fuel: PURPLE,
  Delayed: AMBER,
  'Expiring Soon': AMBER,
  'Extended Idle Time': AMBER,
  Maintenance: AMBER,
  Expired: RED,
  Speeding: RED,
  'Speed Violation': RED,
  Idle: GRAY,
  Offline: GRAY,
  Scheduled: PURPLE,
};

export type Status = keyof typeof STATUS_COLORS;

export function StatusBadge({ status }: { status: Status }) {
  return <Badge className={STATUS_COLORS[status]}>{status}</Badge>;
}
