'use client';

import { CloudOff } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Avatar } from '@/components/common/person';
import { TwoLines } from '@/components/common/two-lines';
import { getBounds } from '@/components/features/live-map/arc';
import {
  applyPalette,
  MAP_PALETTES,
  type MapTheme,
} from '@/components/features/live-map/map-style';
import { Card } from '@/components/ui/card';
import { MapCanvas, type MapCanvasOptions } from '@/components/ui/map';
import { cn } from '@/lib/utils';
import { formatDate } from '@/utils/formatDate';
import type { TrackedDriver } from './driver-card';
import { DriverMarkers, MovingDot, StartMarker } from './map-markers';
import {
  MapTools,
  RouteLines,
  type Selection,
  VIEW_PADDING,
  ViewMover,
} from './map-parts';

const BASEMAPS: Record<MapTheme, string> = {
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
};
type StyleTransform = (
  style: Parameters<typeof applyPalette>[0]
) => ReturnType<typeof applyPalette>;
const STYLE_TRANSFORMS: Record<MapTheme, StyleTransform> = {
  light: (style) => applyPalette(style, MAP_PALETTES.light),
  dark: (style) => applyPalette(style, MAP_PALETTES.dark),
};

const LEGEND = [
  { label: 'On time', line: 'bg-info-500' },
  { label: 'Left late', line: 'bg-warning-500' },
  { label: 'Selected', line: 'bg-brand' },
];

const getMapOptions = (drivers: TrackedDriver[]): MapCanvasOptions => ({
  bounds: getBounds(drivers.flatMap(({ line }) => line ?? [])),
  fitBoundsOptions: { padding: VIEW_PADDING },
  renderWorldCopies: false,
  // On a phone one finger scrolls the page and two fingers move the map.
  cooperativeGestures: window.matchMedia('(pointer: coarse)').matches,
});

const MAP_FAILED = (
  <p
    role="alert"
    className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-card p-6 text-center text-sm text-muted-foreground"
  >
    <CloudOff className="size-8" />
    The street map could not load. Check the internet connection, then reload
    the page.
  </p>
);

function SelectedDriver({ driver }: { driver: TrackedDriver }) {
  const { fullname, gps, position, route } = driver;
  const isSpeeding =
    route?.currentSpeed != null && route.currentSpeed > route.speedLimit;
  const offRoadNote = position
    ? 'Not on a trip. Showing the last position of the phone'
    : 'Not on a trip, and the phone sends no position';

  return (
    <div
      aria-live="polite"
      className="flex items-center gap-3 border-t bg-card px-4 py-2.5"
    >
      <Avatar name={fullname} className="size-10 xl:size-10" />
      <TwoLines
        title={fullname}
        note={
          route ? `${route.name}, ${route.from} to ${route.to}` : offRoadNote
        }
        className="flex-1"
      />
      {route ? (
        <p
          className={cn(
            'shrink-0 text-right text-sm',
            isSpeeding && 'text-destructive-900 dark:text-destructive-300'
          )}
        >
          <span className="text-[28px]/8 font-medium tabular-nums">
            {route.currentSpeed}
          </span>{' '}
          km/h
          <span className="block text-xs/4 text-muted-foreground">
            limit {route.speedLimit}
          </span>
        </p>
      ) : (
        <p className="shrink-0 text-xs text-muted-foreground">
          Last update {formatDate(gps?.timestamp, 'HH:mm')}
        </p>
      )}
    </div>
  );
}

interface LiveMapProps {
  drivers: TrackedDriver[];
  selection: Selection;
  onSelect: (driver: TrackedDriver) => void;
}

export default function LiveMap({
  drivers,
  selection,
  onSelect,
}: LiveMapProps) {
  const { resolvedTheme } = useTheme();
  const theme: MapTheme = resolvedTheme === 'dark' ? 'dark' : 'light';
  const { driver } = selection;

  return (
    <Card className="h-[70svh] min-h-0 gap-0 overflow-hidden p-0 max-md:order-first md:h-full">
      <MapCanvas
        styleUrl={BASEMAPS[theme]}
        transformStyle={STYLE_TRANSFORMS[theme]}
        options={getMapOptions(drivers)}
        fallback={MAP_FAILED}
        className="isolate min-h-0 flex-1 bg-background"
      >
        <RouteLines
          drivers={drivers}
          selected={driver}
          colors={MAP_PALETTES[theme]}
          onSelect={onSelect}
        />
        <ViewMover selection={selection} />
        {driver.line && driver.route && (
          <StartMarker
            key={`start-${driver.id}`}
            position={driver.line[0]}
            name={driver.route.from}
          />
        )}
        {driver.line && (
          <MovingDot key={`dot-${driver.id}`} line={driver.line} />
        )}
        <DriverMarkers
          drivers={drivers}
          selected={driver}
          onSelect={onSelect}
        />
        <MapTools drivers={drivers} />
        <ul className="absolute top-3 left-3 z-10 flex gap-3.5 sm:top-auto sm:bottom-3 rounded-md border bg-card/95 px-3 py-2 text-xs shadow-card">
          {LEGEND.map(({ label, line }) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className={cn('h-1 w-4 rounded-full', line)} />
              {label}
            </li>
          ))}
        </ul>
      </MapCanvas>
      <SelectedDriver driver={driver} />
    </Card>
  );
}
