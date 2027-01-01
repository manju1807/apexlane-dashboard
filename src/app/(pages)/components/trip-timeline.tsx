import Link from 'next/link';
import { ClientOnly } from '@/components/common/client-only';
import { Card } from '@/components/ui/card';
import { TimelineRows } from './timeline-rows';

const LEGEND = [
  { label: 'On the road', mark: 'h-3 w-5 rounded-l-xs bg-info-500' },
  {
    label: 'Planned start',
    mark: 'size-3 rounded-full border-3 border-info-500',
  },
  { label: 'Delay', mark: 'w-5 border-t-3 border-dotted border-warning-500' },
];

export function TripTimeline({ total }: { total: number }) {
  return (
    <Card className="gap-0 p-5 sm:max-md:col-span-2 md:col-span-12 xl:col-span-5 xl:p-4 short:py-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">On the road now</h2>
        <Link
          href="/dashboard/trips-management"
          className="rounded-sm text-[13px] font-medium text-primary-900 hover:underline dark:text-primary-200"
        >
          All {total} trips
        </Link>
      </div>
      <p className="mb-2 text-[13px] text-muted-foreground short:hidden">
        Most delayed first
      </p>
      <ClientOnly>
        <TimelineRows />
      </ClientOnly>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground xl:mt-2">
        {LEGEND.map(({ label, mark }) => (
          <li key={label} className="flex items-center gap-2">
            <span className={mark} />
            {label}
          </li>
        ))}
      </ul>
    </Card>
  );
}
