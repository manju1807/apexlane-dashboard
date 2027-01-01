import { CircleCheck, Clock, Navigation } from 'lucide-react';
import { IconTile } from '@/components/common/icon-tile';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { Card } from '@/components/ui/card';
import type { DashboardStats } from '@/services';
import { CompletionGauge } from './completion-gauge';

interface TripTrackerProps {
  trips: DashboardStats['trips'];
}

export function TripTracker({ trips }: TripTrackerProps) {
  const stats = [
    {
      title: 'In progress',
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
      title: 'Completed',
      value: trips.completed,
      icon: CircleCheck,
      tone: 'success',
    },
  ] as const;
  const completedPercent =
    trips.total > 0 ? Math.round((trips.completed / trips.total) * 100) : 0;

  return (
    <Card className="gap-2 p-5 md:col-span-6 xl:col-span-3 xl:p-4 short:py-3">
      <h2 className="font-semibold">Trips tracker</h2>
      <div className="flex flex-1 items-center gap-3">
        <dl className="grid shrink-0 gap-4 xl:gap-2">
          {stats.map(({ title, value, icon, tone }) => (
            <div key={title} className="flex items-center gap-2">
              <IconTile icon={icon} tone={tone} size="sm" />
              <div className="flex flex-col">
                <dt className="order-last text-xs/3.5 text-muted-foreground">
                  {title}
                </dt>
                <dd className="text-[15px]/4.5 font-semibold">
                  <NumberTicker value={value} />
                </dd>
              </div>
            </div>
          ))}
        </dl>
        <CompletionGauge percent={completedPercent} label="Completed" />
      </div>
    </Card>
  );
}
