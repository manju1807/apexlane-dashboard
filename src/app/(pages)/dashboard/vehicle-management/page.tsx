'use client';

import { CircleCheck, Navigation, TriangleAlert, Truck } from 'lucide-react';
import { useMemo } from 'react';
import { StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import ManagementPage from '@/components/views/management/management-page';
import { getVehicleRows, type VehicleRow } from '@/services/fleet';
import { formatDate } from '@/utils/formatDate';

const columns: DataTableColumn<VehicleRow>[] = [
  {
    header: 'Vehicle',
    id: 'vehicle',
    accessorFn: ({ number, model }) => `${number} ${model}`,
    cell: ({ row: { original } }) => (
      <>
        <p className="font-medium">{original.number}</p>
        <p className="text-xs text-muted-foreground">{original.model}</p>
      </>
    ),
  },
  { header: 'Type', accessorKey: 'type' },
  { header: 'Capacity', accessorKey: 'capacity' },
  {
    id: 'status',
    filterFn: 'equalsString',
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { header: 'Current Driver', accessorKey: 'driver' },
  {
    header: 'Documents',
    accessorKey: 'documents',
    cell: ({ row }) => <StatusBadge status={row.original.documents} />,
  },
  {
    header: 'Insurance Expiry',
    accessorKey: 'insuranceExpiry',
    enableGlobalFilter: false,
    cell: ({ row }) => formatDate(row.original.insuranceExpiry),
  },
  {
    header: 'Pollution Expiry',
    accessorKey: 'pollutionExpiry',
    enableGlobalFilter: false,
    cell: ({ row }) => formatDate(row.original.pollutionExpiry),
  },
];

export default function VehicleManagement() {
  const rows = useMemo(getVehicleRows, []);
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
          color: 'info',
        },
        {
          title: 'Available',
          value: rows.length - onTrip,
          subtitle: 'Not on a trip',
          icon: CircleCheck,
          color: 'success',
        },
        {
          title: 'Documents Due',
          value: rows.filter((row) => row.documents !== 'Valid').length,
          subtitle: 'Expired or expiring in 30 days',
          icon: TriangleAlert,
          color: 'destructive',
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={['On Trip', 'Available']}
    />
  );
}
