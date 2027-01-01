'use client';

import type { RowData } from '@tanstack/react-table';
import {
  type MetricCardProps,
  MetricGrid,
} from '@/components/common/metric-card';
import { PageHeader } from '@/components/common/page-header';
import { SearchInput } from '@/components/common/search-input';
import type { Status } from '@/components/common/status-badge';
import { StatusFilter } from '@/components/common/status-filter';
import { DataTable } from '@/components/data-table/data-table';
import {
  type DataTableColumn,
  useDataTable,
} from '@/components/data-table/use-data-table';
import { Card } from '@/components/ui/card';

interface ManagementPageProps<T extends RowData> {
  title: string;
  description: string;
  metrics: MetricCardProps[];
  rows: T[];
  /** One column must have the id "status". */
  columns: DataTableColumn<T>[];
  statuses: Status[];
  initialStatus?: Status;
}

export default function ManagementPage<T extends RowData>({
  title,
  description,
  metrics,
  rows,
  columns,
  statuses,
  initialStatus,
}: ManagementPageProps<T>) {
  const table = useDataTable({
    data: rows,
    columns,
    initialFilters: initialStatus
      ? [{ id: 'status', value: initialStatus }]
      : [],
  });
  const status = table.state.columnFilters.find(({ id }) => id === 'status');

  return (
    <div className="reveal space-y-4">
      <PageHeader title={title} description={description} />
      <MetricGrid metrics={metrics} />
      <Card>
        <div className="flex flex-col gap-3 px-6 sm:flex-row">
          <SearchInput
            label={`Search ${title.toLowerCase()}`}
            value={table.state.globalFilter ?? ''}
            onValueChange={table.setGlobalFilter}
            className="sm:max-w-xs"
          />
          <StatusFilter
            statuses={statuses}
            value={status?.value as string | undefined}
            onValueChange={(value) =>
              table.getColumn('status')?.setFilterValue(value)
            }
          />
        </div>
        <DataTable table={table} label={title} />
      </Card>
    </div>
  );
}
