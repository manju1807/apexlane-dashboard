'use client';

import { addMonths, format } from 'date-fns';
import { CircleCheck, Navigation, ShieldAlert, Truck } from 'lucide-react';
import { useMemo } from 'react';
import { ClientOnly } from '@/components/common/client-only';
import { IconTile } from '@/components/common/icon-tile';
import { Person } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { StatusBadge } from '@/components/common/status-badge';
import { TwoLines } from '@/components/common/two-lines';
import { getVehicleIcon } from '@/components/common/vehicle-icon';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import { VehicleDetails } from '@/components/features/details/vehicle-details';
import ManagementPage from '@/components/views/management/management-page';
import { getVehicleRows, type VehicleRow } from '@/services/fleet';
import { getDocumentsStatus } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';
import { DocumentBars } from './document-bars';

const getFirstExpiry = ({
  registrationExpiry,
  insuranceExpiry,
  pollutionExpiry,
}: VehicleRow): number =>
  Math.min(
    ...[registrationExpiry, insuranceExpiry, pollutionExpiry].map((date) =>
      date ? new Date(date).getTime() : 0
    )
  );

const getRowsByExpiry = (): VehicleRow[] =>
  getVehicleRows().sort((a, b) => getFirstExpiry(a) - getFirstExpiry(b));

const EXPIRY_COLORS = {
  Expired: 'font-medium text-destructive-900 dark:text-destructive-300',
  'Expiring Soon': 'font-medium text-warning-900 dark:text-warning-300',
  Valid: '',
};

function ExpiryDate({ date }: { date: string | null | undefined }) {
  return (
    <span className={EXPIRY_COLORS[getDocumentsStatus([date])]}>
      <ClientOnly>{formatDate(date, 'd MMM yyyy')}</ClientOnly>
    </span>
  );
}

function YearScale() {
  const now = new Date();
  return (
    <span className="grid w-40 grid-cols-4 xl:max-[1399px]:w-30">
      <span className="sr-only">Time left on documents</span>
      {[0, 3, 6, 9].map((months) => (
        <span key={months} aria-hidden="true">
          {format(addMonths(now, months), 'MMM')}
        </span>
      ))}
    </span>
  );
}

const columns: DataTableColumn<VehicleRow>[] = [
  {
    header: 'Vehicle',
    id: 'vehicle',
    accessorFn: ({ number, model }) => `${number} ${model}`,
    cell: ({ row: { original } }) => (
      <span className="flex items-center gap-2.5">
        <IconTile {...getVehicleIcon(original.type)} size="sm" />
        <TwoLines
          title={
            <Plate number={original.number} className="text-[11px]/3.75" />
          }
          note={original.model}
        />
      </span>
    ),
  },
  {
    header: 'Type',
    accessorKey: 'type',
    cell: ({ row: { original } }) => (
      <TwoLines
        title={<span className="font-normal">{original.type}</span>}
        note={original.capacity}
      />
    ),
  },
  {
    header: 'Driver',
    accessorKey: 'driver',
    cell: ({ row }) => <Person name={row.original.driver} />,
  },
  {
    id: 'status',
    filterFn: 'equalsString',
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    id: 'timeLeft',
    header: () => (
      <ClientOnly>
        <YearScale />
      </ClientOnly>
    ),
    enableSorting: false,
    cell: ({ row: { original } }) => (
      <ClientOnly>
        <DocumentBars
          insurance={original.insuranceExpiry}
          pollution={original.pollutionExpiry}
        />
      </ClientOnly>
    ),
  },
  {
    header: 'Insurance',
    accessorKey: 'insuranceExpiry',
    enableGlobalFilter: false,
    cell: ({ row }) => <ExpiryDate date={row.original.insuranceExpiry} />,
  },
  {
    header: 'Pollution',
    accessorKey: 'pollutionExpiry',
    enableGlobalFilter: false,
    cell: ({ row }) => <ExpiryDate date={row.original.pollutionExpiry} />,
  },
  {
    header: 'Documents',
    accessorKey: 'documents',
    cell: ({ row }) => <StatusBadge status={row.original.documents} />,
  },
];

const LEGEND = (
  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted-foreground xl:ml-auto">
    <li className="flex items-center gap-2">
      <span className="size-3 rounded-xs bg-brand" />
      Insurance ends
    </li>
    <li className="flex items-center gap-2">
      <span className="size-3 rounded-xs bg-info-500" />
      Pollution certificate ends
    </li>
  </ul>
);

export function VehicleManagement() {
  const rows = useMemo(getRowsByExpiry, []);
  const onTrip = rows.filter(({ status }) => status === 'On Trip').length;
  const due = rows.filter(({ documents }) => documents !== 'Valid').length;
  const toShare = (count: number) => (count / rows.length) * 100;

  return (
    <ManagementPage
      title="Vehicles"
      description="First document to run out comes first"
      metrics={[
        {
          title: 'Total vehicles',
          value: rows.length,
          subtitle: 'In the fleet',
          icon: Truck,
        },
        {
          title: 'On trip',
          value: onTrip,
          subtitle: 'On the road now',
          icon: Navigation,
          tone: 'info',
          share: toShare(onTrip),
        },
        {
          title: 'Available',
          value: rows.length - onTrip,
          subtitle: 'Not on a trip',
          icon: CircleCheck,
          tone: 'success',
          share: toShare(rows.length - onTrip),
        },
        {
          title: 'Documents due',
          value: due,
          subtitle: 'Expired or due in 30 days',
          icon: ShieldAlert,
          tone: 'destructive',
          share: toShare(due),
        },
      ]}
      legend={LEGEND}
      rows={rows}
      columns={columns}
      statuses={['On Trip', 'Available']}
      renderDetails={(vehicle) => <VehicleDetails vehicle={vehicle} />}
    />
  );
}
