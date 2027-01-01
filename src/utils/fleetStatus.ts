import type { Trip } from '@/types';

const MINUTE_MS = 60 * 1000;
const DELAY_LIMIT_MS = 15 * MINUTE_MS;
const EXPIRY_WARNING_MS = 30 * 24 * 60 * 60 * 1000;

export type TripStatus = 'Scheduled' | 'In Progress' | 'Completed';
export type DocumentsStatus = 'Valid' | 'Expiring Soon' | 'Expired';

export const getTripStatus = (
  trip: Pick<Trip, 'start_time' | 'end_time'>
): TripStatus => {
  if (trip.end_time) {
    return 'Completed';
  }
  return trip.start_time ? 'In Progress' : 'Scheduled';
};

export const isTripDelayed = (
  trip: Pick<Trip, 'scheduled_start_time' | 'start_time'>
): boolean => {
  if (!trip.scheduled_start_time || !trip.start_time) {
    return false;
  }
  return (
    new Date(trip.start_time).getTime() -
      new Date(trip.scheduled_start_time).getTime() >
    DELAY_LIMIT_MS
  );
};

interface Departure {
  scheduledStart?: string | null;
  start?: string | null;
}

/** How long after the plan a trip left. Zero when it was early or has not left. */
export const getMinutesLate = ({ scheduledStart, start }: Departure): number =>
  scheduledStart && start
    ? Math.max(
        0,
        Math.round(
          (new Date(start).getTime() - new Date(scheduledStart).getTime()) /
            MINUTE_MS
        )
      )
    : 0;

// A missing date counts as expired, the same as driver licences.
export const getDocumentsStatus = (
  expiryDates: (string | null | undefined)[],
  now = new Date()
): DocumentsStatus => {
  const timeLeft = Math.min(
    ...expiryDates.map((date) =>
      date ? new Date(date).getTime() - now.getTime() : Number.NEGATIVE_INFINITY
    )
  );
  if (timeLeft < 0) {
    return 'Expired';
  }
  return timeLeft <= EXPIRY_WARNING_MS ? 'Expiring Soon' : 'Valid';
};
