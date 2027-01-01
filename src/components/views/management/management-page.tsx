'use client';

import type { RowData } from '@tanstack/react-table';
import type { ReactNode } from 'react';
import {
  type MetricCardProps,
  MetricGrid,
} from '@/components/common/metric-card';
import { Page } from '@/components/common/page';
import { SearchInput } from '@/components/common/search-input';
import type { Status } from '@/components/common/status-badge';
import { StatusTabs } from '@/components/common/status-tabs';
import { DataTable } from '@/components/data-table/data-table';
import {
  type DataTableColumn,
  useDataTable,
} from '@/components/data-table/use-data-table';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ManagementPageProps<T extends RowData> {
  title: string;
  description: string;
  metrics: MetricCardProps[];
  /** Shown beside the metrics on wide screens. */
  highlights?: ReactNode;
  /** Shown above the table, across from the search. */
  legend?: ReactNode;
  rows: T[];
  /** One column must have the id "status". */
  columns: DataTableColumn<T>[];
  /** In the order to show. */
  statuses: Status[];
  /** Content of the dialog that a row opens. */
  renderDetails: (row: T) => ReactNode;
}

export default function ManagementPage<T extends RowData & { status: Status }>({
  title,
  description,
  metrics,
  highlights,
  legend,
  rows,
  columns,
  statuses,
  renderDetails,
}: ManagementPageProps<T>) {
  const table = useDataTable({ data: rows, columns });
  const status = table.state.columnFilters.find(({ id }) => id === 'status');

  return (
    <Page title={title} description={description}>
      <div
        className={cn(
          highlights &&
            'grid gap-4 xl:grid-cols-[25rem_minmax(0,1fr)] xl:gap-3 xl:max-[1399px]:grid-cols-[23.25rem_minmax(0,1fr)] short:gap-2'
        )}
      >
        <MetricGrid
          metrics={metrics}
          className={highlights ? 'xl:grid-cols-2' : undefined}
        />
        {highlights}
      </div>
      <Card className="gap-0 overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-3 p-4 xl:py-2 short:py-1">
          <SearchInput
            label={`Search ${title.toLowerCase()}`}
            value={table.state.globalFilter ?? ''}
            onValueChange={table.setGlobalFilter}
            className="md:w-60"
          />
          <StatusTabs
            counts={statuses.map((item) => ({
              status: item,
              count: rows.filter((row) => row.status === item).length,
            }))}
            value={status?.value as string | undefined}
            onValueChange={(value) =>
              table.getColumn('status')?.setFilterValue(value)
            }
          />
          {legend}
        </div>
        <DataTable table={table} label={title} renderDetails={renderDetails} />
      </Card>
    </Page>
  );
}
