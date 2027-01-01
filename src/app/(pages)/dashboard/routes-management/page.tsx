'use client';

import ManagementPage from '@/components/views/management/management-page';
import StatusBadge from '@/components/views/management/status-badge';
import { type RouteRow, getRouteRows } from '@/services/fleet';
import type { ColumnDef } from '@tanstack/react-table';
import { AlertTriangle, Clock, Navigation, Route } from 'lucide-react';

const columns: ColumnDef<RouteRow>[] = [
  {
    header: 'Route',
    cell: ({ row: { original } }) => (
      <>
        <p className="font-medium text-foreground">{original.name}</p>
        <p className="text-xs">
          {original.from} to {original.to}
        </p>
      </>
    ),
  },
  {
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { header: 'Driver', accessorKey: 'driver' },
  { header: 'Vehicle', accessorKey: 'vehicle' },
  {
    header: 'Current Speed',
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
    cell: ({ row }) => `${row.original.speedLimit} km/h`,
  },
];

export default function RoutesManagement() {
  const rows = getRouteRows();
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
        },
        {
          title: 'Scheduled',
          value: countOf('Scheduled'),
          subtitle: 'With a trip not started yet',
          icon: Clock,
          color: 'warning',
        },
        {
          title: 'Speeding',
          value: rows.filter((row) => row.isSpeeding).length,
          subtitle: 'Above the speed limit now',
          icon: AlertTriangle,
          color: 'destructive',
        },
        {
          title: 'Total Routes',
          value: rows.length,
          subtitle: 'In the network',
          icon: Route,
          color: 'success',
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['Active', 'Scheduled', 'Idle']}
      initialStatus="Active"
    />
  );
}
