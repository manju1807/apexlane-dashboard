import {
  BatteryMedium,
  Clock,
  Gauge,
  type LucideIcon,
  MapPin,
  Signal,
  Smartphone,
  UserRound,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Driver, GpsData } from '@/types';
import { formatDate } from '@/utils/formatDate';

export interface TrackedDriver extends Driver {
  gps?: GpsData;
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

const getBatteryColor = (level: number): string => {
  if (level > 60) {
    return 'text-success-500';
  }
  return level > 20 ? 'text-warning-500' : 'text-destructive-500';
};

interface FactProps {
  icon: LucideIcon;
  label: string;
  iconColor?: string;
  children: ReactNode;
}

function Fact({ icon: Icon, label, iconColor, children }: FactProps) {
  return (
    <span className="flex items-center gap-2">
      <Icon className={cn('size-4 shrink-0', iconColor)} />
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
  const { gps } = driver;
  const battery = gps?.battery_level ?? 0;
  const signalColor = isOnline(driver)
    ? 'text-success-500'
    : 'text-destructive-500';

  return (
    <Card
      className={cn(
        'p-0 transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover',
        isSelected &&
          'border-transparent bg-linear-to-r from-brand to-brand-end text-brand-foreground'
      )}
    >
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={onSelect}
        className="w-full space-y-3 max-lg:scroll-mt-[40svh] rounded-md p-4 text-left text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="flex items-center gap-2 text-base font-medium">
          <span
            className={cn(
              'flex size-8 items-center justify-center rounded-md',
              isSelected
                ? 'bg-white/15'
                : 'bg-primary-100 text-primary-500 dark:bg-primary-500/20 dark:text-primary-300'
            )}
          >
            <UserRound className="size-4" />
          </span>
          {driver.fullname}
        </span>
        {/* On the purple card, coloured icons would be hard to see. */}
        <span className="grid grid-cols-2 gap-2">
          <Fact
            icon={Signal}
            label="Signal"
            iconColor={isSelected ? undefined : signalColor}
          >
            {getSignalText(gps?.signal_strength ?? 0)}
          </Fact>
          <Fact
            icon={BatteryMedium}
            label="Battery"
            iconColor={isSelected ? undefined : getBatteryColor(battery)}
          >
            {battery}%
          </Fact>
          <Fact icon={Smartphone} label="Phone system">
            {gps?.os_version ?? 'Unknown'}
          </Fact>
          <Fact icon={Clock} label="Last update">
            {formatDate(gps?.timestamp, 'hh:mm a')}
          </Fact>
          <Fact icon={MapPin} label="Position">
            {gps?.latitude ? 'Located' : 'No location'}
          </Fact>
          <Fact icon={Gauge} label="Speed">
            {gps?.speed ?? 0} km/h
          </Fact>
        </span>
      </button>
    </Card>
  );
}
