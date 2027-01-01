import {
  BatteryMedium,
  Clock,
  type LucideIcon,
  Signal,
  Smartphone,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { ClientOnly } from '@/components/common/client-only';
import { Avatar } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import type { LngLat } from '@/components/features/live-map/arc';
import { cn } from '@/lib/utils';
import type { RouteRow } from '@/services/fleet';
import type { Driver, GpsData } from '@/types';
import { formatDate } from '@/utils/formatDate';

const LOW_BATTERY = 20;

export interface TrackedDriver extends Driver {
  gps?: GpsData;
  /** The route of the trip in progress. */
  route?: RouteRow;
  position?: LngLat;
  /** From the start of the route to the vehicle. */
  line?: LngLat[];
}

export const isOnline = ({ gps }: TrackedDriver): boolean =>
  (gps?.signal_strength ?? 0) > 0;

const getSignalText = (strength: number): string => {
  if (strength > 3) {
    return 'Excellent';
  }
  if (strength > 2) {
    return 'Good';
  }
  return strength > 0 ? 'Poor' : 'No signal';
};

interface FactProps {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: ReactNode;
}

function Fact({ icon: Icon, label, className, children }: FactProps) {
  return (
    <span className={cn('flex items-center gap-1', className)}>
      <Icon className="size-3.5 shrink-0" />
      <span className="sr-only">{label}:</span>
      {children}
    </span>
  );
}

interface DriverCardProps {
  driver: TrackedDriver;
  isSelected: boolean;
  onSelect: () => void;
}

export function DriverCard({ driver, isSelected, onSelect }: DriverCardProps) {
  const { gps, route } = driver;
  const battery = gps?.battery_level ?? 0;
  const warning = isSelected
    ? undefined
    : 'text-destructive-900 dark:text-destructive-300';

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={cn(
        'grid w-full gap-1.5 rounded-lg border px-2.5 py-2.5 text-left text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:py-2',
        isSelected
          ? // Darker than the brand, because the small text needs the contrast.
            'border-transparent bg-[color-mix(in_srgb,var(--color-brand)_86%,black)] text-brand-foreground shadow-brand'
          : 'hover:bg-accent'
      )}
    >
      <span className="flex items-center justify-between gap-1.5">
        <span className="flex min-w-0 items-center gap-2.5 font-medium">
          <Avatar name={driver.fullname} />
          <span className="truncate">{driver.fullname}</span>
        </span>
        {route ? (
          <Plate number={route.vehicle} className="text-[11px]/3.75" />
        ) : (
          <span
            className={cn(
              'shrink-0 text-xs',
              !isSelected && 'text-muted-foreground'
            )}
          >
            No trip
          </span>
        )}
      </span>
      <span
        className={cn(
          'flex flex-wrap gap-x-2.5 gap-y-1 text-[11px]/4 whitespace-nowrap',
          !isSelected && 'text-muted-foreground'
        )}
      >
        <Fact
          icon={Signal}
          label="Signal"
          className={isOnline(driver) ? undefined : warning}
        >
          {getSignalText(gps?.signal_strength ?? 0)}
        </Fact>
        <Fact
          icon={BatteryMedium}
          label="Battery"
          className={battery <= LOW_BATTERY ? warning : undefined}
        >
          {battery}%
        </Fact>
        <Fact icon={Clock} label="Last update">
          <ClientOnly>{formatDate(gps?.timestamp, 'HH:mm')}</ClientOnly>
        </Fact>
        <Fact icon={Smartphone} label="Phone system">
          {gps?.os_version ?? 'Unknown'}
        </Fact>
      </span>
    </button>
  );
}
