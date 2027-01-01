import { cn } from '@/lib/utils';

interface PlateProps {
  /** A missing number shows a dash. */
  number: string | null | undefined;
  className?: string;
}

/** A vehicle number drawn as a number plate. */
export function Plate({ number, className }: PlateProps) {
  if (!number || number === '—') {
    return <span className="text-muted-foreground">—</span>;
  }
  return (
    <span
      className={cn(
        'inline-block rounded-sm border-[1.5px] border-[#16151c] bg-white pr-1.5 pl-2.5 text-xs/4.25 font-semibold tracking-wide whitespace-nowrap text-[#16151c] shadow-[inset_4px_0_0_var(--color-primary-600)] dark:border-white',
        className
      )}
    >
      {number}
    </span>
  );
}
