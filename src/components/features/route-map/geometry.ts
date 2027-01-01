export type Point = readonly [x: number, y: number];

const CORNER_RADIUS = 10;

const toText = (point: Point): string =>
  point.map((value) => value.toFixed(1)).join(',');

/** Places a position of the Hyderabad area on the map drawing. */
export const project = (latitude: number, longitude: number): Point => [
  24 + (longitude - 78.2646) * 1013,
  22 + (17.6387 - latitude) * 1062,
];

/** Joins two points with one straight and one 45 degree line, like a metro map. */
export const bend = (
  from: Point,
  to: Point,
  isDiagonalFirst: boolean
): Point[] => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const size = Math.min(Math.abs(dx), Math.abs(dy));
  const diagonal: Point = [Math.sign(dx) * size, Math.sign(dy) * size];
  const corner: Point = isDiagonalFirst
    ? [from[0] + diagonal[0], from[1] + diagonal[1]]
    : [to[0] - diagonal[0], to[1] - diagonal[1]];
  return [from, corner, to];
};

const moveTowards = (from: Point, to: Point): Point => {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const radius = Math.min(CORNER_RADIUS, length / 2);
  return [
    from[0] + ((to[0] - from[0]) / length) * radius,
    from[1] + ((to[1] - from[1]) / length) * radius,
  ];
};

/** An SVG path through the points, with rounded corners. */
export const toRoundedPath = (points: Point[]): string => {
  const corners = points
    .slice(1, -1)
    .map(
      (corner, index) =>
        `L${toText(moveTowards(corner, points[index]))}Q${toText(corner)} ${toText(moveTowards(corner, points[index + 2]))}`
    );
  return `M${toText(points[0])}${corners.join('')}L${toText(points[points.length - 1])}`;
};
