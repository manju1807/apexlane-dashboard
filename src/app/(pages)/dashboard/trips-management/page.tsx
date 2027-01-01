'use client';

import ManagementPage from '@/components/views/management/management-page';
import StatusBadge from '@/components/views/management/status-badge';
import { type TripRow, getTripRows } from '@/services/fleet';
import { formatDate } from '@/utils/formatDate';
import type { ColumnDef } from '@tanstack/react-table';
import { AlertTriangle, CheckCircle, Clock, Navigation } from 'lucide-react';

const DATE_TIME = 'dd MMM, hh:mm a';

const columns: ColumnDef<TripRow>[] = [
  { header: 'Trip', cell: ({ row }) => `#${row.original.id}` },
  {
    header: 'Status',
    cell: ({ row: { original } }) => (
      <div className="flex gap-1">
        <StatusBadge status={original.status} />
        {original.isDelayed && <StatusBadge status="Delayed" />}
      </div>
    ),
  },
  { header: 'Driver', accessorKey: 'driver' },
  { header: 'Vehicle', accessorKey: 'vehicle' },
  { header: 'Route', accessorKey: 'route' },
  {
    header: 'Scheduled',
    cell: ({ row }) => formatDate(row.original.scheduledStart, DATE_TIME),
  },
  {
    header: 'Started',
    cell: ({ row }) => formatDate(row.original.start, DATE_TIME),
  },
  {
    header: 'Ended',
    cell: ({ row }) => formatDate(row.original.end, DATE_TIME),
  },
  { header: 'Distance', cell: ({ row }) => `${row.original.distance} km` },
  { header: 'Idle Time', cell: ({ row }) => `${row.original.idleTime} min` },
];

export default function TripsManagement() {
  const rows = getTripRows();
  const countOf = (status: TripRow['status']) =>
    rows.filter((row) => row.status === status).length;

  return (
    <ManagementPage
      title="Trips"
      description="Schedule, progress and delays for every trip"
      metrics={[
        {
          title: 'In Progress',
          value: countOf('In Progress'),
          subtitle: 'Currently on the road',
          icon: Navigation,
        },
        {
          title: 'Scheduled',
          value: countOf('Scheduled'),
          subtitle: 'Not started yet',
          icon: Clock,
          color: 'warning',
        },
        {
          title: 'Completed',
          value: countOf('Completed'),
          subtitle: 'Reached the destination',
          icon: CheckCircle,
          color: 'success',
        },
        {
          title: 'Delayed',
          value: rows.filter((row) => row.isDelayed).length,
          subtitle: 'Started over 15 minutes late',
          icon: AlertTriangle,
          color: 'destructive',
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['In Progress', 'Scheduled', 'Completed']}
    />
  );
}
