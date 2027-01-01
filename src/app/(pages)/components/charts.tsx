'use client';

import { Area, AreaChart, Bar, BarChart, XAxis } from 'recharts';
import { type ChartConfig, ChartContainer } from '@/components/ui/chart';

const LIGHT_BAR =
  'color-mix(in srgb, var(--color-brand) 18%, var(--color-card))';

const WEEK = [
  { day: 'Mo', value: 30, fill: LIGHT_BAR },
  { day: 'Tu', value: 45, fill: LIGHT_BAR },
  { day: 'We', value: 35, fill: LIGHT_BAR },
  { day: 'Th', value: 25, fill: LIGHT_BAR },
  { day: 'Fr', value: 50, fill: 'var(--color-brand)' },
  { day: 'Sa', value: 30, fill: LIGHT_BAR },
  { day: 'Su', value: 35, fill: LIGHT_BAR },
];
const TREND = [30, 45, 35, 50, 40, 60].map((value) => ({ value }));
const NO_CONFIG: ChartConfig = {};

export function WeekBars() {
  return (
    <ChartContainer config={NO_CONFIG} className="aspect-auto h-full w-full">
      <BarChart
        accessibilityLayer={false}
        data={WEEK}
        margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
      >
        <XAxis
          dataKey="day"
          axisLine={false}
          tickLine={false}
          tickMargin={8}
          tick={{ fill: 'var(--color-muted-foreground)', fontSize: 14 }}
        />
        <Bar dataKey="value" radius={6} maxBarSize={32} />
      </BarChart>
    </ChartContainer>
  );
}

export function TrendArea() {
  return (
    <ChartContainer config={NO_CONFIG} className="aspect-auto h-full w-full">
      <AreaChart
        accessibilityLayer={false}
        data={TREND}
        margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="trend" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-success-500)"
              stopOpacity={0.3}
            />
            <stop
              offset="100%"
              stopColor="var(--color-success-500)"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke="var(--color-success-500)"
          strokeWidth={2}
          fill="url(#trend)"
        />
      </AreaChart>
    </ChartContainer>
  );
}
