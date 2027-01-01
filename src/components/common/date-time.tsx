import { formatDate } from '@/utils/formatDate';

/** Shows the time under the date, which keeps table columns narrow. */
export function DateTime({ value }: { value: string | null | undefined }) {
  if (!value) {
    return '—';
  }
  return (
    <div>
      <p>{formatDate(value)}</p>
      <p className="text-xs text-muted-foreground">
        {formatDate(value, 'hh:mm a')}
      </p>
    </div>
  );
}
