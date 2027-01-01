'use client';

import ManagementPage from '@/components/views/management/management-page';
import StatusBadge from '@/components/views/management/status-badge';
import { type VehicleRow, getVehicleRows } from '@/services/fleet';
import { formatDate } from '@/utils/formatDate';
import type { ColumnDef } from '@tanstack/react-table';
import { AlertTriangle, CheckCircle, Navigation, Truck } from 'lucide-react';

const columns: ColumnDef<VehicleRow>[] = [
  {
    header: 'Vehicle',
    cell: ({ row: { original } }) => (
      <>
        <p className="font-medium text-foreground">{original.number}</p>
        <p className="text-xs">{original.model}</p>
      </>
    ),
  },
  { header: 'Type', accessorKey: 'type' },
  { header: 'Capacity', accessorKey: 'capacity' },
  {
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { header: 'Current Driver', accessorKey: 'driver' },
  {
    header: 'Documents',
    cell: ({ row }) => <StatusBadge status={row.original.documents} />,
  },
  {
    header: 'Insurance Expiry',
    cell: ({ row }) => formatDate(row.original.insuranceExpiry),
  },
  {
    header: 'Pollution Expiry',
    cell: ({ row }) => formatDate(row.original.pollutionExpiry),
  },
];

export default function VehicleManagement() {
  const rows = getVehicleRows();
  const onTrip = rows.filter((row) => row.status === 'On Trip').length;

  return (
    <ManagementPage
      title="Vehicles"
      description="Availability and document status of every vehicle"
      metrics={[
        {
          title: 'Total Vehicles',
          value: rows.length,
          subtitle: 'In the fleet',
          icon: Truck,
        },
        {
          title: 'On Trip',
          value: onTrip,
          subtitle: 'Currently on the road',
          icon: Navigation,
        },
        {
          title: 'Available',
          value: rows.length - onTrip,
          subtitle: 'Not on a trip',
          icon: CheckCircle,
          color: 'success',
        },
        {
          title: 'Documents Due',
          value: rows.filter((row) => row.documents !== 'Valid').length,
          subtitle: 'Expired or expiring in 30 days',
          icon: AlertTriangle,
          color: 'destructive',
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['On Trip', 'Available']}
    />
  );
}
