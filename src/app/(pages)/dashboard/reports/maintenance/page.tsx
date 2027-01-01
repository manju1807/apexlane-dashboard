import type { Metadata } from 'next';
import { FuelMaintenanceReport } from './components/fuel-maintenance-report';

export const metadata: Metadata = { title: 'Fuel & Maintenance' };

export default function Page() {
  return <FuelMaintenanceReport />;
}
