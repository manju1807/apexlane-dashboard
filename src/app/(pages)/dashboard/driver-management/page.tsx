import type { Metadata } from 'next';
import { DriverManagement } from './components/driver-management';

export const metadata: Metadata = { title: 'Drivers' };

export default function Page() {
  return <DriverManagement />;
}
