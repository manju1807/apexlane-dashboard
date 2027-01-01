import { Gauge, Hourglass, ShieldAlert, TriangleAlert } from 'lucide-react';
import { MetricGrid } from '@/components/common/metric-card';
import { cn } from '@/lib/utils';
import { isOverLimit, type TripAlertRow } from '@/services/reports';
import { formatDate } from '@/utils/formatDate';
import { sumBy } from '@/utils/sumBy';
import { ChartCard } from './chart-card';

const MIN_DOT_SIZE = 8;
const MINUTES_PER_PIXEL = 1.6;

const getHour = ({ timestamp }: TripAlertRow): number => {
  const date = new Date(timestamp ?? '');
  return date.getHours() + date.getMinutes() / 60;
};

interface AlertLaneProps {
  label: string;
  alerts: TripAlertRow[];
  toPercent: (hour: number) => string;
  lane: string;
  dot: string;
}

function AlertLane({ label, alerts, toPercent, lane, dot }: AlertLaneProps) {
  return (
    <>
      <span className="text-[13px]">{label}</span>
      <ul className={cn('relative h-full min-h-10 rounded-lg', lane)}>
        {alerts.map((alert) => {
          const size = MIN_DOT_SIZE + alert.duration / MINUTES_PER_PIXEL;
          const text = `${formatDate(alert.timestamp, 'd MMM, HH:mm')}, ${alert.driverName}, ${alert.duration} min`;
          return (
            <li
              key={alert.alertId}
              title={text}
              className={cn(
                'absolute top-1/2 -translate-1/2 rounded-full ring-2 ring-card',
                dot
              )}
              style={{
                left: toPercent(getHour(alert)),
                width: size,
                height: size,
              }}
            >
              <span className="sr-only">{text}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

interface AlertChartProps {
  speedAlerts: TripAlertRow[];
  idleAlerts: TripAlertRow[];
}

function AlertChart({ speedAlerts, idleAlerts }: AlertChartProps) {
  const hours = [...speedAlerts, ...idleAlerts].map(getHour);
  const first = Math.floor(Math.min(...hours));
  // One more hour keeps the last dot inside the lane.
  const last = Math.floor(Math.max(...hours)) + 1;
  const toPercent = (hour: number) =>
    `${((hour - first) / (last - first)) * 100}%`;
  const ticks = Array.from({ length: last - first }, (_, i) => first + i);

  return (
    <div className="grid flex-1 grid-cols-[4.5rem_minmax(0,1fr)] grid-rows-[1fr_1fr_1.25rem] items-center gap-x-4 gap-y-1.5">
      <AlertLane
        label="Speed"
        alerts={speedAlerts}
        toPercent={toPercent}
        lane="bg-destructive-500/10"
        dot="bg-destructive-500"
      />
      <AlertLane
        label="Long stop"
        alerts={idleAlerts}
        toPercent={toPercent}
        lane="bg-warning-500/10"
        dot="bg-warning-500"
      />
      <div
        aria-hidden="true"
        className="relative col-start-2 h-full text-xs text-muted-foreground tabular-nums"
      >
        {ticks.map((hour) => (
          <span
            key={hour}
            className="absolute"
            style={{ left: toPercent(hour) }}
          >
            {hour}:00
          </span>
        ))}
      </div>
    </div>
  );
}

export function TripAlertsSummary({ rows }: { rows: TripAlertRow[] }) {
  const speedAlerts = rows.filter(({ type }) => type === 'Speed Violation');
  const idleAlerts = rows.filter(({ type }) => type !== 'Speed Violation');
  const over = rows.filter(isOverLimit).length;
  const toShare = (count: number, total: number) =>
    total > 0 ? (count / total) * 100 : 0;

  return (
    <>
      <MetricGrid
        className="xl:grid-cols-2"
        metrics={[
          {
            title: 'Total alerts',
            value: rows.length,
            subtitle: 'In this period',
            icon: TriangleAlert,
          },
          {
            title: 'Speed alerts',
            value: speedAlerts.length,
            subtitle: 'Sent by vehicles',
            icon: Gauge,
            tone: 'destructive',
            share: toShare(speedAlerts.length, rows.length),
          },
          {
            title: 'Over the limit',
            value: over,
            subtitle: `Of ${speedAlerts.length} speed alerts`,
            icon: ShieldAlert,
            tone: 'warning',
            share: toShare(over, speedAlerts.length),
          },
          {
            title: 'Long stops',
            value: idleAlerts.length,
            subtitle: `${sumBy(idleAlerts, ({ duration }) => duration)} minutes in total`,
            icon: Hourglass,
            tone: 'info',
            share: toShare(idleAlerts.length, rows.length),
          },
        ]}
      />
      <ChartCard
        title="When alerts happened"
        legend="Bigger dot, longer alert"
        isEmpty={rows.length === 0}
      >
        <AlertChart speedAlerts={speedAlerts} idleAlerts={idleAlerts} />
      </ChartCard>
    </>
  );
}
