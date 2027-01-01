import assert from 'node:assert/strict';
import test from 'node:test';
import { shiftMockDates } from '../src/utils/shiftMockDates.ts';

test('moves the mock day to yesterday and leaves other fields alone', () => {
  const rows = [
    {
      id: 1,
      end_time: null,
      dob: '1988-05-15T00:00:00Z',
      at: '2024-11-30T08:05:00Z',
    },
    { id: 2, end_time: null, bill: 'HP/2024/2', at: '2024-11-25T08:05:00Z' },
  ];
  const shifted = shiftMockDates(rows, new Date(2027, 0, 1, 9));

  assert.deepEqual(shifted, [
    { ...rows[0], at: '2026-12-31T08:05:00Z' },
    { ...rows[1], at: '2026-12-26T08:05:00Z' },
  ]);
  assert.equal(rows[0].at, '2024-11-30T08:05:00Z');
});
