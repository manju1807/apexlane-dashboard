'use client';

import type { RowData } from '@tanstack/react-table';
import { animate, stagger } from 'animejs';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  SearchX,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';
import type { DataTableInstance } from './use-data-table';

const PAGE_SIZES = [5, 10, 20, 30];
const SORT_ICONS = { asc: ArrowUp, desc: ArrowDown };
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const;

interface DataTableProps<T extends RowData> {
  table: DataTableInstance<T>;
  /** Names the table for screen readers. */
  label: string;
  onRowClick?: (row: T) => void;
}

export function DataTable<T extends RowData>({
  table,
  label,
  onRowClick,
}: DataTableProps<T>) {
  const bodyRef = useRef<HTMLTableSectionElement>(null);
  const isFirstRender = useRef(true);
  const { pagination, sorting } = table.state;
  const { rows } = table.getRowModel();
  const rowCount = table.getFilteredRowModel().rows.length;
  const selectedCount = table.getSelectedRowModel().rows.length;
  const firstRow = pagination.pageIndex * pagination.pageSize;

  const range = `${firstRow + 1}–${Math.min(firstRow + pagination.pageSize, rowCount)} of ${rowCount}`;

  // biome-ignore lint/correctness/useExhaustiveDependencies: the rows enter again when the page or the order changes.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const rowElements = bodyRef.current?.children;
    if (!rowElements?.length || prefersReducedMotion()) {
      return;
    }
    const animation = animate(rowElements, {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 300,
      delay: stagger(20),
      ease: 'outQuad',
    });
    return () => {
      animation.revert();
    };
  }, [pagination.pageIndex, pagination.pageSize, sorting]);

  return (
    <div>
      <Table aria-label={label}>
        <TableHeader className="bg-accent">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => {
                const { column } = header;
                const sorted = column.getIsSorted();
                const SortIcon = sorted ? SORT_ICONS[sorted] : ChevronsUpDown;
                return (
                  <TableHead
                    key={header.id}
                    aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
                    className="h-11 px-3 text-muted-foreground first:pl-6 last:pr-6"
                  >
                    {column.getCanSort() ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-2.5 hover:bg-transparent dark:hover:bg-transparent"
                        onClick={column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                        <SortIcon className={cn(!sorted && 'opacity-50')} />
                      </Button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody ref={bodyRef}>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() ? 'selected' : undefined}
              className={cn('h-14', onRowClick && 'cursor-pointer')}
              onClick={onRowClick && (() => onRowClick(row.original))}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className="px-3 first:pl-6 last:pr-6">
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p role="status" className="sr-only">
        {rowCount === 0 ? 'No results' : `Rows ${range}`}
      </p>
      {rowCount === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>No results</EmptyTitle>
            <EmptyDescription>
              Nothing matches these filters. Change or clear them to see more.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t px-6 pt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <Select
              value={String(pagination.pageSize)}
              onValueChange={(value) => table.setPageSize(Number(value))}
            >
              <SelectTrigger size="sm" aria-label="Rows per page">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZES.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedCount > 0 && <span>{selectedCount} selected</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="tabular-nums">{range}</span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous page"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next page"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
