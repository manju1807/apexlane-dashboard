'use client';

import { CircleCheck, Clock, Navigation, TriangleAlert } from 'lucide-react';
import { useMemo } from 'react';
import { DateTime } from '@/components/common/date-time';
import { Person } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { RouteLeg } from '@/components/common/route-leg';
import { StatusBadge } from '@/components/common/status-badge';
import { TwoLines } from '@/components/common/two-lines';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import { TripDetails } from '@/components/features/details/trip-details';
import ManagementPage from '@/components/views/management/management-page';
import { getTripRows, type TripRow } from '@/services/fleet';
import { getMinutesLate } from '@/utils/fleetStatus';

const STATUS_ORDER: TripRow['status'][] = [
  'In Progress',
  'Scheduled',
  'Completed',
];

const getRowsOnTheRoadFirst = (): TripRow[] =>
  getTripRows().sort(
    (a, b) =>
      STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
      getMinutesLate(b) - getMinutesLate(a)
  );

const columns: DataTableColumn<TripRow>[] = [
  {
    header: 'Trip',
    accessorKey: 'id',
    cell: ({ row }) => (
      <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-sm bg-muted font-medium">
        {row.original.id}
      </span>
    ),
  },
  {
    header: 'Driver',
    accessorKey: 'driver',
    cell: ({ row }) => <Person name={row.original.driver} />,
  },
  {
    header: 'Vehicle',
    accessorKey: 'vehicle',
    cell: ({ row }) => <Plate number={row.original.vehicle} />,
  },
  {
    id: 'status',
    filterFn: 'equalsString',
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    header: 'Route',
    id: 'route',
    accessorFn: ({ route, from, to }) => `${route} ${from} ${to}`,
    cell: ({ row: { original } }) => (
      <RouteLeg name={original.route} from={original.from} to={original.to} />
    ),
  },
  {
    header: 'Planned',
    accessorKey: 'scheduledStart',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.scheduledStart} />,
  },
  {
    header: 'Left',
    accessorKey: 'start',
    enableGlobalFilter: false,
    cell: ({ row: { original } }) => {
      if (!original.start) {
        return <DateTime value={null} />;
      }
      const minutesLate = getMinutesLate(original);
      return (
        <TwoLines
          title={
            <span className="font-normal">
              <DateTime value={original.start} />
            </span>
          }
          note={minutesLate > 0 ? `${minutesLate} min late` : 'On time'}
          noteClassName={
            original.isDelayed
              ? 'font-medium text-warning-900 dark:text-warning-300'
              : undefined
          }
        />
      );
    },
  },
  {
    header: 'Arrived',
    accessorKey: 'end',
    enableGlobalFilter: false,
    cell: ({ row }) => <DateTime value={row.original.end} />,
  },
  {
    header: 'Distance',
    accessorKey: 'distance',
    enableGlobalFilter: false,
    meta: { isNumeric: true },
    cell: ({ row: { original } }) =>
      original.start ? (
        <TwoLines
          title={
            <span className="font-normal">
              {original.distance.toFixed(1)} km
            </span>
          }
          note={`${original.idleTime} min idle`}
        />
      ) : (
        <DateTime value={null} />
      ),
  },
];

export default function TripsManagement() {
  const rows = useMemo(getRowsOnTheRoadFirst, []);
  const countOf = (status: TripRow['status']) =>
    rows.filter((row) => row.status === status).length;
  const delayed = rows.filter(({ isDelayed }) => isDelayed).length;
  const toShare = (count: number) => (count / rows.length) * 100;

  return (
    <ManagementPage
      title="Trips"
      description="On the road first, late trips on top"
      metrics={[
        {
          title: 'In progress',
          value: countOf('In Progress'),
          subtitle: 'On the road now',
          icon: Navigation,
          tone: 'info',
          share: toShare(countOf('In Progress')),
        },
        {
          title: 'Scheduled',
          value: countOf('Scheduled'),
          subtitle: 'Not started yet',
          icon: Clock,
          share: toShare(countOf('Scheduled')),
        },
        {
          title: 'Completed',
          value: countOf('Completed'),
          subtitle: 'Reached the destination',
          icon: CircleCheck,
          tone: 'success',
          share: toShare(countOf('Completed')),
        },
        {
          title: 'Delayed',
          value: delayed,
          subtitle: 'Over 15 minutes late',
          icon: TriangleAlert,
          tone: 'warning',
          share: toShare(delayed),
        },
      ]}
      rows={rows}
      columns={columns}
      statuses={STATUS_ORDER}
      renderDetails={(trip) => <TripDetails trip={trip} />}
    />
  );
}
