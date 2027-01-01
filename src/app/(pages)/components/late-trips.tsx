'use client';

import { TriangleAlert } from 'lucide-react';
import { ClientOnly } from '@/components/common/client-only';
import { IconTile } from '@/components/common/icon-tile';
import { Avatar } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { ToneBadge } from '@/components/common/status-badge';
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
      <ul>
        {late.slice(0, MAX_SHOWN).map((trip) => (
          <li
            key={trip.id}
            className="flex items-center gap-2.5 border-t py-3 last:pb-0 xl:py-1.75 short:py-1.25"
          >
            <Avatar name={trip.driver} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center justify-between gap-1.5">
                <span className="truncate font-medium">{trip.driver}</span>
                <ToneBadge
                  tone="warning"
                  label={`${getMinutesLate(trip)} min late`}
                />
              </p>
              <p className="flex items-center justify-between gap-1.5 text-xs text-muted-foreground">
                <span className="truncate">
                  {trip.route}
                  <ClientOnly>
                    , due {formatDate(trip.scheduledStart, 'HH:mm')}
                  </ClientOnly>
                </span>
                <Plate number={trip.vehicle} className="text-[11px]/3.75" />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
