import { formatDate } from '@/utils/formatDate';

/** A moment on one line. The year is left out to keep table columns narrow. */
export function DateTime({ value }: { value: string | null | undefined }) {
  return value ? (
    formatDate(value, 'd MMM, HH:mm')
  ) : (
    <span className="text-muted-foreground">—</span>
  );
}
