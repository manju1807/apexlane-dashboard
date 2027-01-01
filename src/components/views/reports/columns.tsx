import { Fuel, Wrench } from 'lucide-react';
import { DateTime } from '@/components/common/date-time';
import { IconTile } from '@/components/common/icon-tile';
import { Person } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { SpeedCell } from '@/components/common/speed';
import { StatusBadge } from '@/components/common/status-badge';
import { TwoLines } from '@/components/common/two-lines';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import type {
  ExpenseRow,
  TripActivityRow,
  TripAlertRow,
} from '@/services/reports';
import { DATE_TIME, formatDate } from '@/utils/formatDate';
import { formatRupees } from '@/utils/formatRupees';

const NONE = <span className="text-muted-foreground">—</span>;

export const tripActivityColumns: DataTableColumn<TripActivityRow>[] = [
  {
    header: 'Trip',
    accessorKey: 'tripId',
    cell: ({ row }) => (
      <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-sm bg-muted font-medium">
        {row.original.tripId}
      </span>
    ),
  },
  {
    header: 'Driver',
    accessorKey: 'driverName',
    cell: ({ row }) => <Person name={row.original.driverName} />,
  },
  {
    header: 'Vehicle',
    accessorKey: 'vehicleNumber',
    cell: ({ row }) => <Plate number={row.original.vehicleNumber} />,
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    header: 'Left',
    accessorKey: 'startTime',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.startTime} />,
  },
  {
    header: 'Arrived',
    accessorKey: 'endTime',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.endTime} />,
  },
  {
    header: 'Distance',
    accessorKey: 'distanceTravelled',
    meta: { isNumeric: true },
    cell: ({ row: { original } }) =>
      original.startTime ? `${original.distanceTravelled.toFixed(1)} km` : NONE,
  },
  {
    header: 'Idle',
    accessorKey: 'totalIdleTime',
    meta: { isNumeric: true },
    cell: ({ row: { original } }) =>
      original.startTime ? `${original.totalIdleTime} min` : NONE,
  },
];

export const toTripActivityExport = (row: TripActivityRow) => ({
  'Trip ID': row.tripId,
  Driver: row.driverName,
  Vehicle: row.vehicleNumber,
  'Start Time': formatDate(row.startTime, DATE_TIME),
  'End Time': formatDate(row.endTime, DATE_TIME),
  Status: row.status,
  'Distance (km)': row.distanceTravelled,
  'Idle Time (min)': row.totalIdleTime,
});

export const tripAlertColumns: DataTableColumn<TripAlertRow>[] = [
  {
    header: 'Time',
    accessorKey: 'timestamp',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.timestamp} />,
  },
  {
    header: 'Driver',
    accessorKey: 'driverName',
    cell: ({ row }) => <Person name={row.original.driverName} />,
  },
  {
    header: 'Vehicle',
    accessorKey: 'vehicleNumber',
    cell: ({ row }) => <Plate number={row.original.vehicleNumber} />,
  },
  {
    header: 'Alert',
    id: 'type',
    accessorFn: ({ type }) =>
      type === 'Speed Violation' ? 'Speed' : 'Long stop',
    cell: ({ row: { original } }) => (
      <StatusBadge
        status={original.type === 'Speed Violation' ? 'Speed' : 'Long stop'}
      />
    ),
  },
  {
    header: 'Speed against limit',
    id: 'speed',
    accessorFn: (alert) =>
      alert.type === 'Speed Violation' ? alert.speed : undefined,
    enableGlobalFilter: false,
    cell: ({ row: { original } }) =>
      original.type === 'Speed Violation' ? (
        <SpeedCell speed={original.speed ?? 0} limit={original.speedLimit} />
      ) : (
        NONE
      ),
  },
  {
    header: 'Lasted',
    accessorKey: 'duration',
    meta: { isNumeric: true },
    cell: ({ row }) => `${row.original.duration} min`,
  },
  { header: 'Position', accessorKey: 'location', enableSorting: false },
];

export const toTripAlertExport = (row: TripAlertRow) => ({
  'Alert ID': row.alertId,
  'Trip ID': row.tripId,
  Type: row.type,
  Driver: row.driverName,
  Vehicle: row.vehicleNumber,
  Time: formatDate(row.timestamp, DATE_TIME),
  'Duration (min)': row.duration,
  Location: row.location,
});

function ExpensePurpose({ expense }: { expense: ExpenseRow }) {
  const isFuel = expense.type === 'Fuel';
  return (
    <span className="flex items-center gap-2.5">
      <IconTile
        icon={isFuel ? Fuel : Wrench}
        tone={isFuel ? 'warning' : 'primary'}
        size="sm"
      />
      <TwoLines
        title={isFuel ? 'Fuel' : expense.serviceType}
        note={isFuel ? `${expense.quantity} litres` : expense.serviceCenter}
        className="max-w-38 2xl:max-w-none"
      />
    </span>
  );
}

export const expenseColumns: DataTableColumn<ExpenseRow>[] = [
  {
    header: 'Time',
    accessorKey: 'timestamp',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.timestamp} />,
  },
  {
    header: 'Driver',
    accessorKey: 'driverName',
    cell: ({ row }) => <Person name={row.original.driverName} />,
  },
  {
    header: 'Vehicle',
    accessorKey: 'vehicleNumber',
    cell: ({ row }) => <Plate number={row.original.vehicleNumber} />,
  },
  {
    header: 'For',
    id: 'purpose',
    accessorFn: (expense) =>
      expense.type === 'Fuel'
        ? 'Fuel'
        : `${expense.serviceType} ${expense.serviceCenter} Maintenance`,
    cell: ({ row }) => <ExpensePurpose expense={row.original} />,
  },
  { header: 'Bill number', accessorKey: 'billNumber' },
  {
    header: 'Odometer',
    accessorKey: 'odometer',
    enableGlobalFilter: false,
    meta: { isNumeric: true },
    cell: ({ row }) =>
      `${Math.round(row.original.odometer).toLocaleString('en-IN')} km`,
  },
  {
    header: 'Amount',
    accessorKey: 'amount',
    meta: { isNumeric: true },
    cell: ({ row }) => formatRupees(row.original.amount),
  },
];

export const toExpenseExport = (row: ExpenseRow) => ({
  'Report ID': row.reportId,
  Type: row.type,
  'Trip ID': row.tripId,
  Driver: row.driverName,
  Vehicle: row.vehicleNumber,
  'Amount (₹)': row.amount,
  Time: formatDate(row.timestamp, DATE_TIME),
  'Bill Number': row.billNumber,
});
