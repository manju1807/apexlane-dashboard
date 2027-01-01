'use client';

import { TriangleAlert } from 'lucide-react';
import { ClientOnly } from '@/components/common/client-only';
import { IconTile } from '@/components/common/icon-tile';
import { Avatar } from '@/components/common/person';
import { TwoLines } from '@/components/common/two-lines';
import { DetailTrigger } from '@/components/features/details/detail-parts';
import { TripDetails } from '@/components/features/details/trip-details';
import { Card } from '@/components/ui/card';
import { getRunningTrips } from '@/services/fleet';
import { getMinutesLate } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';

// More would not fit the card. The Trips page lists every one.
const MAX_SHOWN = 2;

export function LateTrips() {
  const late = getRunningTrips().filter(({ isDelayed }) => isDelayed);

  return (
    <Card className="gap-0 p-5 md:col-span-6 xl:col-span-4 xl:p-4 short:py-3">
      <div className="mb-3 flex items-center gap-3 xl:mb-2 short:mb-1">
        <IconTile icon={TriangleAlert} tone="warning" />
        <div>
          <h2 className="text-[15px]/5 font-semibold">
            {late.length} {late.length === 1 ? 'trip' : 'trips'} left late
          </h2>
          <p className="text-[13px] text-muted-foreground">
            Over 15 minutes after plan
          </p>
        </div>
      </div>
      <ul className="-mx-2 flex flex-1 flex-col justify-evenly">
        {late.slice(0, MAX_SHOWN).map((trip) => (
          <li key={trip.id} className="border-t first:border-t-0">
            <DetailTrigger
              details={<TripDetails trip={trip} />}
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left hover:bg-accent xl:py-2 short:py-1.5"
            >
              <Avatar name={trip.driver} className="size-9 xl:size-9" />
              <TwoLines
                title={trip.driver}
                note={
                  <>
                    {trip.route}
                    <ClientOnly>
                      , due {formatDate(trip.scheduledStart, 'HH:mm')}
                    </ClientOnly>
                  </>
                }
                className="flex-1"
              />
              <span className="tone-warning shrink-0 text-right text-(--tone-ink)">
                <span className="block text-lg/5 font-semibold tabular-nums">
                  {getMinutesLate(trip)}
                </span>
                <span className="block text-[11px]/4">min late</span>
              </span>
            </DetailTrigger>
          </li>
        ))}
      </ul>
    </Card>
  );
}
