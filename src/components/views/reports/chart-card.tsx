import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

interface ChartCardProps {
  title: string;
  /** What the colours or sizes mean. */
  legend: ReactNode;
  isEmpty: boolean;
  children: ReactNode;
}

export function ChartCard({
  title,
  legend,
  isEmpty,
  children,
}: ChartCardProps) {
  return (
    <Card className="gap-2 p-5 xl:p-4 short:py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="font-medium">{title}</h2>
        <div className="flex flex-wrap gap-x-5 text-[13px] text-muted-foreground">
          {legend}
        </div>
      </div>
      {isEmpty ? (
        <p className="m-auto py-8 text-sm text-muted-foreground">
          Nothing in this period. Choose other dates to see more.
        </p>
      ) : (
        children
      )}
    </Card>
  );
}

interface LegendItemProps {
  color: string;
  children: ReactNode;
}

export function LegendItem({ color, children }: LegendItemProps) {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-3 rounded-xs ${color}`} />
      {children}
    </span>
  );
}
