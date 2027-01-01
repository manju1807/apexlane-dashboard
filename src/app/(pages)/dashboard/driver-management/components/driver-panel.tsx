import {
  type LucideIcon,
  Navigation,
  TriangleAlert,
  Wrench,
} from 'lucide-react';
import { ClientOnly } from '@/components/common/client-only';
import { Plate } from '@/components/common/plate';
import { StatusBadge } from '@/components/common/status-badge';
import { TONE_CLASSES, type Tone } from '@/components/common/tone';
import {
  Cover,
  DetailTrigger,
} from '@/components/features/details/detail-parts';
import { DriverDetails } from '@/components/features/details/driver-details';
import {
  DRIVER_PRESENCE,
  DriverScores,
  LicenceStrip,
} from '@/components/features/details/driver-parts';
import { DriverPhoto } from '@/components/features/details/driver-photo';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ActivityType, EnhancedDriver } from '@/types';
import { DRIVER_STATUS_LABELS } from '@/utils/driverStatus';
import { formatDate } from '@/utils/formatDate';

const RECENT_ACTIVITY_LIMIT = 3;

const TRIP_LOOK = { icon: Navigation, tone: 'info' } as const;
const ACTIVITY_LOOKS: Partial<
  Record<ActivityType, { icon: LucideIcon; tone: Tone }>
> = {
  violation: { icon: TriangleAlert, tone: 'destructive' },
  maintenance: { icon: Wrench, tone: 'primary' },
};

interface DriverPanelProps {
  driver: EnhancedDriver;
}

function RecentActivity({ driver }: DriverPanelProps) {
  const activity = driver.recentActivity.slice(0, RECENT_ACTIVITY_LIMIT);

  return (
    <section>
      <h3 className="text-sm font-semibold">Recent activity</h3>
      {activity.length === 0 ? (
        <p className="text-sm text-muted-foreground">No recent activity.</p>
      ) : (
        <ol className="mt-2 text-[13px]/4.5">
          {activity.map(({ type, id, timestamp, description }) => {
            const { icon: Icon, tone } = ACTIVITY_LOOKS[type] ?? TRIP_LOOK;
            return (
              <li
                key={`${type}-${id}-${timestamp}`}
                className="group relative flex gap-2.5 pb-3 last:pb-0 short:nth-3:hidden"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 bottom-0 left-3.5 w-0.5 -translate-x-1/2 bg-border group-last:hidden"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-full bg-(--tone-soft) text-(--tone-ink)',
                    TONE_CLASSES[tone]
                  )}
                >
                  <Icon className="size-3.5" />
                </span>
                <span>
                  {description}
                  <span className="block text-xs text-muted-foreground">
                    <ClientOnly>
                      {formatDate(timestamp, 'd MMM yyyy, HH:mm')}
                    </ClientOnly>
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export function DriverPanel({ driver }: DriverPanelProps) {
  const { currentVehicle, fullname, state, status } = driver;

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <p role="status" className="sr-only">
        Showing {fullname}
      </p>
      <Cover
        className="xl:h-16"
        visual={
          <DriverPhoto name={fullname} presence={DRIVER_PRESENCE[status]} />
        }
        aside={<StatusBadge status={DRIVER_STATUS_LABELS[status]} />}
        action={
          <DetailTrigger
            details={<DriverDetails driver={driver} />}
            className="absolute top-2.5 right-3 rounded-md bg-black/25 px-2.5 py-1 text-xs font-medium text-white hover:bg-black/40"
          >
            Full profile
          </DetailTrigger>
        }
      />
      {/* The key makes the details enter again for each driver. */}
      <div
        key={driver.id}
        className="reveal grid gap-4 p-5 pt-3 md:max-xl:grid-cols-2 md:max-xl:gap-x-8 xl:gap-3.5 xl:p-4 xl:pt-2.5 short:gap-2.5"
      >
        <div className="space-y-3 short:space-y-2">
          <div>
            <h2 className="text-lg/6 font-semibold">{fullname}</h2>
            <div className="mt-0.5 flex items-center justify-between gap-2 text-[13px] text-muted-foreground">
              {state}
              {currentVehicle && (
                <Plate
                  number={currentVehicle.vehicle_number}
                  className="text-[11px]/3.75"
                />
              )}
            </div>
          </div>
          <LicenceStrip driver={driver} />
          <DriverScores driver={driver} />
        </div>
        <RecentActivity driver={driver} />
      </div>
    </Card>
  );
}
