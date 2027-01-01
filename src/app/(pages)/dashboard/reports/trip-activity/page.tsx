import type { Metadata } from 'next';
import { TripActivityReport } from './components/trip-activity-report';

export const metadata: Metadata = { title: 'Trip Activity' };

export default function Page() {
  return <TripActivityReport />;
}
