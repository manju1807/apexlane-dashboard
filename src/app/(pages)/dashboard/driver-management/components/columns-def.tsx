import { Person } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { type Status, StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { DriverStatus, EnhancedDriver } from '@/types';
import { getDocumentsStatus } from '@/utils/fleetStatus';

const LOW_SAFETY = 80;

export const DRIVER_STATUS_LABELS: Record<DriverStatus, Status> = {
  active: 'Active',
  available: 'Available',
  offline: 'Offline',
  'on-trip': 'On Trip',
};

export const columns: DataTableColumn<EnhancedDriver>[] = [
  {
    accessorKey: 'fullname',
    header: 'Driver',
    // The name is how keyboard users select a driver.
    enableHiding: false,
    cell: ({ row: { original } }) => (
      // The click reaches the table row, which selects the driver.
      <Button
        variant="ghost"
        className="h-9 px-0! hover:bg-transparent dark:hover:bg-transparent"
      >
        <Person name={original.fullname} />
      </Button>
    ),
  },
  {
    id: 'vehicle',
    accessorFn: ({ currentVehicle }) =>
      currentVehicle?.vehicle_number ?? 'Unassigned',
    header: 'Vehicle',
    cell: ({ row }) => (
      <Plate number={row.original.currentVehicle?.vehicle_number} />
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
    id: 'licence',
    accessorFn: ({ license_expiry }) => getDocumentsStatus([license_expiry]),
    header: 'Licence',
    cell: ({ row }) => (
      <StatusBadge status={getDocumentsStatus([row.original.license_expiry])} />
    ),
  },
  {
    id: 'safety',
    accessorFn: ({ metrics }) => metrics.safetyMetrics.safetyRating,
    enableGlobalFilter: false,
    header: 'Safety',
    cell: ({ row }) => {
      const score = row.original.metrics.safetyMetrics.safetyRating;
      return (
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1 w-16 overflow-hidden rounded-full bg-border max-[1399px]:w-10"
          >
            <span
              className={cn(
                'block h-full',
                score < LOW_SAFETY ? 'bg-warning-500' : 'bg-brand'
              )}
              style={{ width: `${score}%` }}
            />
          </span>
          {score}%
        </span>
      );
    },
  },
  {
    id: 'onTime',
    accessorFn: ({ metrics }) => metrics.tripMetrics.onTimeRate,
    enableGlobalFilter: false,
    header: 'On time',
    meta: { isNumeric: true },
    cell: ({ row }) => {
      const rate = row.original.metrics.tripMetrics.onTimeRate;
      return rate === null ? '—' : `${rate}%`;
    },
  },
  { accessorKey: 'state', header: 'Region' },
];
