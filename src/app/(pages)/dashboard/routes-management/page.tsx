'use client';

import { Clock, Navigation, Route, TriangleAlert } from 'lucide-react';
import { useMemo } from 'react';
import { StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import ManagementPage from '@/components/views/management/management-page';
import { getRouteRows, type RouteRow } from '@/services/fleet';

const columns: DataTableColumn<RouteRow>[] = [
  {
    header: 'Route',
    id: 'route',
    accessorFn: ({ name, from, to }) => `${name} ${from} ${to}`,
    cell: ({ row: { original } }) => (
      <>
        <p className="font-medium">{original.name}</p>
        <p className="text-xs text-muted-foreground">
          {original.from} to {original.to}
        </p>
      </>
    ),
  },
  {
    id: 'status',
    filterFn: 'equalsString',
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { header: 'Driver', accessorKey: 'driver' },
  { header: 'Vehicle', accessorKey: 'vehicle' },
  {
    header: 'Current Speed',
    accessorKey: 'currentSpeed',
    enableGlobalFilter: false,
    cell: ({ row: { original } }) =>
      original.currentSpeed === null ? (
        '—'
      ) : (
        <div className="flex items-center gap-2">
          {original.currentSpeed} km/h
          {original.isSpeeding && <StatusBadge status="Speeding" />}
        </div>
      ),
  },
  {
    header: 'Speed Limit',
    accessorKey: 'speedLimit',
    enableGlobalFilter: false,
    cell: ({ row }) => `${row.original.speedLimit} km/h`,
  },
];

export default function RoutesManagement() {
  const rows = useMemo(getRouteRows, []);
  const countOf = (status: RouteRow['status']) =>
    rows.filter((row) => row.status === status).length;

  return (
    <ManagementPage
      title="Active Routes"
      description="Routes in use now, with the driver, vehicle and speed on each"
      metrics={[
        {
          title: 'Active',
          value: countOf('Active'),
          subtitle: 'With a trip in progress',
          icon: Navigation,
          color: 'info',
        },
        {
          title: 'Scheduled',
          value: countOf('Scheduled'),
          subtitle: 'With a trip not started yet',
          icon: Clock,
        },
        {
          title: 'Speeding',
          value: rows.filter((row) => row.isSpeeding).length,
          subtitle: 'Above the speed limit now',
          icon: TriangleAlert,
          color: 'destructive',
        },
        {
          title: 'Total Routes',
          value: rows.length,
          subtitle: 'In the network',
          icon: Route,
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['Active', 'Scheduled', 'Idle']}
      initialStatus="Active"
    />
  );
}
