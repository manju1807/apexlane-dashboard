import { MapPin } from 'lucide-react';
import { type Status, StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { DriverStatus, EnhancedDriver } from '@/types';
import { getInitials } from '@/utils/getInitials';

export const DRIVER_STATUS_LABELS: Record<DriverStatus, Status> = {
  active: 'Active',
  available: 'Available',
  offline: 'Offline',
  'on-trip': 'On Trip',
};

const getSafetyScoreDot = (value: number): string => {
  if (value >= 90) {
    return 'bg-success-500';
  }
  return value >= 70 ? 'bg-warning-500' : 'bg-destructive-500';
};

export const columns: DataTableColumn<EnhancedDriver>[] = [
  { accessorKey: 'id', header: 'ID' },
  {
    accessorKey: 'fullname',
    header: 'Driver Name',
    // The name is how keyboard users select a driver.
    enableHiding: false,
    cell: ({ row: { original } }) => (
      // The click reaches the table row, which selects the driver.
      <Button
        variant="ghost"
        className="-ml-4 hover:bg-transparent dark:hover:bg-transparent"
      >
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-primary-100 text-primary-900 dark:bg-primary-500/20 dark:text-primary-300"
        >
          {getInitials(original.fullname)}
        </span>
        {original.fullname}
      </Button>
    ),
  },
  {
    id: 'status',
    accessorFn: ({ status }) => DRIVER_STATUS_LABELS[status],
    filterFn: 'equalsString',
    header: 'Status',
    cell: ({ row }) => (
      <StatusBadge status={DRIVER_STATUS_LABELS[row.original.status]} />
    ),
  },
  {
    id: 'vehicle',
    accessorFn: ({ currentVehicle }) =>
      currentVehicle?.vehicle_number ?? 'Unassigned',
    header: 'Current Vehicle',
  },
  {
    id: 'safety',
    accessorFn: ({ metrics }) => metrics.safetyMetrics.safetyRating,
    enableGlobalFilter: false,
    header: 'Safety Score',
    cell: ({ row }) => {
      const score = row.original.metrics.safetyMetrics.safetyRating;
      return (
        <span className="flex items-center gap-2 tabular-nums">
          <span
            className={cn('size-2 rounded-full', getSafetyScoreDot(score))}
          />
          {score.toFixed(1)}%
        </span>
      );
    },
  },
  {
    id: 'onTime',
    accessorFn: ({ metrics }) => metrics.tripMetrics.onTimeRate,
    enableGlobalFilter: false,
    header: 'On-Time Rate',
    cell: ({ row }) => {
      const rate = row.original.metrics.tripMetrics.onTimeRate;
      return rate === null ? 'N/A' : `${rate.toFixed(1)}%`;
    },
  },
  {
    accessorKey: 'state',
    header: 'Region',
    cell: ({ row }) => (
      <span className="flex items-center gap-2">
        <MapPin className="size-4 text-muted-foreground" />
        {row.original.state}
      </span>
    ),
  },
];
