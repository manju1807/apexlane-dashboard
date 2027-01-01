import { Plate } from '@/components/common/plate';
import { TwoLines } from '@/components/common/two-lines';
import { MAP_VIEW, ROUTE_SHAPES } from '@/components/features/route-map/layout';
import { RouteMap } from '@/components/features/route-map/route-map';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getRouteRows } from '@/services/fleet';
import { formatDate } from '@/utils/formatDate';
import type { TrackedDriver } from './driver-card';

const ROUTES = getRouteRows();

// Plates sit above their stop, unless that would cover a neighbour or a name.
const PIN_ABOVE = '-translate-x-1/2 -translate-y-[calc(100%+10px)]';
const PIN_POSITIONS: Record<number, string> = {
  1: '-translate-x-[90%] -translate-y-[calc(100%+10px)]',
  8: '-translate-x-1/2 -translate-y-[calc(100%+42px)]',
  9: '-translate-x-1/2 translate-y-3',
};

interface LiveMapProps {
  drivers: TrackedDriver[];
  selected: TrackedDriver;
}

function MapPins({ drivers, selected }: LiveMapProps) {
  return drivers.map(({ id, route }) => {
    const shape = ROUTE_SHAPES.find((item) => item.id === route?.id);
    if (!route || !shape) {
      return null;
    }
    const isSelected = id === selected.id;
    const [x, y] = shape.end;
    return (
      <span
        key={id}
        className={cn(
          'absolute',
          PIN_POSITIONS[route.id] ?? PIN_ABOVE,
          // On a phone only the chosen vehicle fits.
          isSelected ? 'z-10' : 'max-md:hidden'
        )}
        style={{
          left: `${((x - MAP_VIEW.left) / MAP_VIEW.width) * 100}%`,
          top: `${(y / MAP_VIEW.height) * 100}%`,
        }}
      >
        <Plate
          number={route.vehicle}
          className={cn(
            isSelected &&
              'border-brand bg-brand text-white shadow-[0_0_0_3px_var(--color-card),0_4px_12px_rgb(47_43_61/0.3)] dark:border-brand'
          )}
        />
      </span>
    );
  });
}

export function LiveMap({ drivers, selected }: LiveMapProps) {
  const { route, gps } = selected;
  const isSpeeding =
    route?.currentSpeed != null && route.currentSpeed > route.speedLimit;

  return (
    <Card className="gap-0 overflow-hidden bg-linear-to-b from-brand/10 to-transparent p-0 max-md:order-first md:h-full">
      <div className="relative m-auto w-full py-2 md:w-[min(100%,calc(min(100svh,56rem)-19rem))] xl:w-[min(100%,calc(min(100svh,60rem)-17rem))]">
        <div className="relative">
          <RouteMap
            routes={ROUTES}
            variant="plain"
            className="block h-auto w-full"
          />
          <MapPins drivers={drivers} selected={selected} />
        </div>
      </div>
      <div
        aria-live="polite"
        className="flex items-center justify-between gap-4 border-t bg-card px-4 py-2.5"
      >
        <TwoLines
          title={selected.fullname}
          note={
            route
              ? `${route.name}, ${route.from} to ${route.to}`
              : 'Not on a trip, so no route is shown'
          }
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
    </Card>
  );
}
