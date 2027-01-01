'use client';

import { addHours, eachHourOfInterval, format, startOfHour } from 'date-fns';
import { Avatar } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { TONE_CLASSES } from '@/components/common/tone';
import { getVehicleIcon } from '@/components/common/vehicle-icon';
import { DetailTrigger } from '@/components/features/details/detail-parts';
import { TripDetails } from '@/components/features/details/trip-details';
import { cn } from '@/lib/utils';
import { getRunningTrips, type TripRow } from '@/services/fleet';
import { getMinutesLate } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';
import { DELAY_STRIPES, ROAD } from './road';

const ROW_GRID =
  'grid gap-x-3 sm:grid-cols-[10.75rem_minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[10.75rem_minmax(0,1fr)]';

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
  toPercent: (time: string | null | undefined) => number;
}

function TimelineRow({ trip, toPercent }: TimelineRowProps) {
  const due = toPercent(trip.scheduledStart ?? trip.start);
  const left = toPercent(trip.start);
  const minutesLate = getMinutesLate(trip);
  const { icon: VehicleIcon, tone } = getVehicleIcon(trip.vehicleType);

  return (
    <li>
      <DetailTrigger
        details={<TripDetails trip={trip} />}
        className={`${ROW_GRID} size-full items-center gap-y-2 rounded-lg px-2 text-left hover:bg-brand/8 max-sm:py-2.5`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Avatar name={trip.driver} className="size-9 xl:size-9" />
          <span className="min-w-0">
            <span className="block truncate text-[13px]/4.5 font-semibold">
              {trip.driver}
            </span>
            <Plate number={trip.vehicle} className="text-[10px]/3.5" />
          </span>
        </span>
        <span className="relative block h-7 rounded-full bg-muted">
          <span className="sr-only">
            Due {formatDate(trip.scheduledStart, 'HH:mm')}, left{' '}
            {formatDate(trip.start, 'HH:mm')}
            {minutesLate > 0 && `, ${minutesLate} minutes late`}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-y-0 pr-3 text-[11px]/7 font-medium text-muted-foreground tabular-nums',
              trip.isDelayed && 'tone-warning text-(--tone-ink)'
            )}
            style={{ right: `${100 - due}%` }}
          >
            {formatDate(trip.start, 'HH:mm')}
          </span>
          {trip.isDelayed && (
            <span
              className={`absolute inset-y-0 ${DELAY_STRIPES}`}
              // Reaches under the round end of the road.
              style={{ left: `${due}%`, right: `calc(${100 - left}% - 14px)` }}
            />
          )}
          <span
            className="absolute inset-y-0 right-0 overflow-hidden rounded-full"
            style={{ left: `${left}%` }}
          >
            <span
              className={`flex h-full animate-progress-in items-center gap-1.5 rounded-full pr-0.5 pl-3 ${ROAD}`}
            >
              <span className="flex-1 border-t-2 border-dashed border-white/60" />
              <span
                className={`grid size-6 shrink-0 place-items-center rounded-full bg-(--tone-soft) text-(--tone-ink) ${TONE_CLASSES[tone]}`}
              >
                <VehicleIcon className="size-3.5" />
              </span>
            </span>
          </span>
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
      <ul className="-mx-2 grid flex-1 sm:auto-rows-[minmax(3.25rem,1fr)] xl:min-h-0 xl:auto-rows-[minmax(2.5rem,1fr)]">
        {trips.map((trip) => (
          <TimelineRow key={trip.id} trip={trip} toPercent={toPercent} />
        ))}
      </ul>
      <div aria-hidden="true" className={`${ROW_GRID} mt-1`}>
        <div className="flex justify-between text-xs text-muted-foreground tabular-nums sm:col-start-2">
          {hours.map((hour) => (
            <span
              key={hour.getTime()}
              className="flex w-0 justify-center last:invisible max-md:even:invisible xl:max-[1599px]:even:invisible"
            >
              {format(hour, 'HH:mm')}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
