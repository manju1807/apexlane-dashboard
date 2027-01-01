export const sumBy = <T>(
  rows: readonly T[],
  getValue: (row: T) => number
): number => rows.reduce((total, row) => total + getValue(row), 0);
