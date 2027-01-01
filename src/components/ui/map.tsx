'use client';

// Adapted from mapcn (https://www.mapcn.dev). Only what this app uses is kept,
// and the worker comes from the app itself instead of a CDN.

import {
  type MapOptions,
  Marker,
  type PositionAnchor,
  Map as StreetMap,
  type StyleSpecification,
  setWorkerUrl,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

setWorkerUrl(
  new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href
);

interface MapContextValue {
  map: StreetMap;
  /** Goes up each time a style has loaded. Zero until then. */
  styleVersion: number;
}

const MapContext = createContext<MapContextValue | null>(null);

export const useMap = (): MapContextValue => {
  const context = useContext(MapContext);
  if (!context) {
    throw new Error('useMap must be used inside MapCanvas');
  }
  return context;
};

export type MapCanvasOptions = Omit<MapOptions, 'container' | 'style'>;

interface MapCanvasProps {
  styleUrl: string;
  /** Must be a stable function: the style loads again when it changes. */
  transformStyle: (style: StyleSpecification) => StyleSpecification;
  /** Only read once, when the map is made. */
  options: MapCanvasOptions;
  /** Shown over the map when it cannot load. */
  fallback: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function MapCanvas({
  styleUrl,
  transformStyle,
  options,
  fallback,
  className,
  children,
}: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [initialOptions] = useState(options);
  const [map, setMap] = useState<StreetMap | null>(null);
  const [styleVersion, setStyleVersion] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }
    let instance: StreetMap;
    try {
      instance = new StreetMap({
        ...initialOptions,
        container: containerRef.current,
        attributionControl: { compact: true },
      });
    } catch (error) {
      // The browser has no WebGL.
      console.error('The map could not start:', error);
      setHasFailed(true);
      return;
    }
    instance.on('style.load', () => {
      setHasFailed(false);
      setStyleVersion((version) => version + 1);
    });
    instance.on('error', ({ error }) => {
      console.error('Map error:', error);
      // A single missing tile is fine. Without a style there is no map at all.
      if (!instance.isStyleLoaded() && !instance.getStyle()?.layers.length) {
        setHasFailed(true);
      }
    });
    setMap(instance);
    return () => {
      instance.remove();
      setMap(null);
      setStyleVersion(0);
    };
  }, [initialOptions]);

  useEffect(() => {
    // Nothing can be drawn until the new style has loaded.
    setStyleVersion(0);
    map?.setStyle(styleUrl, {
      diff: false,
      transformStyle: (_previous, next) => transformStyle(next),
    });
  }, [map, styleUrl, transformStyle]);

  return (
    <div className={cn('relative', className)}>
      <div ref={containerRef} className="size-full" />
      {hasFailed && fallback}
      {map && (
        <MapContext.Provider value={{ map, styleVersion }}>
          {children}
        </MapContext.Provider>
      )}
    </div>
  );
}

interface MapMarkerProps {
  /** Must keep the same identity between renders. */
  position: [longitude: number, latitude: number];
  anchor?: PositionAnchor;
  /** Lifts the marker over its neighbours. */
  isRaised?: boolean;
  children: ReactNode;
}

export function MapMarker({
  position,
  anchor = 'center',
  isRaised = false,
  children,
}: MapMarkerProps) {
  const { map } = useMap();
  const [marker] = useState(() =>
    new Marker({ element: document.createElement('div'), anchor }).setLngLat(
      position
    )
  );

  useEffect(() => {
    marker.addTo(map);
    // The content names itself.
    marker.getElement().removeAttribute('aria-label');
    marker.getElement().removeAttribute('role');
    return () => {
      marker.remove();
    };
  }, [map, marker]);

  useEffect(() => {
    marker.setLngLat(position);
  }, [marker, position]);

  useEffect(() => {
    marker.getElement().style.zIndex = isRaised ? '2' : '';
  }, [marker, isRaised]);

  return createPortal(children, marker.getElement());
}
