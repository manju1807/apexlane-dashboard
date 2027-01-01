import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getDocumentsStatus,
  getMinutesLate,
  getTripStatus,
  isTripDelayed,
} from '../src/utils/fleetStatus.ts';

const at = (time) => `2026-12-31T${time}:00Z`;

test('derives trip status from start and end times', () => {
  assert.equal(getTripStatus({ start_time: null }), 'Scheduled');
  assert.equal(
    getTripStatus({ start_time: at('08:00'), end_time: null }),
    'In Progress'
  );
  assert.equal(
    getTripStatus({ start_time: at('08:00'), end_time: at('09:00') }),
    'Completed'
  );
});

test('counts a trip as delayed only when it starts over 15 minutes late', () => {
  const scheduled_start_time = at('08:00');
  assert.equal(
    isTripDelayed({ scheduled_start_time, start_time: at('08:15') }),
    false
  );
  assert.equal(
    isTripDelayed({ scheduled_start_time, start_time: at('08:16') }),
    true
  );
  assert.equal(
    isTripDelayed({ scheduled_start_time, start_time: null }),
    false
  );
});

test('reports the worst status among vehicle documents', () => {
  const now = new Date(at('00:00'));
  const valid = '2027-06-30T00:00:00Z';
  assert.equal(getDocumentsStatus([valid, valid], now), 'Valid');
  assert.equal(
    getDocumentsStatus([valid, '2027-01-30T00:00:00Z'], now),
    'Expiring Soon'
  );
  assert.equal(
    getDocumentsStatus(['2027-01-30T00:00:00Z', '2026-12-30T00:00:00Z'], now),
    'Expired'
  );
  assert.equal(getDocumentsStatus([valid, null], now), 'Expired');
});

test('counts the minutes a trip left after the plan', () => {
  const scheduledStart = at('08:00');
  assert.equal(getMinutesLate({ scheduledStart, start: at('08:25') }), 25);
  assert.equal(getMinutesLate({ scheduledStart, start: at('07:50') }), 0);
  assert.equal(getMinutesLate({ scheduledStart, start: null }), 0);
});
