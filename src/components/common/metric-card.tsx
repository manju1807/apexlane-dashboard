import type { LucideIcon } from 'lucide-react';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { Card, CardContent } from '@/components/ui/card';
import { IconTile, type Tone } from './icon-tile';

export interface MetricCardProps {
  title: string;
  value: number;
  subtitle: string;
  icon: LucideIcon;
  color?: Tone;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  color,
}: MetricCardProps) {
  return (
    <Card className="py-4 transition-shadow duration-300 hover:shadow-card-hover">
      <CardContent className="flex items-start justify-between gap-3 px-4">
        <div className="min-w-0 space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">
            <NumberTicker value={value} />
          </p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <IconTile icon={icon} tone={color} />
      </CardContent>
    </Card>
  );
}

export function MetricGrid({ metrics }: { metrics: MetricCardProps[] }) {
  return (
    <div className="@container">
      <div className="reveal grid grid-cols-1 gap-4 @md:grid-cols-2 @5xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>
    </div>
  );
}
