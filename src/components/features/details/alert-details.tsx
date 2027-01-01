import { Clock, Gauge, Hourglass, MapPin, Truck, User } from 'lucide-react';
import { DateTime } from '@/components/common/date-time';
import { Plate } from '@/components/common/plate';
import { SpeedDial } from '@/components/common/speed';
import { StatusBadge, ToneBadge } from '@/components/common/status-badge';
import { getTripRow } from '@/services/fleet';
import { isOverLimit, type TripAlertRow } from '@/services/reports';
import {
  CoverIcon,
  DetailHeader,
  DetailSection,
  Facts,
  Journey,
} from './detail-parts';

const getNote = (alert: TripAlertRow): string => {
  if (alert.type !== 'Speed Violation') {
    return `The vehicle stood still for ${alert.duration} minutes`;
  }
  const difference = Math.round((alert.speed ?? 0) - alert.speedLimit);
  return isOverLimit(alert)
    ? `${difference} km/h over the limit`
    : 'The vehicle sent a speed alert, but stayed within the limit';
};

export function AlertDetails({ alert }: { alert: TripAlertRow }) {
  const isSpeed = alert.type === 'Speed Violation';
  const trip = getTripRow(alert.tripId);

  return (
    <>
      <DetailHeader
        visual={<CoverIcon icon={isSpeed ? Gauge : Hourglass} />}
        title={isSpeed ? 'Speed alert' : 'Long stop'}
        note={getNote(alert)}
        badges={
          <>
            {isOverLimit(alert) && (
              <ToneBadge tone="destructive" label="Over the limit" />
            )}
            <StatusBadge status={isSpeed ? 'Speed' : 'Long stop'} />
          </>
        }
      />
      {alert.type === 'Speed Violation' && (
        <DetailSection>
          <div className="mx-auto max-w-36">
            <SpeedDial speed={alert.speed ?? 0} limit={alert.speedLimit} />
          </div>
        </DetailSection>
      )}
      <DetailSection>
        <Facts
          facts={[
            { icon: User, label: 'Driver', value: alert.driverName },
            {
              icon: Truck,
              label: 'Vehicle',
              value: <Plate number={alert.vehicleNumber} />,
            },
            {
              icon: Clock,
              label: 'Time',
              value: <DateTime value={alert.timestamp} />,
            },
            {
              icon: Hourglass,
              label: 'Lasted',
              value: `${alert.duration} min`,
            },
            { icon: MapPin, label: 'Position', value: alert.location },
          ]}
        />
      </DetailSection>
      {trip && (
        <DetailSection title={`Trip ${trip.id}, ${trip.route}`}>
          <Journey trip={trip} />
        </DetailSection>
      )}
    </>
  );
}
