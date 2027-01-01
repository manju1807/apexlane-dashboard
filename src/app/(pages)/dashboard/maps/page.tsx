import type { Metadata } from 'next';
import { DriverTracking } from './components/driver-tracking';

export const metadata: Metadata = { title: 'Live Maps' };

export default function Maps() {
  return <DriverTracking />;
}
