'use client';

import type { RowData } from '@tanstack/react-table';
import { endOfDay, startOfDay, subDays, subMonths, subWeeks } from 'date-fns';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DateField } from '@/components/common/date-field';
import { PageHeader } from '@/components/common/page-header';
import { SearchInput } from '@/components/common/search-input';
import { DataTable } from '@/components/data-table/data-table';
import { ExportButton } from '@/components/data-table/export-button';
import {
  type DataTableColumn,
  useDataTable,
} from '@/components/data-table/use-data-table';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface DateRange {
  start: Date;
  end: Date;
}

const QUICK_RANGES: Record<string, (today: Date) => DateRange> = {
  Today: (today) => ({ start: today, end: today }),
  Yesterday: (today) => ({ start: subDays(today, 1), end: subDays(today, 1) }),
  'Last Week': (today) => ({ start: subWeeks(today, 1), end: today }),
  'Last Month': (today) => ({ start: subMonths(today, 1), end: today }),
};
const DEFAULT_RANGE = 'Last Month';

interface ReportPageProps<T extends RowData> {
  title: string;
  description: string;
  /** Must be a stable function: the rows are read again when it changes. */
  getRows: (start: Date, end: Date) => T[];
  columns: DataTableColumn<T>[];
  toExportRow: (row: T) => object;
  exportFileName: string;
}

export default function ReportPage<T extends RowData>({
  title,
  description,
  getRows,
  columns,
  toExportRow,
  exportFileName,
}: ReportPageProps<T>) {
  const [draft, setDraft] = useState(() =>
    QUICK_RANGES[DEFAULT_RANGE](new Date())
  );
  const [range, setRange] = useState(draft);
  const [quickRange, setQuickRange] = useState(DEFAULT_RANGE);

  const rows = useMemo(
    () => getRows(startOfDay(range.start), endOfDay(range.end)),
    [getRows, range]
  );
  const table = useDataTable({
    data: rows,
    columns,
    pageSize: 5,
    isSelectable: true,
  });

  const applyRange = (next: DateRange) => {
    setDraft(next);
    setRange(next);
    // Selected rows are remembered by position, and the positions change.
    table.resetRowSelection(true);
  };

  const handleDraftChange = (change: Partial<DateRange>) => {
    setDraft({ ...draft, ...change });
    setQuickRange('');
  };

  return (
    <div className="reveal space-y-4">
      <PageHeader title={title} description={description} />
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-4 px-6">
          <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">
            <DateField
              label="Start date"
              value={draft.start}
              onValueChange={(start) => handleDraftChange({ start })}
              disabled={{ after: draft.end }}
            />
            <DateField
              label="End date"
              value={draft.end}
              onValueChange={(end) => handleDraftChange({ end })}
              disabled={{ before: draft.start }}
            />
            <Button
              variant="brand"
              className="w-full sm:w-auto"
              onClick={() => applyRange(draft)}
            >
              <Search />
              Search
            </Button>
          </div>
          <ToggleGroup
            type="single"
            variant="outline"
            spacing={2}
            aria-label="Quick date range"
            className="flex-wrap"
            value={quickRange}
            onValueChange={(name) => {
              if (name) {
                setQuickRange(name);
                applyRange(QUICK_RANGES[name](new Date()));
              }
            }}
          >
            {Object.keys(QUICK_RANGES).map((name) => (
              <ToggleGroupItem
                key={name}
                value={name}
                className="data-[state=on]:border-brand data-[state=on]:bg-brand data-[state=on]:text-brand-foreground"
              >
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </Card>
      <Card>
        <div className="flex flex-col justify-between gap-3 px-6 sm:flex-row">
          <SearchInput
            label="Search this report"
            value={table.state.globalFilter ?? ''}
            onValueChange={table.setGlobalFilter}
            className="sm:max-w-xs"
          />
          <ExportButton
            table={table}
            toExportRow={toExportRow}
            fileName={exportFileName}
            sheetName={title}
          />
        </div>
        <DataTable table={table} label={title} />
      </Card>
    </div>
  );
}
