import { formatDate } from '@/utils/formatDate';
import { ClientOnly } from './client-only';

/** A moment on one line. The year is left out to keep table columns narrow. */
export function DateTime({ value }: { value: string | null | undefined }) {
  return value ? (
    <ClientOnly>{formatDate(value, 'd MMM, HH:mm')}</ClientOnly>
  ) : (
    <span className="text-muted-foreground">—</span>
  );
}
