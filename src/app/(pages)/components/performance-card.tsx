import { Navigation, UserRound } from 'lucide-react';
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

interface PerformanceCardProps {
  trips: DashboardStats['trips'];
  availableDrivers: number;
}

export default function PerformanceCard({
  trips,
  availableDrivers,
}: PerformanceCardProps) {
  const total = trips.inProgress + availableDrivers;
  const tripShare = total > 0 ? (trips.inProgress / total) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardDescription>Performance Overview</CardDescription>
        <CardTitle className="text-xl">
          {trips.delayed} delayed {trips.delayed === 1 ? 'trip' : 'trips'}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-medium">
              <IconTile icon={Navigation} tone="info" size="sm" />
              Trips
            </div>
            <p className="text-2xl font-semibold">
              <NumberTicker value={trips.inProgress} />
            </p>
            <p className="text-xs text-muted-foreground">in progress</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground">
            <span className="h-6 w-px bg-border" />
            vs
            <span className="h-6 w-px bg-border" />
          </div>
          <div className="space-y-2 text-right">
            <div className="flex flex-row-reverse items-center gap-2 font-medium">
              <IconTile icon={UserRound} size="sm" />
              Drivers
            </div>
            <p className="text-2xl font-semibold">
              <NumberTicker value={availableDrivers} />
            </p>
            <p className="text-xs text-muted-foreground">available</p>
          </div>
        </div>
        <Progress
          value={tripShare}
          aria-label="Trips in progress compared with available drivers"
          className="bg-brand [&>[data-slot=progress-indicator]]:rounded-none [&>[data-slot=progress-indicator]]:bg-info-400"
        />
      </CardContent>
    </Card>
  );
}
