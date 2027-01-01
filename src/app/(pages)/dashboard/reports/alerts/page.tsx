import type { Metadata } from 'next';
import { TripAlertsReport } from './components/trip-alerts-report';

export const metadata: Metadata = { title: 'Trip Alerts' };

export default function Page() {
  return <TripAlertsReport />;
}
