import {
  Clock,
  Fuel,
  Gauge,
  IndianRupee,
  MapPin,
  Receipt,
  Truck,
  User,
  Wrench,
} from 'lucide-react';
import { DateTime } from '@/components/common/date-time';
import { Plate } from '@/components/common/plate';
import { ToneBadge } from '@/components/common/status-badge';
import { getTripRow } from '@/services/fleet';
import type { ExpenseRow } from '@/services/reports';
import { formatRupees } from '@/utils/formatRupees';
import {
  CoverIcon,
  DetailHeader,
  DetailSection,
  type Fact,
  Facts,
  Journey,
} from './detail-parts';

const getOwnFacts = (expense: ExpenseRow): Fact[] => {
  if (expense.type === 'Maintenance') {
    return [
      {
        icon: MapPin,
        label: 'Service centre',
        value: expense.serviceCenter ?? '—',
      },
    ];
  }
  const { amount, quantity } = expense;
  return [
    { icon: Fuel, label: 'Filled', value: `${quantity} litres` },
    {
      icon: IndianRupee,
      label: 'Per litre',
      value: quantity > 0 ? formatRupees(amount / quantity) : '—',
    },
  ];
};

export function ExpenseDetails({ expense }: { expense: ExpenseRow }) {
  const isFuel = expense.type === 'Fuel';
  const trip = getTripRow(expense.tripId);

  return (
    <>
      <DetailHeader
        visual={<CoverIcon icon={isFuel ? Fuel : Wrench} />}
        title={formatRupees(expense.amount)}
        note={isFuel ? 'Fuel bill' : `${expense.serviceType} bill`}
        badges={
          <ToneBadge
            tone={isFuel ? 'warning' : 'primary'}
            label={isFuel ? 'Fuel' : 'Service'}
          />
        }
      />
      <DetailSection>
        <Facts
          facts={[
            { icon: User, label: 'Driver', value: expense.driverName },
            {
              icon: Truck,
              label: 'Vehicle',
              value: <Plate number={expense.vehicleNumber} />,
            },
            {
              icon: Clock,
              label: 'Time',
              value: <DateTime value={expense.timestamp} />,
            },
            {
              icon: Receipt,
              label: 'Bill number',
              value: expense.billNumber ?? '—',
            },
            {
              icon: Gauge,
              label: 'Odometer',
              value: `${Math.round(expense.odometer).toLocaleString('en-IN')} km`,
            },
            ...getOwnFacts(expense),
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
