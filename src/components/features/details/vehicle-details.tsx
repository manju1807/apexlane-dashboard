import { Building2, Gauge, Hash, Phone, User, Users } from 'lucide-react';
import { StatusBadge } from '@/components/common/status-badge';
import { TwoLines } from '@/components/common/two-lines';
import { getVehicleIcon } from '@/components/common/vehicle-icon';
import { getTripRows, getVehicle, type VehicleRow } from '@/services/fleet';
import { getDocumentsStatus } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';
import {
  CoverIcon,
  DetailHeader,
  DetailSection,
  Facts,
  TripList,
} from './detail-parts';

export function VehicleDetails({ vehicle }: { vehicle: VehicleRow }) {
  const record = getVehicle(vehicle.id);
  const trips = getTripRows().filter((trip) => trip.vehicle === vehicle.number);
  const documents = [
    {
      name: 'Registration',
      number: record?.registration_number,
      expiry: vehicle.registrationExpiry,
    },
    {
      name: 'Insurance',
      number: record?.insurance_number,
      expiry: vehicle.insuranceExpiry,
    },
    {
      name: 'Pollution certificate',
      number: record?.pollution_number,
      expiry: vehicle.pollutionExpiry,
    },
  ];

  return (
    <>
      <DetailHeader
        visual={<CoverIcon icon={getVehicleIcon(vehicle.type).icon} />}
        title={vehicle.number}
        note={`${vehicle.model}, ${vehicle.type}`}
        badges={<StatusBadge status={vehicle.status} />}
      />
      <DetailSection>
        <Facts
          facts={[
            { icon: User, label: 'Driver now', value: vehicle.driver },
            { icon: Users, label: 'Capacity', value: vehicle.capacity },
            {
              icon: Gauge,
              label: 'Top speed allowed',
              value: `${record?.speed_limit ?? '—'} km/h`,
            },
            {
              icon: Building2,
              label: 'Owner',
              value: record?.owner_name ?? '—',
            },
            {
              icon: Phone,
              label: 'Owner phone',
              value: record?.owner_contact ?? '—',
            },
            {
              icon: Hash,
              label: 'Chassis number',
              value: record?.vehicle_chassis_number ?? '—',
            },
          ]}
        />
      </DetailSection>
      <DetailSection title="Documents">
        <ul className="divide-y rounded-lg border">
          {documents.map(({ name, number, expiry }) => (
            <li
              key={name}
              className="flex items-center gap-3 px-3 py-2 text-sm"
            >
              <TwoLines title={name} note={number ?? '—'} className="flex-1" />
              <span className="text-[13px] text-muted-foreground">
                {formatDate(expiry, 'd MMM yyyy')}
              </span>
              <StatusBadge status={getDocumentsStatus([expiry])} />
            </li>
          ))}
        </ul>
      </DetailSection>
      <DetailSection title="Trips with this vehicle">
        <TripList trips={trips} />
      </DetailSection>
    </>
  );
}
