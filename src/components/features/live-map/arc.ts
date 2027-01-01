export type LngLat = [longitude: number, latitude: number];

const SEGMENTS = 48;
// How far the middle of the line moves sideways, as a share of its length.
const CURVE = 0.18;

/**
 * A soft curve between two places.
 * shortcut: does not follow the streets, use the lines of a routing service once the app has one.
 */
export const toArc = (from: LngLat, to: LngLat): LngLat[] => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const control: LngLat = [
    (from[0] + to[0]) / 2 - dy * CURVE,
    (from[1] + to[1]) / 2 + dx * CURVE,
  ];
  return Array.from({ length: SEGMENTS + 1 }, (_, index) => {
    const t = index / SEGMENTS;
    const at = (axis: 0 | 1) =>
      (1 - t) ** 2 * from[axis] +
      2 * (1 - t) * t * control[axis] +
      t ** 2 * to[axis];
    return [at(0), at(1)];
  });
};

/** The place at a share of the line, from 0 to 1. */
export const pointAlong = (line: LngLat[], share: number): LngLat => {
  const position = Math.min(1, Math.max(0, share)) * (line.length - 1);
  const index = Math.min(Math.floor(position), line.length - 2);
  const [from, to] = [line[index], line[index + 1]];
  const rest = position - index;
  return [
    from[0] + (to[0] - from[0]) * rest,
    from[1] + (to[1] - from[1]) * rest,
  ];
};

/** South-west and north-east corners around all points. */
export const getBounds = (points: LngLat[]): [LngLat, LngLat] => {
  const longitudes = points.map(([longitude]) => longitude);
  const latitudes = points.map(([, latitude]) => latitude);
  return [
    [Math.min(...longitudes), Math.min(...latitudes)],
    [Math.max(...longitudes), Math.max(...latitudes)],
  ];
};
