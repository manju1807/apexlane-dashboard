import { Gauge, Navigation, Route, Truck, User } from 'lucide-react';
import { Plate } from '@/components/common/plate';
import { SpeedDial } from '@/components/common/speed';
import { StatusBadge, ToneBadge } from '@/components/common/status-badge';
import { getTripRows, type RouteRow } from '@/services/fleet';
import {
  CoverIcon,
  DetailHeader,
  DetailSection,
  Facts,
  TripList,
} from './detail-parts';

export function RouteDetails({ route }: { route: RouteRow }) {
  const { name, from, to, driver, vehicle, currentSpeed, speedLimit } = route;
  const trips = getTripRows().filter((trip) => trip.route === name);

  return (
    <>
      <DetailHeader
        visual={<CoverIcon icon={Route} />}
        title={name}
        note={`${from} to ${to}`}
        badges={
          <>
            {route.isDelayed && <ToneBadge tone="warning" label="Left late" />}
            <StatusBadge
              status={route.isSpeeding ? 'Speeding' : route.status}
            />
          </>
        }
      />
      <DetailSection>
        <div className="grid items-center gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          {currentSpeed !== null && (
            <div className="mx-auto w-full max-w-36">
              <SpeedDial speed={currentSpeed} limit={speedLimit} />
            </div>
          )}
          <div className={currentSpeed === null ? 'sm:col-span-2' : undefined}>
            <Facts
              facts={[
                { icon: User, label: 'Driver', value: driver },
                {
                  icon: Truck,
                  label: 'Vehicle',
                  value: <Plate number={vehicle} />,
                },
                {
                  icon: Gauge,
                  label: 'Speed limit',
                  value: `${speedLimit} km/h`,
                },
                {
                  icon: Navigation,
                  label: 'Speed now',
                  value:
                    currentSpeed === null
                      ? 'Not moving'
                      : `${currentSpeed} km/h`,
                },
              ]}
            />
          </div>
        </div>
      </DetailSection>
      <DetailSection title="Trips on this route">
        <TripList trips={trips} />
      </DetailSection>
    </>
  );
}
