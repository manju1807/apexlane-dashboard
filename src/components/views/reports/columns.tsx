import { DateTime } from '@/components/common/date-time';
import { StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import type {
  ExpenseRow,
  TripActivityRow,
  TripAlertRow,
} from '@/services/reports';
import { DATE_TIME, formatDate } from '@/utils/formatDate';

const RUPEES = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

export const tripActivityColumns: DataTableColumn<TripActivityRow>[] = [
  { header: 'Trip ID', accessorKey: 'tripId' },
  { header: 'Driver', accessorKey: 'driverName' },
  { header: 'Vehicle', accessorKey: 'vehicleNumber' },
  {
    header: 'Start Time',
    accessorKey: 'startTime',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.startTime} />,
  },
  {
    header: 'End Time',
    accessorKey: 'endTime',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.endTime} />,
  },
  {
    header: 'Status',
    accessorKey: 'status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { header: 'Distance (km)', accessorKey: 'distanceTravelled' },
  { header: 'Idle Time (min)', accessorKey: 'totalIdleTime' },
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
  { header: 'Alert ID', accessorKey: 'alertId' },
  { header: 'Trip ID', accessorKey: 'tripId' },
  {
    header: 'Type',
    accessorKey: 'type',
    cell: ({ row }) => <StatusBadge status={row.original.type} />,
  },
  { header: 'Driver', accessorKey: 'driverName' },
  { header: 'Vehicle', accessorKey: 'vehicleNumber' },
  {
    header: 'Time',
    accessorKey: 'timestamp',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.timestamp} />,
  },
  { header: 'Duration (min)', accessorKey: 'duration' },
  { header: 'Location', accessorKey: 'location', enableSorting: false },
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

export const expenseColumns: DataTableColumn<ExpenseRow>[] = [
  { header: 'Report ID', accessorKey: 'reportId' },
  {
    header: 'Type',
    accessorKey: 'type',
    cell: ({ row }) => <StatusBadge status={row.original.type} />,
  },
  { header: 'Trip ID', accessorKey: 'tripId' },
  { header: 'Driver', accessorKey: 'driverName' },
  { header: 'Vehicle', accessorKey: 'vehicleNumber' },
  {
    header: 'Amount',
    accessorKey: 'amount',
    cell: ({ row }) => RUPEES.format(row.original.amount),
  },
  {
    header: 'Time',
    accessorKey: 'timestamp',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.timestamp} />,
  },
  { header: 'Bill Number', accessorKey: 'billNumber' },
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
