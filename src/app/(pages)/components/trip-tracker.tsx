import { Clock, Navigation, TriangleAlert } from 'lucide-react';
import { IconTile } from '@/components/common/icon-tile';
import { NumberTicker } from '@/components/magicui/number-ticker';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { DashboardStats } from '@/services';
import { CompletionGauge } from './completion-gauge';

interface TripsTrackerProps {
  trips: DashboardStats['trips'];
}

export default function TripsTracker({ trips }: TripsTrackerProps) {
  const stats = [
    {
      title: 'In Progress',
      value: trips.inProgress,
      icon: Navigation,
      tone: 'info',
    },
    {
      title: 'Scheduled',
      value: trips.scheduled,
      icon: Clock,
      tone: 'primary',
    },
    {
      title: 'Delayed',
      value: trips.delayed,
      icon: TriangleAlert,
      tone: 'warning',
    },
  ] as const;
  const completedPercent =
    trips.total > 0 ? Math.round((trips.completed / trips.total) * 100) : 0;

  return (
    <Card>
      <CardHeader className="gap-1">
        <CardTitle>Trips Tracker</CardTitle>
        <CardDescription>Progress of every trip</CardDescription>
      </CardHeader>
      <CardContent className="grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-5">
        <div className="space-y-6 sm:col-span-2">
          <div>
            <p className="text-4xl font-semibold">
              <NumberTicker value={trips.total} />
            </p>
            <p className="text-sm text-muted-foreground">Total Trips</p>
          </div>
          <dl className="space-y-4">
            {stats.map(({ title, value, icon, tone }) => (
              <div key={title} className="flex items-center gap-4">
                <IconTile icon={icon} tone={tone} />
                <div>
                  <dt className="text-sm font-medium">{title}</dt>
                  <dd className="text-xs text-muted-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="sm:col-span-3">
          <CompletionGauge percent={completedPercent} label="Completed Trips" />
        </div>
      </CardContent>
    </Card>
  );
}
