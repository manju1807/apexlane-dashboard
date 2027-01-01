import { Plate } from '@/components/common/plate';
import { ScoreRing } from '@/components/common/score-ring';
import { StatusBadge } from '@/components/common/status-badge';
import { Card } from '@/components/ui/card';
import type { EnhancedDriver } from '@/types';
import { getDocumentsStatus } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';
import { getInitials } from '@/utils/getInitials';
import { DRIVER_STATUS_LABELS } from './columns-def';

const RECENT_ACTIVITY_LIMIT = 3;

const getSafetyTone = (rating: number) => {
  if (rating >= 90) {
    return 'success';
  }
  return rating >= 80 ? 'info' : 'warning';
};

interface DriverPanelProps {
  driver: EnhancedDriver;
}

function LicenceCard({ driver }: DriverPanelProps) {
  const licence = getDocumentsStatus([driver.license_expiry]);

  return (
    <div className="flex aspect-[1.7] max-w-85 flex-col justify-between rounded-xl bg-linear-130 from-brand from-40% to-brand-end px-3.5 py-3 text-[13px] text-brand-foreground shadow-brand">
      <p className="flex justify-between gap-2">
        <span>Driving licence</span>
        <span className="truncate">{driver.state}</span>
      </p>
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-13 w-11 shrink-0 items-center justify-center rounded-sm bg-white text-lg font-medium text-primary-900 xl:max-[1399px]:hidden"
        >
          {getInitials(driver.fullname)}
        </span>
        <div className="min-w-0">
          <h2 className="text-base/5 font-medium">{driver.fullname}</h2>
          <p className="truncate tracking-wider">
            {driver.license_number || '—'}
          </p>
        </div>
      </div>
      <p className="flex items-center justify-between gap-2">
        <span>
          Valid until {formatDate(driver.license_expiry, 'd MMM yyyy')}
        </span>
        {licence !== 'Valid' && (
          <span className="rounded-sm bg-white px-1.5 text-xs/5 font-semibold text-destructive-900">
            {licence === 'Expired' ? 'Expired' : 'Ends soon'}
          </span>
        )}
      </p>
    </div>
  );
}

function RecentActivity({ driver }: DriverPanelProps) {
  const activity = driver.recentActivity.slice(0, RECENT_ACTIVITY_LIMIT);

  return (
    <section className="break-inside-avoid">
      <h3 className="text-sm font-semibold">Recent activity</h3>
      {activity.length === 0 ? (
        <p className="text-sm text-muted-foreground">No recent activity.</p>
      ) : (
        <ol className="mt-2 ml-1.5 text-[13px]/4.5">
          {activity.map(({ type, id, timestamp, description }) => (
            <li
              key={`${type}-${id}-${timestamp}`}
              className="relative border-l-3 border-brand pb-2.5 pl-5 last:border-transparent last:pb-0 short:nth-2:border-transparent short:nth-2:pb-0 short:nth-3:hidden"
            >
              <span className="absolute top-0 -left-2 size-3.25 rounded-full border-3 border-brand bg-card" />
              {description}
              <span className="block text-xs text-muted-foreground">
                {formatDate(timestamp, 'd MMM yyyy, HH:mm')}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function DriverPanel({ driver }: DriverPanelProps) {
  const { safetyMetrics, tripMetrics, timeManagement } = driver.metrics;

  return (
    <Card className="p-5 xl:p-4 short:py-3">
      <p role="status" className="sr-only">
        Showing {driver.fullname}
      </p>
      {/* The key makes the details enter again for each driver. */}
      <div key={driver.id} className="reveal gap-6 md:max-xl:columns-2">
        <LicenceCard driver={driver} />
        <div className="flex items-center justify-between border-b py-2.5">
          <StatusBadge status={DRIVER_STATUS_LABELS[driver.status]} />
          {driver.currentVehicle ? (
            <Plate number={driver.currentVehicle.vehicle_number} />
          ) : (
            <span className="text-sm text-muted-foreground">No vehicle</span>
          )}
        </div>
        <div className="mb-3 grid break-inside-avoid grid-cols-3 gap-2 border-b py-3 md:max-xl:border-0 md:max-xl:pt-0 short:mb-2 short:py-2">
          <ScoreRing
            label="Safety"
            value={safetyMetrics.safetyRating}
            tone={getSafetyTone(safetyMetrics.safetyRating)}
          />
          <ScoreRing
            label="On time"
            value={tripMetrics.onTimeRate}
            tone={tripMetrics.onTimeRate === 0 ? 'destructive' : 'primary'}
          />
          <ScoreRing
            label="Breaks"
            value={timeManagement.breakTimeCompliance}
            tone="info"
          />
        </div>
        <RecentActivity driver={driver} />
      </div>
    </Card>
  );
}
