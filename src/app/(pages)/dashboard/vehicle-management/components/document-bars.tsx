import { cn } from '@/lib/utils';
import { getDocumentsStatus } from '@/utils/fleetStatus';

const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
// An expired document still shows a stub of a bar.
const MIN_SHARE = 4;

const getYearShare = (date: string | null | undefined): number => {
  const left = date ? (new Date(date).getTime() - Date.now()) / YEAR_MS : 0;
  return Math.min(100, Math.max(MIN_SHARE, left * 100));
};

interface DocumentBarProps {
  date: string | null | undefined;
  color: string;
}

function DocumentBar({ date, color }: DocumentBarProps) {
  const status = getDocumentsStatus([date]);
  return (
    <span
      className={cn(
        'h-2 rounded-full',
        color,
        status === 'Expired' && 'bg-destructive-500',
        status === 'Expiring Soon' && 'bg-warning-500'
      )}
      style={{ width: `${getYearShare(date)}%` }}
    />
  );
}

interface DocumentBarsProps {
  insurance: string | null | undefined;
  pollution: string | null | undefined;
}

/** Time left on both documents over the next 12 months. The dates have their own columns. */
export function DocumentBars({ insurance, pollution }: DocumentBarsProps) {
  return (
    <span
      aria-hidden="true"
      className="grid h-6 w-40 content-center gap-1 bg-[repeating-linear-gradient(90deg,var(--color-border)_0_1px,transparent_1px_25%)] xl:max-[1399px]:w-30"
    >
      <DocumentBar date={insurance} color="bg-brand" />
      <DocumentBar date={pollution} color="bg-info-500" />
    </span>
  );
}
