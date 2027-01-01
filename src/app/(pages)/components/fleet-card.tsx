import { Meter } from '@/components/common/meter';
import { TONE_CLASSES } from '@/components/common/tone';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { DashboardStats } from '@/services';
import { ServiceCosts } from './service-costs';

interface FleetCardProps {
  vehicles: DashboardStats['vehicles'];
}

export function FleetCard({ vehicles }: FleetCardProps) {
  const stats = [
    { title: 'Total', value: vehicles.total, tone: 'primary' },
    { title: 'Available', value: vehicles.available, tone: 'success' },
    { title: 'On trip', value: vehicles.onTrip, tone: 'info' },
  ] as const;

  return (
    <Card className="gap-0 p-5 md:col-span-6 xl:col-span-3 xl:p-4 short:py-3">
      <h2 className="font-semibold">Fleet</h2>
      <ServiceCosts />
      <dl className="grid grid-cols-3 gap-2.5 rounded-lg border p-3 xl:py-2.5">
        {stats.map(({ title, value, tone }) => (
          <div key={title} className={cn('flex flex-col', TONE_CLASSES[tone])}>
            <dt className="text-xs text-muted-foreground">{title}</dt>
            <dd className="text-xl/6 font-semibold">
              <NumberTicker value={value} />
              <Meter
                share={(value / vehicles.total) * 100}
                className="mt-1.5"
              />
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
