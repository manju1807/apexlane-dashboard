import { IdCard, type LucideIcon, MapPin, Truck } from 'lucide-react';
import { StatusBadge } from '@/components/common/status-badge';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { EnhancedDriver } from '@/types';
import { DATE_TIME, formatDate } from '@/utils/formatDate';
import { getInitials } from '@/utils/getInitials';
import { DRIVER_STATUS_LABELS } from './columns-def';

const RECENT_ACTIVITY_LIMIT = 4;

interface DetailRowProps {
  icon: LucideIcon;
  label: string;
  value?: string;
}

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <dt>{label}</dt>
      <dd className="ml-auto text-right font-medium">{value || '—'}</dd>
    </div>
  );
}

export function DriverPanel({ driver }: { driver: EnhancedDriver }) {
  const { metrics } = driver;
  const { onTimeRate } = metrics.tripMetrics;
  const scores = [
    { label: 'Safety', value: `${metrics.safetyMetrics.safetyRating}%` },
    { label: 'On time', value: onTimeRate === null ? 'N/A' : `${onTimeRate}%` },
    {
      label: 'Breaks',
      value: `${metrics.timeManagement.breakTimeCompliance}%`,
    },
  ];

  return (
    <Card className="px-6">
      {/* The key makes the details enter again for each driver. */}
      <div key={driver.id} className="reveal space-y-6">
        <div className="flex flex-col items-center gap-3">
          <div
            aria-hidden="true"
            className="flex size-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-semibold text-primary-900 dark:bg-primary-500/20 dark:text-primary-300"
          >
            {getInitials(driver.fullname)}
          </div>
          <h2 className="text-lg font-semibold">{driver.fullname}</h2>
          <StatusBadge status={DRIVER_STATUS_LABELS[driver.status]} />
        </div>
        <Separator />
        <section className="space-y-4">
          <h3 className="text-sm font-semibold">Performance Overview</h3>
          <dl className="grid grid-cols-3 gap-2 text-center">
            {scores.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="order-last text-xs text-muted-foreground">
                  {label}
                </dt>
                <dd className="text-xl font-semibold text-primary-600 dark:text-primary-300">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="space-y-4">
          <h3 className="text-sm font-semibold">Current Status</h3>
          <dl className="space-y-4">
            <DetailRow
              icon={Truck}
              label="Current Vehicle"
              value={driver.currentVehicle?.vehicle_number ?? 'Unassigned'}
            />
            <DetailRow icon={MapPin} label="Region" value={driver.state} />
            <DetailRow
              icon={IdCard}
              label="License"
              value={driver.license_number}
            />
          </dl>
        </section>
        <section className="space-y-4">
          <h3 className="text-sm font-semibold">Recent Activity</h3>
          {driver.recentActivity.length === 0 ? (
            <p className="text-sm text-muted-foreground">No recent activity.</p>
          ) : (
            <ul className="space-y-4">
              {driver.recentActivity
                .slice(0, RECENT_ACTIVITY_LIMIT)
                .map((activity) => (
                  <li
                    key={`${activity.type}-${activity.id}-${activity.timestamp}`}
                    className="border-l-2 border-brand pl-3"
                  >
                    <p className="text-sm">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(activity.timestamp, DATE_TIME)}
                    </p>
                  </li>
                ))}
            </ul>
          )}
        </section>
      </div>
    </Card>
  );
}
