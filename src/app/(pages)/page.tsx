import DriverAnalysisCard from '@/app/(pages)/components/driver-analytics';
import FleetStatsCard from '@/app/(pages)/components/fleets';
import LocationStatsCard from '@/app/(pages)/components/location-detail';
import PerformanceCard from '@/app/(pages)/components/performance-card';
import TripsTracker from '@/app/(pages)/components/trip-tracker';
import { PageHeader } from '@/components/common/page-header';
import { getDashboardStats } from '@/services';

export default function DashboardHome() {
  const { drivers, routes, trips, vehicles } = getDashboardStats();

  return (
    <div className="space-y-4">
      <PageHeader
        title="Dashboard"
        description="Drivers, vehicles and trips at a glance"
      />
      <div className="@container">
        <div className="reveal grid grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-4">
          <DriverAnalysisCard drivers={drivers} />
          <PerformanceCard trips={trips} availableDrivers={drivers.available} />
          <LocationStatsCard total={routes.total} />
        </div>
      </div>
      <div className="reveal grid grid-cols-1 gap-4 xl:grid-cols-2">
        <FleetStatsCard vehicles={vehicles} />
        <TripsTracker trips={trips} />
      </div>
    </div>
  );
}
