'use client';

import { useIsClient } from '@/hooks/use-is-client';
import { cn } from '@/lib/utils';
import { getRecentServiceCosts } from '@/services';
import { formatDate } from '@/utils/formatDate';
import { formatRupees } from '@/utils/formatRupees';

// Keeps the smallest bill visible next to the largest.
const MIN_BAR_SHARE = 4;

/** The last 7 days depend on today, so the bars only show in the browser. */
export function ServiceCosts() {
  const isClient = useIsClient();
  const costs = isClient ? getRecentServiceCosts() : [];
  const highest = Math.max(...costs.map(({ amount }) => amount));
  const total = costs.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <>
      <p className="min-h-5 text-[13px] text-muted-foreground short:hidden">
        {isClient &&
          `${formatRupees(total)} spent on ${costs.length} services in the last 7 days`}
      </p>
      <ul
        aria-label="Cost of each service"
        className="mt-2 mb-4 flex min-h-36 flex-1 items-stretch gap-1.5 md:gap-2 xl:mb-3 xl:min-h-0"
      >
        {costs.map(({ id, date, amount }) => {
          const isHighest = amount === highest;
          return (
            <li
              key={id}
              className="flex min-w-0 flex-1 flex-col items-center text-[11px]/4 whitespace-nowrap text-muted-foreground"
            >
              <span
                className={cn(
                  isHighest ? 'font-semibold text-foreground' : 'sr-only'
                )}
              >
                {formatRupees(amount)}
              </span>
              <span className="flex min-h-0 w-full flex-1 items-end justify-center py-1">
                <span
                  className={cn(
                    'w-full max-w-14 rounded-lg',
                    isHighest
                      ? 'bg-linear-to-t from-brand to-brand-end'
                      : 'bg-primary-200 dark:bg-primary-500/40'
                  )}
                  style={{
                    height: `${Math.max(MIN_BAR_SHARE, (amount / highest) * 100)}%`,
                  }}
                />
              </span>
              <span>
                {formatDate(date, 'd')}
                <span className="sr-only">{formatDate(date, ' MMMM')}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
