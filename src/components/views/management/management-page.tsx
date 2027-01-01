'use client';

import MetricCard from '@/app/(pages)/dashboard/driver-management/components/metric-card';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DataTable from '@/components/views/reports/components/data-table';
import type {
  ColumnDef,
  RowSelectionState,
  SortingState,
} from '@tanstack/react-table';
import { type ComponentProps, useMemo, useState } from 'react';
import type { Status } from './status-badge';

const ALL = 'All';
// Constants, because a new array on every render makes the table jump back to page 1.
const NO_SORTING: SortingState = [];
const NO_SELECTION: RowSelectionState = {};
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T/;

interface ManagementPageProps<T> {
  title: string;
  description: string;
  metrics: ComponentProps<typeof MetricCard>[];
  rows: T[];
  columns: ColumnDef<T>[];
  statuses: Status[];
  initialStatus?: Status;
}

export default function ManagementPage<T extends { status: Status }>({
  title,
  description,
  metrics,
  rows,
  columns,
  statuses,
  initialStatus,
}: ManagementPageProps<T>) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>(initialStatus || ALL);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const showFirstPage = () =>
    setPagination((current) => ({ ...current, pageIndex: 0 }));

  // Filtered here, not in the table, so the table's row count stays correct.
  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (status === ALL || row.status === status) &&
        Object.values(row).some(
          (value) =>
            typeof value === 'string' &&
            !ISO_DATE.test(value) &&
            value.toLowerCase().includes(query)
        )
    );
  }, [rows, search, status]);

  return (
    <div className="space-y-4 p-4">
      <div>
        <h1 className="text-h4">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      <Card className="rounded-md overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-4 p-4 md:p-6">
          <Input
            type="search"
            aria-label={`Search ${title.toLowerCase()}`}
            placeholder="Search..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              showFirstPage();
            }}
            className="sm:max-w-xs"
          />
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              showFirstPage();
            }}
          >
            <SelectTrigger
              aria-label="Filter by status"
              className="sm:w-[180px]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All statuses</SelectItem>
              {statuses.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {visibleRows.length > 0 ? (
          <DataTable
            title="Results"
            data={visibleRows}
            columns={columns}
            showCheckbox={false}
            sorting={NO_SORTING}
            setSorting={() => {}}
            globalFilter=""
            setGlobalFilter={() => {}}
            pagination={pagination}
            setPagination={setPagination}
            rowSelection={NO_SELECTION}
            setRowSelection={() => {}}
          />
        ) : (
          <p className="p-6 text-center text-sm text-muted-foreground">
            Nothing matches this search and status.
          </p>
        )}
      </Card>
    </div>
  );
}
