import {
  BatteryMedium,
  CalendarDays,
  Gauge,
  Milestone,
  Navigation,
  Phone,
  Signal,
  Smartphone,
  Timer,
} from 'lucide-react';
import { Plate } from '@/components/common/plate';
import { StatusBadge } from '@/components/common/status-badge';
import { getTripRows } from '@/services/fleet';
import type { EnhancedDriver } from '@/types';
import { DRIVER_STATUS_LABELS } from '@/utils/driverStatus';
import { formatDate } from '@/utils/formatDate';
import { DetailHeader, DetailSection, Facts, TripList } from './detail-parts';
import { DRIVER_PRESENCE, DriverScores, LicenceStrip } from './driver-parts';
import { DriverPhoto } from './driver-photo';

const MAX_SIGNAL = 5;

export function DriverDetails({ driver }: { driver: EnhancedDriver }) {
  const { fullname, status, deviceInfo, metrics, currentVehicle } = driver;
  const trips = getTripRows().filter((trip) => trip.driver === fullname);

  return (
    <>
      <DetailHeader
        visual={
          <DriverPhoto name={fullname} presence={DRIVER_PRESENCE[status]} />
        }
        title={fullname}
        note={[driver.address, driver.state, driver.zipcode]
          .filter(Boolean)
          .join(', ')}
        badges={
          <>
            {currentVehicle && <Plate number={currentVehicle.vehicle_number} />}
            <StatusBadge status={DRIVER_STATUS_LABELS[status]} />
          </>
        }
      />
      <DetailSection>
        <div className="grid items-center gap-4 sm:grid-cols-2">
          <LicenceStrip driver={driver} />
          <DriverScores driver={driver} />
        </div>
      </DetailSection>
      <DetailSection>
        <Facts
          facts={[
            {
              icon: Phone,
              label: 'Phone',
              value: (
                <a href={`tel:${driver.contact}`} className="hover:underline">
                  {driver.contact}
                </a>
              ),
            },
            {
              icon: CalendarDays,
              label: 'Joined',
              value: formatDate(driver.created_at, 'd MMM yyyy'),
            },
            {
              icon: Navigation,
              label: 'Trips',
              value: `${metrics.tripMetrics.totalTrips}, ${metrics.tripMetrics.completedTrips} completed`,
            },
            {
              icon: Milestone,
              label: 'Distance',
              value: `${metrics.tripMetrics.totalDistance.toFixed(1)} km`,
            },
            {
              icon: Gauge,
              label: 'Speed alerts',
              value: metrics.safetyMetrics.speedViolationCount,
            },
            {
              icon: Timer,
              label: 'Idle per stop',
              value: `${Math.round(metrics.efficiencyMetrics.averageIdleTime)} min`,
            },
            {
              icon: BatteryMedium,
              label: 'Phone battery',
              value:
                deviceInfo.batteryLevel === undefined
                  ? 'Unknown'
                  : `${deviceInfo.batteryLevel}%`,
            },
            {
              icon: Signal,
              label: 'Phone signal',
              value:
                deviceInfo.signalStrength === undefined
                  ? 'Unknown'
                  : `${deviceInfo.signalStrength} of ${MAX_SIGNAL}`,
            },
            {
              icon: Smartphone,
              label: 'Phone system',
              value: deviceInfo.osVersion ?? 'Unknown',
            },
          ]}
        />
      </DetailSection>
      <DetailSection title="Trips">
        <TripList trips={trips} />
      </DetailSection>
    </>
  );
}
