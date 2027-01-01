import { RouteMap } from '@/components/features/route-map/route-map';
import { Card } from '@/components/ui/card';
import type { RouteRow } from '@/services/fleet';

const LEGEND = [
  { label: 'Active', line: 'h-1 bg-white' },
  { label: 'Left late', line: 'h-1 bg-warning-300' },
  { label: 'No trip now', line: 'h-0.5 bg-white/40' },
];

export function RoutesCard({ routes }: { routes: RouteRow[] }) {
  const active = routes.filter(({ status }) => status === 'Active').length;

  return (
    <Card className="gap-1 border-transparent bg-linear-160 from-brand from-55% to-brand-end p-5 pb-3 text-brand-foreground md:col-span-6 xl:col-span-4 xl:p-4 xl:pb-3">
      <h2 className="font-semibold">
        {routes.length} Hyderabad routes, {active} active
      </h2>
      <ul className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs">
        {LEGEND.map(({ label, line }) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`w-6 rounded-full ${line}`} />
            {label}
          </li>
        ))}
      </ul>
      <RouteMap
        routes={routes}
        variant="brand"
        className="mx-auto mt-2 w-full max-w-140 xl:mt-0 xl:min-h-0 xl:max-w-none xl:flex-1"
      />
    </Card>
  );
}
