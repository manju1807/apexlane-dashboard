import { Clock, Hourglass, Milestone, Timer, Truck, User } from 'lucide-react';
import { DateTime } from '@/components/common/date-time';
import { Plate } from '@/components/common/plate';
import { StatusBadge, ToneBadge } from '@/components/common/status-badge';
import type { TripRow } from '@/services/fleet';
import { getMinutesLate } from '@/utils/fleetStatus';
import { DetailHeader, DetailSection, Facts, Journey } from './detail-parts';
import { DriverPhoto } from './driver-photo';

const getDelayText = (trip: TripRow): string => {
  if (!trip.start) {
    return 'Not left yet';
  }
  const minutesLate = getMinutesLate(trip);
  return minutesLate > 0 ? `${minutesLate} min late` : 'On time';
};

export function TripDetails({ trip }: { trip: TripRow }) {
  const { id, route, driver, vehicle, status, isDelayed, start } = trip;

  return (
    <>
      <DetailHeader
        visual={<DriverPhoto name={driver} />}
        title={route}
        note={`Trip ${id}, driven by ${driver}`}
        badges={
          <>
            {isDelayed && (
              <ToneBadge tone="warning" label={getDelayText(trip)} />
            )}
            <StatusBadge status={status} />
          </>
        }
      />
      <DetailSection>
        <Journey trip={trip} />
      </DetailSection>
      <DetailSection>
        <Facts
          facts={[
            { icon: User, label: 'Driver', value: driver },
            {
              icon: Truck,
              label: 'Vehicle',
              value: <Plate number={vehicle} />,
            },
            {
              icon: Clock,
              label: 'Planned start',
              value: <DateTime value={trip.scheduledStart} />,
            },
            { icon: Timer, label: 'Departure', value: getDelayText(trip) },
            {
              icon: Milestone,
              label: 'Distance',
              value: start ? `${trip.distance.toFixed(1)} km` : '—',
            },
            {
              icon: Hourglass,
              label: 'Idle',
              value: start ? `${trip.idleTime} min` : '—',
            },
          ]}
        />
      </DetailSection>
    </>
  );
}
