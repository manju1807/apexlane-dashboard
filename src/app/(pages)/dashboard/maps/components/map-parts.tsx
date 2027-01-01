'use client';

import type { FeatureCollection } from 'geojson';
import { Box, Minus, Plus, Scan } from 'lucide-react';
import type {
  ExpressionSpecification,
  GeoJSONSource,
  MapLayerMouseEvent,
  Map as StreetMap,
} from 'maplibre-gl';
import { useEffect, useRef, useState } from 'react';
import { getBounds } from '@/components/features/live-map/arc';
import type { MapPalette } from '@/components/features/live-map/map-style';
import { Button } from '@/components/ui/button';
import { useMap } from '@/components/ui/map';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';
import type { TrackedDriver } from './driver-card';

const SOURCE = 'fleet-routes';
const LINE_LAYER = 'fleet-route-lines';
const GLOW_LAYER = 'fleet-route-glow';
const DRIVER_ZOOM = 12;
const TILT = 55;
// The tools, the legend and the plates need room around the routes.
export const VIEW_PADDING = { top: 104, right: 72, bottom: 72, left: 64 };

/** A new object for every pick, also when the driver stays the same. */
export interface Selection {
  driver: TrackedDriver;
}

const getDuration = (): number => (prefersReducedMotion() ? 0 : 1200);

const toFeatures = (
  drivers: TrackedDriver[],
  selected: TrackedDriver
): FeatureCollection => ({
  type: 'FeatureCollection',
  features: drivers.flatMap(({ id, line, route }) =>
    line
      ? [
          {
            type: 'Feature',
            properties: {
              driver: id,
              isLate: route?.isDelayed ?? false,
              isSelected: id === selected.id,
            },
            geometry: { type: 'LineString', coordinates: line },
          },
        ]
      : []
  ),
});

const addLayers = (map: StreetMap, colors: MapPalette): void => {
  const isSelected: ExpressionSpecification = ['get', 'isSelected'];
  // Names of places stay readable over the lines.
  const firstLabel = map
    .getLayersOrder()
    .find((id) => map.getLayer(id)?.type === 'symbol');

  map.addLayer(
    {
      id: GLOW_LAYER,
      type: 'line',
      source: SOURCE,
      filter: isSelected,
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': colors.selected,
        'line-width': 16,
        'line-opacity': 0.25,
        'line-blur': 6,
      },
    },
    firstLabel
  );
  map.addLayer(
    {
      id: LINE_LAYER,
      type: 'line',
      source: SOURCE,
      layout: {
        'line-cap': 'round',
        'line-join': 'round',
        // The selected line lies on top.
        'line-sort-key': ['case', isSelected, 1, 0],
      },
      paint: {
        'line-color': [
          'case',
          isSelected,
          colors.selected,
          ['get', 'isLate'],
          colors.routeLate,
          colors.route,
        ],
        'line-width': ['case', isSelected, 5, 3.5],
      },
    },
    firstLabel
  );
};

interface RouteLinesProps {
  drivers: TrackedDriver[];
  selected: TrackedDriver;
  colors: MapPalette;
  onSelect: (driver: TrackedDriver) => void;
}

/** One line per trip in progress. A click picks its driver. */
export function RouteLines({
  drivers,
  selected,
  colors,
  onSelect,
}: RouteLinesProps) {
  const { map, styleVersion } = useMap();

  // A new style drops every layer, so the lines are added again after it loads.
  useEffect(() => {
    if (styleVersion === 0) {
      return;
    }
    const data = toFeatures(drivers, selected);
    const source = map.getSource<GeoJSONSource>(SOURCE);
    if (source) {
      source.setData(data);
      return;
    }
    map.addSource(SOURCE, { type: 'geojson', data });
    addLayers(map, colors);
  }, [map, styleVersion, drivers, selected, colors]);

  useEffect(() => {
    const handleClick = ({ features }: MapLayerMouseEvent) => {
      const id = features?.[0]?.properties.driver;
      const driver = drivers.find((item) => item.id === id);
      if (driver) {
        onSelect(driver);
      }
    };
    const setCursor = (cursor: string) => () => {
      map.getCanvas().style.cursor = cursor;
    };
    const subscriptions = [
      map.on('click', LINE_LAYER, handleClick),
      map.on('mouseenter', LINE_LAYER, setCursor('pointer')),
      map.on('mouseleave', LINE_LAYER, setCursor('')),
    ];
    return () => {
      for (const subscription of subscriptions) {
        subscription.unsubscribe();
      }
    };
  }, [map, drivers, onSelect]);

  return null;
}

/** Moves the map to the route, or to the phone of a driver without one. */
export function ViewMover({ selection }: { selection: Selection }) {
  const { map } = useMap();
  // The map opens on the whole fleet, not on the first driver.
  const shownRef = useRef(selection);

  useEffect(() => {
    if (shownRef.current === selection) {
      return;
    }
    shownRef.current = selection;
    const { line, position } = selection.driver;
    if (line) {
      map.fitBounds(getBounds(line), {
        padding: VIEW_PADDING,
        duration: getDuration(),
      });
    } else if (position) {
      map.flyTo({
        center: position,
        zoom: DRIVER_ZOOM,
        duration: getDuration(),
      });
    }
  }, [map, selection]);

  return null;
}

export function MapTools({ drivers }: { drivers: TrackedDriver[] }) {
  const { map } = useMap();
  const [isTilted, setIsTilted] = useState(false);

  const handleTilt = () => {
    map.easeTo({
      pitch: isTilted ? 0 : TILT,
      bearing: isTilted ? 0 : -20,
      duration: getDuration(),
    });
    setIsTilted(!isTilted);
  };
  const handleShowAll = () => {
    map.fitBounds(getBounds(drivers.flatMap(({ line }) => line ?? [])), {
      padding: VIEW_PADDING,
      duration: getDuration(),
    });
  };
  const tools = [
    { label: 'Zoom in', icon: Plus, onClick: () => map.zoomIn() },
    { label: 'Zoom out', icon: Minus, onClick: () => map.zoomOut() },
    { label: 'Show all trips', icon: Scan, onClick: handleShowAll },
    {
      label: 'Tilt the map',
      icon: Box,
      onClick: handleTilt,
      isPressed: isTilted,
    },
  ];

  return (
    <div className="absolute top-3 right-3 z-10 flex flex-col overflow-hidden rounded-md border bg-card shadow-card">
      {tools.map(({ label, icon: Icon, onClick, isPressed }) => (
        <Button
          key={label}
          variant="ghost"
          size="icon"
          aria-label={label}
          aria-pressed={isPressed}
          title={label}
          className="rounded-none border-b last:border-b-0 focus-visible:ring-inset aria-pressed:bg-brand aria-pressed:text-brand-foreground"
          onClick={onClick}
        >
          <Icon />
        </Button>
      ))}
    </div>
  );
}
