import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const GREEN = 'bg-green-100 text-green-800';
const BLUE = 'bg-blue-100 text-blue-800';
const AMBER = 'bg-amber-100 text-amber-800';
const RED = 'bg-red-100 text-red-800';
const GRAY = 'bg-gray-100 text-gray-700';

const STATUS_COLORS = {
  Available: GREEN,
  Completed: GREEN,
  Valid: GREEN,
  Active: BLUE,
  'In Progress': BLUE,
  'On Trip': BLUE,
  Delayed: AMBER,
  'Expiring Soon': AMBER,
  Expired: RED,
  Speeding: RED,
  Idle: GRAY,
  Scheduled: GRAY,
};

export type Status = keyof typeof STATUS_COLORS;

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge variant="outline" className={cn('border-0', STATUS_COLORS[status])}>
      {status}
    </Badge>
  );
}
