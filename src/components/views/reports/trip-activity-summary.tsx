import { CircleCheck, Hourglass, Navigation, Route } from 'lucide-react';
import { MetricGrid } from '@/components/common/metric-card';
import type { TripActivityRow } from '@/services/reports';
import { sumBy } from '@/utils/sumBy';
import { ChartCard, LegendItem } from './chart-card';

// Leaves room for the number at the end of the longest bar.
const LONGEST_BAR = 78;
// The longest trips. The table lists every one.
const MAX_TRIPS = 7;

const formatKilometres = (value: number): string => value.toFixed(1);

function ActivityChart({ trips }: { trips: TripActivityRow[] }) {
  const longest = Math.max(...trips.map((trip) => trip.distanceTravelled));
  const mostIdle = Math.max(...trips.map((trip) => trip.totalIdleTime));
  const toWidth = (value: number, highest: number) =>
    `${highest > 0 ? (value / highest) * LONGEST_BAR : 0}%`;

  return (
    <ul className="grid flex-1 auto-rows-[minmax(2.25rem,1fr)] text-xs xl:auto-rows-[minmax(1.25rem,1fr)] short:auto-rows-[minmax(1.125rem,1fr)]">
      {trips.map((trip) => (
        <li
          key={trip.tripId}
          className="grid grid-cols-[1fr_6rem_1fr] items-center sm:grid-cols-[1fr_10.5rem_1fr]"
        >
          <span className="flex items-center justify-end gap-2">
            <span className="text-muted-foreground">
              {trip.totalIdleTime}
              <span className="sr-only"> minutes idle</span>
            </span>
            <span
              className="h-4 rounded-l-md bg-linear-to-l from-warning-500 to-warning-300 xl:h-3"
              style={{ width: toWidth(trip.totalIdleTime, mostIdle) }}
            />
          </span>
          <span className="text-center leading-4 font-medium">
            {trip.driverName}
          </span>
          <span className="flex items-center gap-2">
            <span
              className="h-4 rounded-r-md bg-linear-to-r from-brand to-brand-end xl:h-3"
              style={{ width: toWidth(trip.distanceTravelled, longest) }}
            />
            <span className="text-muted-foreground">
              {trip.distanceTravelled}
              <span className="sr-only"> kilometres</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function TripActivitySummary({ rows }: { rows: TripActivityRow[] }) {
  const driven = rows
    .filter((trip) => trip.distanceTravelled > 0)
    .sort((a, b) => b.distanceTravelled - a.distanceTravelled);
  const completed = rows.filter((trip) => trip.status === 'Completed').length;
  const inProgress = rows.filter(
    (trip) => trip.status === 'In Progress'
  ).length;
  const toShare = (count: number) =>
    rows.length > 0 ? (count / rows.length) * 100 : 0;

  return (
    <>
      <MetricGrid
        className="xl:grid-cols-2"
        metrics={[
          {
            title: 'Kilometres driven',
            value: sumBy(driven, (trip) => trip.distanceTravelled),
            format: formatKilometres,
            subtitle: `${driven.length} trips`,
            icon: Route,
          },
          {
            title: 'Idle minutes',
            value: sumBy(rows, (trip) => trip.totalIdleTime),
            subtitle: 'Across all trips',
            icon: Hourglass,
            tone: 'warning',
          },
          {
            title: 'Completed',
            value: completed,
            subtitle: `Of ${rows.length} trips`,
            icon: CircleCheck,
            tone: 'success',
            share: toShare(completed),
          },
          {
            title: 'In progress',
            value: inProgress,
            subtitle: `Of ${rows.length} trips`,
            icon: Navigation,
            tone: 'info',
            share: toShare(inProgress),
          },
        ]}
      />
      <ChartCard
        title="Waiting against distance"
        legend={
          <>
            <LegendItem color="bg-warning-500">Idle minutes</LegendItem>
            <LegendItem color="bg-brand">Distance in km</LegendItem>
          </>
        }
        isEmpty={driven.length === 0}
      >
        <ActivityChart trips={driven.slice(0, MAX_TRIPS)} />
      </ChartCard>
    </>
  );
}
