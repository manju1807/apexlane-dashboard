import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bend,
  toRoundedPath,
} from '../src/components/features/route-map/geometry.ts';

test('joins two stops with one straight and one 45 degree line', () => {
  assert.deepEqual(bend([0, 0], [30, 100], true), [
    [0, 0],
    [30, 30],
    [30, 100],
  ]);
  assert.deepEqual(bend([0, 0], [-30, 100], false), [
    [0, 0],
    [0, 70],
    [-30, 100],
  ]);
});

test('rounds every corner between the first and the last point', () => {
  const path = toRoundedPath([
    [0, 0],
    [50, 0],
    [50, 50],
  ]);
  assert.equal(path, 'M0.0,0.0L40.0,0.0Q50.0,0.0 50.0,10.0L50.0,50.0');
});
