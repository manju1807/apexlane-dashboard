import { cn } from '@/lib/utils';
import type { RouteRow } from '@/services/fleet';
import { HUB, MAP_VIEW, PLACE_LABELS, ROUTE_SHAPES } from './layout';

const DRAW_DELAY_MS = 90;

interface RouteMapProps {
  routes: RouteRow[];
  className?: string;
}

/** Drawn in white, for the brand card. */
export function RouteMap({ routes, className }: RouteMapProps) {
  const active = routes.filter(({ status }) => status === 'Active');
  const activeIds = active.map(({ id }) => id);
  const surface = 'var(--color-brand)';

  return (
    <svg
      viewBox={`${MAP_VIEW.left} 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
      role="img"
      aria-label={`Map of ${routes.length} Hyderabad routes. Active: ${active
        .map((route) => `${route.name}${route.isDelayed ? ' (left late)' : ''}`)
        .join(', ')}.`}
      fill="none"
      strokeLinecap="round"
      className={cn('overflow-visible', className)}
    >
      <g className="stroke-white/40">
        {ROUTE_SHAPES.filter(({ id }) => !activeIds.includes(id)).map(
          ({ id, path, stops }) => (
            <g key={id}>
              <path d={path} strokeWidth="2" />
              {stops.map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="3"
                  strokeWidth="1.5"
                  fill={surface}
                />
              ))}
            </g>
          )
        )}
      </g>
      {active.map((route, index) => {
        const shape = ROUTE_SHAPES.find(({ id }) => id === route.id);
        return (
          shape && (
            <g
              key={route.id}
              style={{
                stroke: route.isDelayed ? 'var(--color-warning-300)' : 'white',
              }}
            >
              <path
                d={shape.path}
                pathLength="1"
                strokeWidth="5"
                strokeDasharray="1 1"
                className="animate-draw"
                style={{ animationDelay: `${index * DRAW_DELAY_MS}ms` }}
              />
              {shape.stops.map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="4.5"
                  strokeWidth="3"
                  fill={surface}
                />
              ))}
            </g>
          )
        );
      })}
      <rect
        {...HUB}
        width="34"
        height="12"
        rx="6"
        strokeWidth="3"
        fill={surface}
        className="stroke-white"
      />
      <g className="fill-white text-[13px] max-md:text-[16px] xl:text-[15.5px]">
        {PLACE_LABELS.map(({ name, at, offset, anchor, isMinor }) => (
          <text
            key={name}
            x={at[0] + offset[0]}
            y={at[1] + offset[1]}
            textAnchor={anchor}
            className={isMinor ? 'max-md:hidden' : 'font-medium'}
          >
            {name}
          </text>
        ))}
      </g>
    </svg>
  );
}
