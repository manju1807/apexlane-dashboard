import { addDays, differenceInCalendarDays } from 'date-fns';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}T/;
// The day the mock trips were written for.
const MOCK_DAY = new Date(2024, 10, 30);

// Moves mock dates forward so MOCK_DAY is always yesterday and reports have recent data. Birth dates stay fixed.
export const shiftMockDates = <T extends object>(
  rows: T[],
  now = new Date()
): T[] => {
  const days = differenceInCalendarDays(now, MOCK_DAY) - 1;
  return rows.map(
    (row) =>
      Object.fromEntries(
        Object.entries(row).map(([field, value]) => [
          field,
          field !== 'dob' && typeof value === 'string' && ISO_DATE.test(value)
            ? addDays(new Date(value), days).toISOString().replace('.000Z', 'Z')
            : value,
        ])
      ) as T
  );
};
