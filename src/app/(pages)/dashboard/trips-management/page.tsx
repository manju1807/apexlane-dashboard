import type { Metadata } from 'next';
import { TripsManagement } from './components/trips-management';

export const metadata: Metadata = { title: 'Trips' };

export default function Page() {
  return <TripsManagement />;
}
