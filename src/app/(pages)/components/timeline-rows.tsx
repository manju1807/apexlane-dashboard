'use client';

import {
  addHours,
  differenceInHours,
  eachHourOfInterval,
  format,
  startOfHour,
} from 'date-fns';
import { Avatar } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { DetailTrigger } from '@/components/features/details/detail-parts';
import { TripDetails } from '@/components/features/details/trip-details';
import { getRunningTrips, type TripRow } from '@/services/fleet';
import { getMinutesLate } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';

const ROW_GRID =
  'grid md:grid-cols-[17rem_minmax(0,1fr)] md:gap-3 xl:grid-cols-[9.5rem_minmax(0,1fr)]';

// Room before the first planned start and after the last departure.
const getHours = (trips: TripRow[]): Date[] => {
  const planned = trips.map(({ scheduledStart, start }) =>
    new Date(scheduledStart ?? start ?? '').getTime()
  );
  const started = trips.map(({ start }) => new Date(start ?? '').getTime());
  return eachHourOfInterval({
    start: addHours(Math.min(...planned), -2),
    end: addHours(startOfHour(Math.max(...started)), 2),
  });
};

interface TimelineRowProps {
  trip: TripRow;
  hourCount: number;
  toPercent: (time: string | null | undefined) => number;
}

function TimelineRow({ trip, hourCount, toPercent }: TimelineRowProps) {
  const due = toPercent(trip.scheduledStart ?? trip.start);
  const left = toPercent(trip.start);
  const minutesLate = getMinutesLate(trip);

  return (
    <li>
      <DetailTrigger
        details={<TripDetails trip={trip} />}
        className={`${ROW_GRID} size-full items-center rounded-md text-left hover:bg-brand/8 max-md:gap-1 max-md:py-2`}
      >
        <span className="flex min-w-0 items-center justify-between gap-2 xl:block">
          <span className="flex min-w-0 items-center gap-2.5 font-medium">
            <Avatar name={trip.driver} className="xl:hidden" />
            <span className="truncate xl:leading-4.5">{trip.driver}</span>
          </span>
          <Plate number={trip.vehicle} className="text-[11px]/3.75" />
        </span>
        <span
          className="relative block h-5 md:h-full"
          style={{
            background: `repeating-linear-gradient(90deg, var(--color-border) 0 1px, transparent 1px calc(100% / ${hourCount}))`,
          }}
        >
          <span className="sr-only">
            Due {formatDate(trip.scheduledStart, 'HH:mm')}, left{' '}
            {formatDate(trip.start, 'HH:mm')}
            {minutesLate > 0 && `, ${minutesLate} minutes late`}
          </span>
          {trip.isDelayed && (
            <span
              className="absolute top-1/2 -translate-y-1/2 border-t-3 border-dotted border-warning-500"
              style={{ left: `${due}%`, width: `${left - due}%` }}
            />
          )}
          <span
            className="absolute right-0 top-1/2 h-3 -translate-y-1/2 rounded-l-xs bg-info-500"
            style={{ left: `${left}%` }}
          />
          <span
            className="absolute top-1/2 size-3 -translate-1/2 rounded-full border-3 border-info-500 bg-card"
            style={{ left: `${due}%` }}
          />
        </span>
      </DetailTrigger>
    </li>
  );
}

export function TimelineRows() {
  const trips = getRunningTrips();
  if (trips.length === 0) {
    return (
      <p className="flex-1 text-sm text-muted-foreground">
        No trips on the road.
      </p>
    );
  }

  const hours = getHours(trips);
  const first = hours[0].getTime();
  const last = hours[hours.length - 1];
  const length = last.getTime() - first;
  const toPercent = (time: string | null | undefined): number =>
    ((new Date(time ?? '').getTime() - first) / length) * 100;

  return (
    <>
      <ul className="grid flex-1 md:auto-rows-[minmax(2.75rem,1fr)] xl:min-h-0 xl:auto-rows-[minmax(2.25rem,1fr)]">
        {trips.map((trip) => (
          <TimelineRow
            key={trip.id}
            trip={trip}
            hourCount={differenceInHours(last, first)}
            toPercent={toPercent}
          />
        ))}
      </ul>
      <div aria-hidden="true" className={`${ROW_GRID} mt-1`}>
        <div className="flex justify-between text-xs text-muted-foreground tabular-nums md:col-start-2">
          {hours.map((hour) => (
            <span
              key={hour.getTime()}
              className="w-0 last:invisible max-md:even:invisible xl:max-[1599px]:even:invisible"
            >
              {format(hour, 'HH:mm')}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
