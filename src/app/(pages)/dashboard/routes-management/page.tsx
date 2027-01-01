'use client';

import { Clock, Gauge, Navigation, Route } from 'lucide-react';
import { useMemo } from 'react';
import { Person } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { RouteLeg } from '@/components/common/route-leg';
import { SpeedCell, SpeedDial } from '@/components/common/speed';
import { StatusBadge } from '@/components/common/status-badge';
import type { DataTableColumn } from '@/components/data-table/use-data-table';
import { RouteDetails } from '@/components/features/details/route-details';
import { Card } from '@/components/ui/card';
import ManagementPage from '@/components/views/management/management-page';
import { getRouteRows, type RouteRow } from '@/services/fleet';

const getSpeedShare = ({ currentSpeed, speedLimit }: RouteRow): number =>
  currentSpeed === null || speedLimit === 0 ? -1 : currentSpeed / speedLimit;

const getRowsClosestToLimit = (): RouteRow[] =>
  getRouteRows().sort((a, b) => getSpeedShare(b) - getSpeedShare(a));

const columns: DataTableColumn<RouteRow>[] = [
  {
    header: 'Route',
    id: 'route',
    accessorFn: ({ name, from, to }) => `${name} ${from} ${to}`,
    cell: ({ row: { original } }) => (
      <RouteLeg name={original.name} from={original.from} to={original.to} />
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
    cell: ({ row: { original } }) => (
      <StatusBadge
        status={original.isSpeeding ? 'Speeding' : original.status}
      />
    ),
  },
  {
    header: 'Speed against limit',
    id: 'speed',
    accessorFn: getSpeedShare,
    enableGlobalFilter: false,
    cell: ({ row: { original } }) => (
      <SpeedCell speed={original.currentSpeed} limit={original.speedLimit} />
    ),
  },
];

function SpeedDials({ routes }: { routes: RouteRow[] }) {
  return (
    <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-5 md:max-lg:gap-2 xl:max-[1399px]:gap-2">
      {routes.map(({ id, name, driver, vehicle, currentSpeed, speedLimit }) => (
        <Card
          key={id}
          className="items-center justify-between gap-1 max-md:last:odd:col-span-2 px-2 py-3.5 text-center xl:py-3 short:py-2"
        >
          <SpeedDial speed={currentSpeed ?? 0} limit={speedLimit} />
          <h2 className="mt-1 text-[13px]/4 font-semibold">{name}</h2>
          <p className="text-xs/4 text-muted-foreground">{driver}</p>
          <Plate number={vehicle} className="text-[11px]/3.75" />
        </Card>
      ))}
    </div>
  );
}

export default function RoutesManagement() {
  const rows = useMemo(getRowsClosestToLimit, []);
  const active = rows.filter(({ status }) => status === 'Active');
  const scheduled = rows.filter(({ status }) => status === 'Scheduled').length;
  const speeding = rows.filter(({ isSpeeding }) => isSpeeding).length;
  const toShare = (count: number) => (count / rows.length) * 100;

  return (
    <ManagementPage
      title="Active Routes"
      description="Live speed on every active route, closest to the limit first"
      metrics={[
        {
          title: 'Active',
          value: active.length,
          subtitle: 'With a trip in progress',
          icon: Navigation,
          tone: 'info',
          share: toShare(active.length),
        },
        {
          title: 'Scheduled',
          value: scheduled,
          subtitle: 'Trip not started yet',
          icon: Clock,
          share: toShare(scheduled),
        },
        {
          title: 'Speeding',
          value: speeding,
          subtitle: 'Above the limit now',
          icon: Gauge,
          tone: 'destructive',
          share: toShare(speeding),
        },
        {
          title: 'Total routes',
          value: rows.length,
          subtitle: 'In the network',
          icon: Route,
          tone: 'success',
        },
      ]}
      highlights={<SpeedDials routes={active} />}
      rows={rows}
      columns={columns}
      statuses={['Active', 'Scheduled', 'Idle']}
      renderDetails={(route) => <RouteDetails route={route} />}
    />
  );
}
