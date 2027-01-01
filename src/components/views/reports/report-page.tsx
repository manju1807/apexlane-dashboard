'use client';

import type { RowData } from '@tanstack/react-table';
import { endOfDay, startOfDay, subDays, subMonths, subWeeks } from 'date-fns';
import { Search } from 'lucide-react';
import { type ReactNode, useMemo, useState } from 'react';
import { ClientOnly } from '@/components/common/client-only';
import { DateField } from '@/components/common/date-field';
import { Page } from '@/components/common/page';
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
  /** Metrics and a chart for the rows of the chosen dates. */
  renderSummary: (rows: T[]) => ReactNode;
  /** Content of the dialog that a row opens. */
  renderDetails: (row: T) => ReactNode;
  toExportRow: (row: T) => object;
  exportFileName: string;
}

export default function ReportPage<T extends RowData>({
  title,
  description,
  getRows,
  columns,
  renderSummary,
  renderDetails,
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

  const dateRange = (
    <div className="flex flex-wrap items-end gap-2 max-xl:rounded-md max-xl:border max-xl:bg-card max-xl:p-4 max-xl:shadow-card">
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
        size="sm"
        className="max-sm:w-full"
        onClick={() => applyRange(draft)}
      >
        <Search />
        Search
      </Button>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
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
            className="bg-card px-2.5 text-[13px] data-[state=on]:border-brand data-[state=on]:bg-brand data-[state=on]:text-brand-foreground"
          >
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );

  // The rows depend on today, so the prerendered page only has the heading.
  return (
    <Page
      title={title}
      description={description}
      actions={<ClientOnly>{dateRange}</ClientOnly>}
    >
      <ClientOnly>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[25rem_minmax(0,1fr)] xl:gap-3 xl:max-[1399px]:grid-cols-[23.25rem_minmax(0,1fr)] short:gap-2">
          {renderSummary(rows)}
        </div>
        <Card className="gap-0 overflow-hidden p-0">
          <div className="flex justify-between gap-3 p-4 xl:py-2 short:py-1">
            <SearchInput
              label="Search this report"
              value={table.state.globalFilter ?? ''}
              onValueChange={table.setGlobalFilter}
              className="md:w-60"
            />
            <ExportButton
              table={table}
              toExportRow={toExportRow}
              fileName={exportFileName}
              sheetName={title}
            />
          </div>
          <DataTable
            table={table}
            label={title}
            renderDetails={renderDetails}
          />
        </Card>
      </ClientOnly>
    </Page>
  );
}
