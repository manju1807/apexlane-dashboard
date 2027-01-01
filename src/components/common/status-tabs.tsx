import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

const ALL = 'All';

interface StatusTabsProps {
  /** How many rows each status has, in the order to show. */
  counts: { status: string; count: number }[];
  value: string | undefined;
  onValueChange: (value: string | undefined) => void;
}

export function StatusTabs({ counts, value, onValueChange }: StatusTabsProps) {
  const total = counts.reduce((sum, { count }) => sum + count, 0);

  return (
    <ToggleGroup
      type="single"
      spacing={1}
      aria-label="Filter by status"
      className="w-full flex-wrap rounded-lg bg-muted p-1 md:w-fit short:p-0.5"
      value={value ?? ALL}
      onValueChange={(next) => {
        // An empty value means the active tab was pressed again.
        if (next) {
          onValueChange(next === ALL ? undefined : next);
        }
      }}
    >
      {[{ status: ALL, count: total }, ...counts].map(({ status, count }) => (
        <ToggleGroupItem
          key={status}
          value={status}
          className="h-7 grow gap-1.5 text-muted-foreground hover:bg-transparent hover:text-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-xs"
        >
          {status}
          <span className="font-normal tabular-nums">{count}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
