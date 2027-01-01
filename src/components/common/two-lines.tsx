import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TwoLinesProps {
  title: ReactNode;
  note: ReactNode;
  noteClassName?: string;
  className?: string;
}

/** A value with a smaller note under it, as used in table cells. */
export function TwoLines({
  title,
  note,
  noteClassName,
  className,
}: TwoLinesProps) {
  return (
    <span className={cn('block min-w-0', className)}>
      <span className="block truncate font-medium">{title}</span>
      <span
        className={cn(
          'block truncate text-xs/4 font-normal text-muted-foreground',
          noteClassName
        )}
      >
        {note}
      </span>
    </span>
  );
}
