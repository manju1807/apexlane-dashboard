import { format } from 'date-fns';

export const formatDate = (
  date: string | null | undefined,
  pattern = 'dd MMM yyyy'
): string => (date ? format(new Date(date), pattern) : '—');
