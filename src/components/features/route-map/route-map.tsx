import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import type { RouteRow } from '@/services/fleet';
import { HUB, MAP_VIEW, PLACE_LABELS, ROUTE_SHAPES } from './layout';

const DRAW_DELAY_MS = 90;

interface RouteMapProps {
  routes: RouteRow[];
  /** On the brand card the lines are white. On a plain card each route has a colour. */
  variant: 'brand' | 'plain';
  className?: string;
}

const PLAIN_LINES: Record<number, string> = {
  6: 'var(--color-info-500)',
  9: 'var(--color-success-500)',
};

const getLineColor = (
  { id, isDelayed }: RouteRow,
  variant: RouteMapProps['variant']
): string => {
  if (isDelayed) {
    return variant === 'brand'
      ? 'var(--color-warning-300)'
      : 'var(--color-warning-500)';
  }
  return variant === 'brand'
    ? 'white'
    : (PLAIN_LINES[id] ?? 'var(--color-brand)');
};

export function RouteMap({ routes, variant, className }: RouteMapProps) {
  const isBrand = variant === 'brand';
  const active = routes.filter(({ status }) => status === 'Active');
  const activeIds = active.map(({ id }) => id);
  const surface = isBrand ? 'var(--color-brand)' : 'var(--color-card)';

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
      <g className={isBrand ? 'stroke-white/40' : 'stroke-muted-foreground/35'}>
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
              style={{ stroke: getLineColor(route, variant) } as CSSProperties}
            >
              <path
                d={shape.path}
                pathLength="1"
                strokeWidth={isBrand ? 5 : 6}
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
        className={isBrand ? 'stroke-white' : 'stroke-brand'}
      />
      <g
        className={cn(
          'max-md:text-[16px]',
          isBrand
            ? 'fill-white text-[13px] xl:text-[15.5px]'
            : 'fill-foreground text-[11px] xl:text-[12px]'
        )}
      >
        {PLACE_LABELS.map(({ name, at, offset, anchor, isMinor }) => (
          <text
            key={name}
            x={at[0] + offset[0]}
            y={at[1] + offset[1]}
            textAnchor={anchor}
            className={cn(
              isMinor ? 'max-md:hidden' : 'font-medium',
              isMinor && !isBrand && 'fill-muted-foreground'
            )}
          >
            {name}
          </text>
        ))}
      </g>
    </svg>
  );
}
