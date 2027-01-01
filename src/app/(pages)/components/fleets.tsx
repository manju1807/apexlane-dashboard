import { CircleCheck, Navigation, Truck } from 'lucide-react';
import { IconTile } from '@/components/common/icon-tile';
import { NumberTicker } from '@/components/magicui/number-ticker';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { DashboardStats } from '@/services';
import { WeekBars } from './lazy-charts';

interface FleetStatsCardProps {
  vehicles: DashboardStats['vehicles'];
}

export default function FleetStatsCard({ vehicles }: FleetStatsCardProps) {
  const stats = [
    {
      title: 'Total',
      value: vehicles.total,
      icon: Truck,
      tone: 'primary',
      bar: '',
    },
    {
      title: 'Available',
      value: vehicles.available,
      icon: CircleCheck,
      tone: 'success',
      bar: '[&>[data-slot=progress-indicator]]:bg-success-500',
    },
    {
      title: 'On Trip',
      value: vehicles.onTrip,
      icon: Navigation,
      tone: 'info',
      bar: '[&>[data-slot=progress-indicator]]:bg-info-500',
    },
  ] as const;

  return (
    <Card>
      <CardHeader className="gap-1">
        <CardTitle>Fleets Data</CardTitle>
        <CardDescription>Vehicle data and efficiency</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <div className="grid flex-1 grid-cols-1 items-center gap-4 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <p className="text-4xl font-semibold">
              <NumberTicker value={vehicles.maintenance} />
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Services done in the last 7 days
            </p>
          </div>
          <div className="h-48 sm:col-span-3" aria-hidden="true">
            <WeekBars />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 rounded-md border p-4 sm:grid-cols-3">
          {stats.map(({ title, value, icon, tone, bar }) => (
            <div key={title} className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <IconTile icon={icon} tone={tone} size="sm" />
                {title}
              </div>
              <p className="text-2xl font-semibold">
                <NumberTicker value={value} />
              </p>
              <Progress
                value={(value / vehicles.total) * 100}
                aria-label={`${title}: ${value} of ${vehicles.total} vehicles`}
                className={bar}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
