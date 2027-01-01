import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getBounds,
  pointAlong,
  toArc,
} from '../src/components/features/live-map/arc.ts';
import {
  applyPalette,
  MAP_PALETTES,
} from '../src/components/features/live-map/map-style.ts';

test('an arc starts and ends at its stops', () => {
  const line = toArc([78.4, 17.2], [78.3, 17.4]);
  assert.deepEqual(line[0], [78.4, 17.2]);
  assert.deepEqual(line.at(-1), [78.3, 17.4]);
});

test('finds places along a line, also past its ends', () => {
  const line = [
    [0, 0],
    [10, 0],
    [10, 10],
  ];
  assert.deepEqual(pointAlong(line, 0.25), [5, 0]);
  assert.deepEqual(pointAlong(line, 1), [10, 10]);
  assert.deepEqual(pointAlong(line, 2), [10, 10]);
});

test('bounds hold every point', () => {
  assert.deepEqual(
    getBounds([
      [3, 9],
      [1, 12],
      [2, 4],
    ]),
    [
      [1, 4],
      [3, 12],
    ]
  );
});

test('repaints the street map and leaves hidden layers alone', () => {
  const colors = MAP_PALETTES.dark;
  const hidden = { id: 'housenumber', type: 'symbol', paint: {} };
  const { layers } = applyPalette(
    {
      version: 8,
      sources: {},
      layers: [
        { id: 'background', type: 'background' },
        { id: 'water', type: 'fill', 'source-layer': 'water' },
        {
          id: 'road_mot_fill_noramp',
          type: 'line',
          'source-layer': 'roads',
          paint: { 'line-width': 3 },
        },
        hidden,
      ],
    },
    colors
  );
  assert.equal(layers[0].paint['background-color'], colors.land);
  assert.equal(layers[1].paint['fill-color'], colors.water);
  assert.deepEqual(layers[2].paint, {
    'line-width': 3,
    'line-color': colors.mainRoad,
  });
  assert.equal(layers[3], hidden);
});
