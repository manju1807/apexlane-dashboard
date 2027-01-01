import { eachDayOfInterval, format, subDays } from 'date-fns';
import { Fuel, Gauge, IndianRupee, Wrench } from 'lucide-react';
import { MetricGrid } from '@/components/common/metric-card';
import { cn } from '@/lib/utils';
import type { ExpenseRow } from '@/services/reports';
import { formatRupees } from '@/utils/formatRupees';
import { sumBy } from '@/utils/sumBy';
import { ChartCard, LegendItem } from './chart-card';

// shortcut: a longer period only shows its last days, group by month once real data covers more.
const MAX_DAYS = 31;

const getAmount = ({ amount }: ExpenseRow): number => amount;
const isFuel = ({ type }: ExpenseRow): boolean => type === 'Fuel';
const isService = (row: ExpenseRow): boolean => !isFuel(row);
const formatLitres = (value: number): string => `${value.toFixed(1)} L`;

const getDailyTotals = (rows: ExpenseRow[]) => {
  const times = rows.map(({ timestamp }) =>
    new Date(timestamp ?? '').getTime()
  );
  const last = new Date(Math.max(...times));
  const first = Math.max(
    Math.min(...times),
    subDays(last, MAX_DAYS - 1).getTime()
  );
  return eachDayOfInterval({ start: first, end: last }).map((day) => {
    const ofDay = rows.filter(
      ({ timestamp }) =>
        new Date(timestamp ?? '').toDateString() === day.toDateString()
    );
    return {
      day,
      fuel: sumBy(ofDay.filter(isFuel), getAmount),
      service: sumBy(ofDay.filter(isService), getAmount),
    };
  });
};

function SpendingChart({ rows }: { rows: ExpenseRow[] }) {
  const days = getDailyTotals(rows);
  const highest = Math.max(...days.map(({ fuel, service }) => fuel + service));
  // The highest column leaves room for the 1rem label on top of it.
  const toHeight = (amount: number) =>
    `calc((100% - 1rem) * ${highest > 0 ? amount / highest : 0})`;

  return (
    <ul className="flex min-h-44 flex-1 gap-1 sm:gap-2 xl:min-h-24 short:min-h-20">
      {days.map(({ day, fuel, service }) => {
        const total = fuel + service;
        return (
          <li
            key={day.getTime()}
            className="flex min-w-0 flex-1 flex-col items-center text-xs/4 text-muted-foreground tabular-nums"
          >
            <span className="sr-only">
              {format(day, 'd MMMM')}: {formatRupees(total)}
            </span>
            <span className="flex min-h-0 w-full max-w-11 flex-1 flex-col justify-end">
              <span
                aria-hidden="true"
                className="h-4 self-center max-sm:invisible"
              >
                {total > 0 && `${(total / 1000).toFixed(1)}k`}
              </span>
              <span
                className="rounded-t-lg bg-linear-to-t from-warning-500 to-warning-300"
                style={{ height: toHeight(fuel) }}
              />
              <span
                className={cn(
                  'bg-linear-to-t from-brand to-brand-end',
                  fuel === 0 && 'rounded-t-lg'
                )}
                style={{ height: toHeight(service) }}
              />
            </span>
            <span aria-hidden="true">{format(day, 'd')}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function ExpenseSummary({ rows }: { rows: ExpenseRow[] }) {
  const fuelRows = rows.filter((row) => row.type === 'Fuel');
  const serviceRows = rows.filter(isService);
  const fuelCost = sumBy(fuelRows, getAmount);
  const serviceCost = sumBy(serviceRows, getAmount);
  const total = fuelCost + serviceCost;
  const litres = sumBy(fuelRows, ({ quantity }) => quantity);
  const toShare = (amount: number) => (total > 0 ? (amount / total) * 100 : 0);

  return (
    <>
      <MetricGrid
        className="xl:grid-cols-2"
        metrics={[
          {
            title: 'Total spent',
            value: total,
            format: formatRupees,
            subtitle: `${rows.length} bills`,
            icon: IndianRupee,
            tone: 'success',
          },
          {
            title: 'Service',
            value: serviceCost,
            format: formatRupees,
            subtitle: `${serviceRows.length} services`,
            icon: Wrench,
            share: toShare(serviceCost),
          },
          {
            title: 'Fuel',
            value: fuelCost,
            format: formatRupees,
            subtitle: `${fuelRows.length} fills`,
            icon: Fuel,
            tone: 'warning',
            share: toShare(fuelCost),
          },
          {
            title: 'Fuel filled',
            value: litres,
            format: formatLitres,
            subtitle:
              litres > 0
                ? `${formatRupees(fuelCost / litres)} per litre`
                : 'No fills',
            icon: Gauge,
            tone: 'info',
          },
        ]}
      />
      <ChartCard
        title="Spending per day"
        legend={
          <>
            <LegendItem color="bg-brand">Service</LegendItem>
            <LegendItem color="bg-warning-500">Fuel</LegendItem>
          </>
        }
        isEmpty={rows.length === 0}
      >
        <SpendingChart rows={rows} />
      </ChartCard>
    </>
  );
}
