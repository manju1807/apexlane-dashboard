'use client';

import { MapPinOff, RotateCcw } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { SearchInput } from '@/components/common/search-input';
import { StatusFilter } from '@/components/common/status-filter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Skeleton } from '@/components/ui/skeleton';
import { Drivers } from '@/constants/drivers';
import { GpsDataMock } from '@/constants/gps-data';
import { DriverCard, isOnline, type TrackedDriver } from './driver-card';

const DriverMap = dynamic(() => import('./driver-map'), {
  ssr: false,
  loading: () => <Skeleton className="size-full rounded-none" />,
});

const STATUSES = ['Online', 'Offline'];
const TRACKED_DRIVERS: TrackedDriver[] = Drivers.map((driver) => ({
  ...driver,
  gps: GpsDataMock.find((gps) => gps.driver === driver.id),
}));

export function DriverTracking() {
  const [selected, setSelected] = useState(TRACKED_DRIVERS[0]);
  const [status, setStatus] = useState<string>();
  const [search, setSearch] = useState('');
  const { latitude, longitude } = selected.gps ?? {};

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
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
      {/* The map stays in view while the list scrolls. */}
      <Card className="sticky top-25 isolate z-10 h-[38svh] overflow-hidden p-0 lg:order-last lg:h-[calc(100svh-7.75rem)]">
        {latitude && longitude ? (
          <DriverMap
            latitude={latitude}
            longitude={longitude}
            label={selected.fullname}
          />
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <MapPinOff />
              </EmptyMedia>
              <EmptyTitle>No location</EmptyTitle>
              <EmptyDescription>
                {selected.fullname} has not sent a position yet.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </Card>

      <div className="space-y-4">
        <Card className="gap-3 p-4">
          <SearchInput
            label="Search drivers"
            value={search}
            onValueChange={setSearch}
          />
          <div className="flex gap-3">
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
        </Card>
        <p
          role="status"
          className="text-center text-sm text-muted-foreground empty:hidden"
        >
          {visibleDrivers.length === 0 && 'No drivers match these filters.'}
        </p>
        <div className="reveal space-y-4">
          {visibleDrivers.map((driver) => (
            <DriverCard
              key={driver.id}
              driver={driver}
              isSelected={driver.id === selected.id}
              onSelect={() => setSelected(driver)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
