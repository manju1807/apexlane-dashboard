import { RoutesMock } from '@/constants/routes';
import { bend, type Point, project, toRoundedPath } from './geometry';

export const MAP_VIEW = { left: -28, width: 480, height: 484 };

// Three routes meet at the airport, so each one gets its own side of the stop.
const AIRPORT = project(17.2315, 78.4299);
const AIRPORT_OFFSETS: Record<number, number> = { 1: -9, 6: 0, 9: 9 };
const RING_ROAD_ROUTE = 6;
const DIAGONAL_FIRST = [8, 9, 10];

const isAirport = ([x, y]: Point): boolean =>
  Math.hypot(x - AIRPORT[0], y - AIRPORT[1]) < 1;

const placeStop = (id: number, stop: Point): Point =>
  isAirport(stop) ? [stop[0] + (AIRPORT_OFFSETS[id] ?? 0), stop[1]] : stop;

// The ring road goes around the city, not through it.
const getRingRoad = (from: Point, to: Point): Point[] => {
  const east = from[0] + 30;
  return [
    from,
    [from[0], from[1] - 70],
    [east, from[1] - 100],
    [east, to[1] + to[0] - east],
    to,
  ];
};

export interface RouteShape {
  id: number;
  path: string;
  end: Point;
  /** Stops with a circle. The airport has its own larger mark. */
  stops: Point[];
}

export const ROUTE_SHAPES: RouteShape[] = RoutesMock.map((route) => {
  const from = placeStop(
    route.id,
    project(
      route.start_location_latitude ?? 0,
      route.start_location_longitude ?? 0
    )
  );
  const to = placeStop(
    route.id,
    project(route.end_location_latitude ?? 0, route.end_location_longitude ?? 0)
  );
  const points =
    route.id === RING_ROAD_ROUTE
      ? getRingRoad(from, to)
      : bend(from, to, DIAGONAL_FIRST.includes(route.id));
  return {
    id: route.id,
    path: toRoundedPath(points),
    end: to,
    stops: [from, to].filter((stop) => stop[1] !== AIRPORT[1]),
  };
});

export const HUB = { x: AIRPORT[0] - 17, y: AIRPORT[1] - 6 };

interface PlaceLabel {
  name: string;
  at: Point;
  offset: Point;
  anchor?: 'start' | 'end';
  isMinor?: boolean;
}

export const PLACE_LABELS: PlaceLabel[] = [
  {
    name: 'Medchal',
    at: project(17.6252, 78.4801),
    offset: [-12, 4],
    anchor: 'end',
  },
  {
    name: 'Gachibowli',
    at: project(17.44, 78.3489),
    offset: [-12, 4],
    anchor: 'end',
  },
  {
    name: 'Jubilee Hills',
    at: project(17.4319, 78.4073),
    offset: [40, -18],
    anchor: 'end',
  },
  { name: 'BITS Pilani', at: project(17.5453, 78.5738), offset: [12, 4] },
  { name: 'Osmania', at: project(17.4143, 78.5284), offset: [12, 4] },
  { name: 'Begumpet', at: project(17.4449, 78.4977), offset: [-6, -12] },
  { name: 'Shamshabad, RGIA airport', at: AIRPORT, offset: [26, 4] },
  {
    name: 'Patancheru',
    at: project(17.5326, 78.2646),
    offset: [-2, -12],
    isMinor: true,
  },
  {
    name: 'Shamirpet',
    at: project(17.6387, 78.5622),
    offset: [10, 4],
    isMinor: true,
  },
  {
    name: 'Charminar',
    at: project(17.3616, 78.4747),
    offset: [10, 4],
    isMinor: true,
  },
];
