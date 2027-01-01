import { Page } from '@/components/common/page';
import { getDashboardStats } from '@/services';
import { getRouteRows } from '@/services/fleet';
import { DriversHero } from './components/drivers-hero';
import { FleetCard } from './components/fleet-card';
import { LateTrips } from './components/late-trips';
import { RoutesCard } from './components/routes-card';
import { TripTimeline } from './components/trip-timeline';
import { TripTracker } from './components/trip-tracker';

export default function DashboardHome() {
  const { drivers, trips, vehicles } = getDashboardStats();

  return (
    <Page
      title="Dashboard"
      description="Drivers, vehicles and trips at a glance"
    >
      <div className="grid grid-flow-dense grid-cols-1 gap-4 *:min-w-0 sm:max-md:grid-cols-2 md:grid-cols-12 xl:h-(--screen) xl:max-h-200 xl:min-h-143 xl:grid-rows-[13.25rem_minmax(0,1fr)] xl:gap-3 xl:*:min-h-0 xl:*:overflow-hidden short:min-h-130 short:grid-rows-[11.5rem_minmax(0,1fr)] short:gap-2">
        <DriversHero drivers={drivers} />
        <LateTrips />
        <TripTracker trips={trips} />
        <RoutesCard routes={getRouteRows()} />
        <TripTimeline total={trips.total} />
        <FleetCard vehicles={vehicles} />
      </div>
    </Page>
  );
}
