'use client';

import { CircleCheck, Clock, Navigation, TriangleAlert } from 'lucide-react';
import { useMemo } from 'react';
import { DateTime } from '@/components/common/date-time';
import { StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import ManagementPage from '@/components/views/management/management-page';
import { getTripRows, type TripRow } from '@/services/fleet';

const columns: DataTableColumn<TripRow>[] = [
  {
    header: 'Trip',
    accessorKey: 'id',
    cell: ({ row }) => `#${row.original.id}`,
  },
  {
    id: 'status',
    filterFn: 'equalsString',
    accessorKey: 'status',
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
    accessorKey: 'scheduledStart',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.scheduledStart} />,
  },
  {
    header: 'Started',
    accessorKey: 'start',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.start} />,
  },
  {
    header: 'Ended',
    accessorKey: 'end',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.end} />,
  },
  {
    header: 'Distance',
    accessorKey: 'distance',
    enableGlobalFilter: false,
    cell: ({ row }) => `${row.original.distance} km`,
  },
  {
    header: 'Idle Time',
    accessorKey: 'idleTime',
    enableGlobalFilter: false,
    cell: ({ row }) => `${row.original.idleTime} min`,
  },
];

export default function TripsManagement() {
  const rows = useMemo(getTripRows, []);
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
          color: 'info',
        },
        {
          title: 'Scheduled',
          value: countOf('Scheduled'),
          subtitle: 'Not started yet',
          icon: Clock,
        },
        {
          title: 'Completed',
          value: countOf('Completed'),
          subtitle: 'Reached the destination',
          icon: CircleCheck,
          color: 'success',
        },
        {
          title: 'Delayed',
          value: rows.filter((row) => row.isDelayed).length,
          subtitle: 'Started over 15 minutes late',
          icon: TriangleAlert,
          color: 'warning',
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['In Progress', 'Scheduled', 'Completed']}
    />
  );
}
