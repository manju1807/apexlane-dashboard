import type { LucideIcon } from 'lucide-react';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { IconTile } from './icon-tile';
import { Meter } from './meter';
import { TONE_CLASSES, type Tone } from './tone';

export interface MetricCardProps {
  title: string;
  value: number;
  subtitle: string;
  icon: LucideIcon;
  tone?: Tone;
  /** How full the bar is, from 0 to 100. */
  share?: number;
  /** Must be a stable function: the number counts up again when it changes. */
  format?: (value: number) => string;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  tone = 'primary',
  share = 100,
  format,
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2 gap-y-3 p-3.5 transition-shadow hover:shadow-card-hover md:max-lg:p-3 xl:gap-y-1.5 xl:px-3.5 xl:py-3 short:gap-y-1 short:py-2.25',
        TONE_CLASSES[tone]
      )}
    >
      <div className="min-w-0">
        <p className="text-[13px]/4.5 text-muted-foreground">{title}</p>
        <p className="text-lg/7 font-semibold sm:text-2xl/8 md:text-[22px]/7 xl:leading-6.5">
          <NumberTicker value={value} format={format} />
        </p>
        <p className="text-xs/4 text-muted-foreground">{subtitle}</p>
      </div>
      <IconTile
        icon={icon}
        tone={tone}
        className="max-[359px]:hidden max-sm:size-7 max-sm:[&_svg]:size-4"
      />
      <Meter share={share} className="col-span-2 self-end" />
    </Card>
  );
}

interface MetricGridProps {
  metrics: MetricCardProps[];
  className?: string;
}

export function MetricGrid({ metrics, className }: MetricGridProps) {
  return (
    <div
      className={cn(
        'reveal grid grid-cols-2 gap-3 md:grid-cols-4 short:gap-2',
        className
      )}
    >
      {metrics.map((metric) => (
        <MetricCard key={metric.title} {...metric} />
      ))}
    </div>
  );
}
