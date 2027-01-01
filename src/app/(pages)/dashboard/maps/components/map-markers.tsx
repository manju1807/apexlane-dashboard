'use client';

import { Marker } from 'maplibre-gl';
import { useEffect } from 'react';
import { Avatar } from '@/components/common/person';
import { Plate } from '@/components/common/plate';
import { TONE_CLASSES, type Tone } from '@/components/common/tone';
import { type LngLat, pointAlong } from '@/components/features/live-map/arc';
import { MapMarker, useMap } from '@/components/ui/map';
import { cn } from '@/lib/utils';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';
import { isOnline, type TrackedDriver } from './driver-card';

const LAP_MS = 3500;

const getRingTone = (driver: TrackedDriver): Tone => {
  if (driver.route) {
    return driver.route.isDelayed ? 'warning' : 'info';
  }
  return isOnline(driver) ? 'success' : 'muted';
};

const getStateText = ({ route }: TrackedDriver): string => {
  if (!route) {
    return 'Not on a trip';
  }
  return `${route.currentSpeed} km/h${route.isDelayed ? ', left late' : ''}`;
};

interface DriverMarkerProps {
  driver: TrackedDriver;
  isSelected: boolean;
  onSelect: () => void;
}

function DriverMarker({ driver, isSelected, onSelect }: DriverMarkerProps) {
  const { fullname, route } = driver;

  return (
    <button
      type="button"
      aria-label={`${fullname}, ${getStateText(driver)}`}
      aria-pressed={isSelected}
      onClick={onSelect}
      className={cn(
        'group relative flex rounded-full outline-none',
        TONE_CLASSES[getRingTone(driver)]
      )}
    >
      {isSelected && (
        <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 [animation-duration:2s]" />
      )}
      <span
        className={cn(
          'relative rounded-full border-2 border-card shadow-card-hover ring-3 transition-transform group-hover:scale-110 group-focus-visible:scale-110',
          isSelected ? 'ring-brand' : 'ring-(--tone)'
        )}
      >
        <Avatar
          name={fullname}
          className={isSelected ? 'size-12 xl:size-12' : 'size-8 xl:size-8'}
        />
      </span>
      {isSelected && route && (
        <Plate
          number={route.vehicle}
          className="absolute top-full left-1/2 mt-2 -translate-x-1/2 shadow-card-hover"
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 hidden -translate-x-1/2 rounded-md border bg-popover px-2.5 py-1.5 text-left text-xs whitespace-nowrap text-popover-foreground shadow-card-hover group-hover:block group-focus-visible:block"
      >
        <span className="block font-semibold">{fullname}</span>
        <span className="text-muted-foreground">{getStateText(driver)}</span>
      </span>
    </button>
  );
}

interface DriverMarkersProps {
  drivers: TrackedDriver[];
  selected: TrackedDriver;
  onSelect: (driver: TrackedDriver) => void;
}

export function DriverMarkers({
  drivers,
  selected,
  onSelect,
}: DriverMarkersProps) {
  return drivers.map((driver) => {
    const isSelected = driver.id === selected.id;
    return (
      driver.position && (
        <MapMarker
          key={driver.id}
          position={driver.position}
          isRaised={isSelected}
        >
          <DriverMarker
            driver={driver}
            isSelected={isSelected}
            onSelect={() => onSelect(driver)}
          />
        </MapMarker>
      )
    );
  });
}

interface StartMarkerProps {
  position: LngLat;
  name: string;
}

export function StartMarker({ position, name }: StartMarkerProps) {
  return (
    <MapMarker position={position}>
      <span className="relative block size-4 rounded-full border-4 border-brand bg-card shadow-card">
        <span className="absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-sm bg-card px-1.5 py-0.5 text-xs font-medium whitespace-nowrap shadow-card">
          {name}
        </span>
      </span>
    </MapMarker>
  );
}

/** Runs along the line to show which way the vehicle goes. */
export function MovingDot({ line }: { line: LngLat[] }) {
  const { map } = useMap();

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const element = document.createElement('div');
    element.className =
      'size-3 rounded-full border-2 border-white bg-brand shadow-brand pointer-events-none';
    const marker = new Marker({ element }).setLngLat(line[0]).addTo(map);
    element.setAttribute('aria-hidden', 'true');

    let frame = requestAnimationFrame(function move(now) {
      marker.setLngLat(pointAlong(line, (now % LAP_MS) / LAP_MS));
      frame = requestAnimationFrame(move);
    });
    return () => {
      cancelAnimationFrame(frame);
      marker.remove();
    };
  }, [map, line]);

  return null;
}
