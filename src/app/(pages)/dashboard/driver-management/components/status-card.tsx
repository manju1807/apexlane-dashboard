import {
  BatteryLow,
  Clock,
  type LucideIcon,
  ShieldAlert,
  Signal,
  Truck,
  UserRoundX,
} from 'lucide-react';
import { IconTile, type Tone } from '@/components/common/icon-tile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
      title: 'Device Status',
      metrics: [
        {
          icon: BatteryLow,
          tone: 'warning',
          label: 'Low Battery',
          value: criticalIssues.lowBattery,
        },
        {
          icon: Signal,
          tone: 'warning',
          label: 'Poor Signal',
          value: criticalIssues.poorSignal,
        },
      ],
    },
    {
      title: 'License Status',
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
          label: 'Expiring Soon',
          value: licenseAlerts.expiringSoon,
        },
      ],
    },
    {
      title: 'Vehicle Assignment',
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
    <div className="@container">
      <div className="reveal grid grid-cols-1 gap-4 @2xl:grid-cols-3">
        {groups.map(({ title, metrics }) => (
          <Card key={title} className="py-4">
            <CardHeader className="px-4">
              <CardTitle className="text-sm">{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 px-4">
              {metrics.map(({ icon, tone, label, value }) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <IconTile icon={icon} tone={tone} size="sm" />
                  <span>{label}</span>
                  <span className="ml-auto font-medium tabular-nums">
                    {value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
