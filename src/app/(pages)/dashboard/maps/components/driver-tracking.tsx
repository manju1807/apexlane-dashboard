'use client';

import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Page } from '@/components/common/page';
import { SearchInput } from '@/components/common/search-input';
import { StatusFilter } from '@/components/common/status-filter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Drivers } from '@/constants/drivers';
import { GpsDataMock } from '@/constants/gps-data';
import { getRouteRows } from '@/services/fleet';
import { DriverCard, isOnline, type TrackedDriver } from './driver-card';
import { LiveMap } from './live-map';

const STATUSES = ['Online', 'Offline'];
const ACTIVE_ROUTES = getRouteRows().filter(
  ({ status }) => status === 'Active'
);
// Drivers on a trip come first.
const TRACKED_DRIVERS: TrackedDriver[] = Drivers.map((driver) => ({
  ...driver,
  gps: GpsDataMock.find((gps) => gps.driver === driver.id),
  route: ACTIVE_ROUTES.find((route) => route.driver === driver.fullname),
})).sort((a, b) => Number(Boolean(b.route)) - Number(Boolean(a.route)));

export function DriverTracking() {
  const [selected, setSelected] = useState(TRACKED_DRIVERS[0]);
  const [status, setStatus] = useState<string>();
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const visibleDrivers = TRACKED_DRIVERS.filter(
    (driver) =>
      driver.fullname.toLowerCase().includes(query) &&
      (!status || isOnline(driver) === (status === 'Online'))
  );

  const handleReset = () => {
    setSelected(TRACKED_DRIVERS[0]);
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
                  isSelected={driver.id === selected.id}
                  onSelect={() => setSelected(driver)}
                />
              </li>
            ))}
          </ul>
        </Card>
        <LiveMap drivers={TRACKED_DRIVERS} selected={selected} />
      </div>
    </Page>
  );
}
