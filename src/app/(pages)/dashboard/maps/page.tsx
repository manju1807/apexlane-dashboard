import { PageHeader } from '@/components/common/page-header';
import { DriverTracking } from './components/driver-tracking';

export default function Maps() {
  return (
    <div className="reveal space-y-4">
      <PageHeader
        title="Live Maps"
        description="Last known position and device state of every driver"
      />
      <DriverTracking />
    </div>
  );
}
