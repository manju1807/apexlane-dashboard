import type { Metadata } from 'next';
import { VehicleManagement } from './components/vehicle-management';

export const metadata: Metadata = { title: 'Vehicles' };

export default function Page() {
  return <VehicleManagement />;
}
