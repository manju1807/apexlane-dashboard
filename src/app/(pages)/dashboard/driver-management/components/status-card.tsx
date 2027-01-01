import {
  BatteryLow,
  Clock,
  type LucideIcon,
  ShieldAlert,
  Signal,
  Truck,
  UserRoundX,
} from 'lucide-react';
import { IconTile } from '@/components/common/icon-tile';
import type { Tone } from '@/components/common/tone';
import { Card } from '@/components/ui/card';
import type { EnhancedDriver, OverviewMetrics } from '@/types';

interface StatusCardsProps {
  overviewMetrics: OverviewMetrics;
  drivers: EnhancedDriver[];
}

interface StatusGroup {
  title: string;
  metrics: { icon: LucideIcon; tone: Tone; label: string; value: number }[];
}

export function StatusCards({ overviewMetrics, drivers }: StatusCardsProps) {
  const { criticalIssues, licenseAlerts } = overviewMetrics;
  const assigned = drivers.filter((driver) => driver.currentVehicle).length;

  const groups: StatusGroup[] = [
    {
      title: 'Phone',
      metrics: [
        {
          icon: BatteryLow,
          tone: 'warning',
          label: 'Low battery',
          value: criticalIssues.lowBattery,
        },
        {
          icon: Signal,
          tone: 'warning',
          label: 'Poor signal',
          value: criticalIssues.poorSignal,
        },
      ],
    },
    {
      title: 'Licence',
      metrics: [
        {
          icon: ShieldAlert,
          tone: 'destructive',
          label: 'Expired',
          value: licenseAlerts.expired,
        },
        {
          icon: Clock,
          tone: 'warning',
          label: 'Expiring soon',
          value: licenseAlerts.expiringSoon,
        },
      ],
    },
    {
      title: 'Vehicle',
      metrics: [
        { icon: Truck, tone: 'primary', label: 'Assigned', value: assigned },
        {
          icon: UserRoundX,
          tone: 'info',
          label: 'Unassigned',
          value: drivers.length - assigned,
        },
      ],
    },
  ];

  return (
    <div className="reveal grid gap-3 md:grid-cols-3 short:gap-2">
      {groups.map(({ title, metrics }) => (
        <Card
          key={title}
          className="gap-x-4 gap-y-2 px-4 py-3.5 xl:grid xl:grid-cols-2 xl:gap-y-1 xl:px-3.5 xl:py-2.5 short:py-1.5"
        >
          <h3 className="text-[13px] font-semibold xl:col-span-2">{title}</h3>
          {metrics.map(({ icon, tone, label, value }) => (
            <p key={label} className="flex items-center gap-3 text-[13px]">
              <IconTile
                icon={icon}
                tone={tone}
                size="sm"
                className="md:hidden"
              />
              <span>{label}</span>
              <span className="ml-auto font-medium tabular-nums">{value}</span>
            </p>
          ))}
        </Card>
      ))}
    </div>
  );
}
