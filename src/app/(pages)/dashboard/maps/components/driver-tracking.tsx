'use client';

import { RotateCcw } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Page } from '@/components/common/page';
import { SearchInput } from '@/components/common/search-input';
import { StatusFilter } from '@/components/common/status-filter';
import { type LngLat, toArc } from '@/components/features/live-map/arc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Drivers } from '@/constants/drivers';
import { GpsDataMock } from '@/constants/gps-data';
import { RoutesMock } from '@/constants/routes';
import { TripsMock } from '@/constants/trips';
import { getRouteRows } from '@/services/fleet';
import type { Driver } from '@/types';
import { DriverCard, isOnline, type TrackedDriver } from './driver-card';

// The map engine is large, so only this page loads it, in the browser.
const LiveMap = dynamic(() => import('./live-map'), {
  ssr: false,
  loading: () => (
    <Skeleton className="h-[70svh] rounded-md max-md:order-first md:h-full" />
  ),
});

const STATUSES = ['Online', 'Offline'];
const ACTIVE_ROUTES = getRouteRows().filter(
  ({ status }) => status === 'Active'
);

const toPlace = (
  longitude: number | null | undefined,
  latitude: number | null | undefined
): LngLat | undefined =>
  longitude != null && latitude != null ? [longitude, latitude] : undefined;

const toTrackedDriver = (driver: Driver): TrackedDriver => {
  const gps = GpsDataMock.find((item) => item.driver === driver.id);
  const route = ACTIVE_ROUTES.find((item) => item.driver === driver.fullname);
  const trip = TripsMock.find(
    (item) => item.driver === driver.id && item.route === route?.id
  );
  // On a trip the vehicle is tracked, otherwise the phone.
  const position =
    toPlace(trip?.current_longitude, trip?.current_latitude) ??
    toPlace(gps?.longitude, gps?.latitude);
  const stops = RoutesMock.find((item) => item.id === route?.id);
  const start = toPlace(
    stops?.start_location_longitude,
    stops?.start_location_latitude
  );
  return {
    ...driver,
    gps,
    route,
    position,
    line: start && position && toArc(start, position),
  };
};

// Drivers on a trip come first.
const TRACKED_DRIVERS: TrackedDriver[] = Drivers.map(toTrackedDriver).sort(
  (a, b) => Number(Boolean(b.route)) - Number(Boolean(a.route))
);

export function DriverTracking() {
  // A new object on every pick, so picking the same driver again moves the map back.
  const [selection, setSelection] = useState({ driver: TRACKED_DRIVERS[0] });
  const [status, setStatus] = useState<string>();
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const visibleDrivers = TRACKED_DRIVERS.filter(
    (driver) =>
      driver.fullname.toLowerCase().includes(query) &&
      (!status || isOnline(driver) === (status === 'Online'))
  );

  const handleReset = () => {
    setSelection({ driver: TRACKED_DRIVERS[0] });
    setStatus(undefined);
    setSearch('');
  };

  return (
    <Page
      title="Live Maps"
      description={`${TRACKED_DRIVERS.filter(isOnline).length} of ${TRACKED_DRIVERS.length} driver phones are online`}
    >
      <div className="grid gap-4 md:h-[min(calc(100svh-11rem),45rem)] md:min-h-120 md:grid-cols-[18.75rem_minmax(0,1fr)] xl:h-(--screen) xl:max-h-205 xl:min-h-125 xl:grid-cols-[22rem_minmax(0,1fr)] xl:gap-3 short:gap-2">
        <Card className="min-h-0 gap-0 overflow-hidden p-0 max-md:max-h-130 md:h-full">
          <div className="grid gap-2 p-3">
            <SearchInput
              label="Search drivers"
              value={search}
              onValueChange={setSearch}
            />
            <div className="flex gap-2">
              <StatusFilter
                statuses={STATUSES}
                value={status}
                onValueChange={setStatus}
              />
              <Button
                variant="outline"
                size="icon"
                aria-label="Clear filters"
                className="ml-auto"
                onClick={handleReset}
              >
                <RotateCcw />
              </Button>
            </div>
          </div>
          <p
            role="status"
            className="text-center text-sm text-muted-foreground empty:hidden"
          >
            {visibleDrivers.length === 0 && 'No drivers match these filters.'}
          </p>
          <ul
            data-scroll="brand"
            className="relative min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2 pt-1"
          >
            {visibleDrivers.map((driver) => (
              <li key={driver.id}>
                <DriverCard
                  driver={driver}
                  isSelected={driver.id === selection.driver.id}
                  onSelect={() => setSelection({ driver })}
                />
              </li>
            ))}
          </ul>
        </Card>
        <LiveMap
          drivers={TRACKED_DRIVERS}
          selection={selection}
          onSelect={(driver) => setSelection({ driver })}
        />
      </div>
    </Page>
  );
}
