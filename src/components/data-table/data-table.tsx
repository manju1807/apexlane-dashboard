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
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { DetailContent } from '@/components/features/details/detail-parts';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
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

const SORT_ICONS = { asc: ArrowUp, desc: ArrowDown };
const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const;

const CELL_PADDING =
  'px-2 first:pl-5 last:pr-5 md:max-[1399px]:px-1.5 md:max-[1399px]:first:pl-4 md:max-[1399px]:last:pr-4 xl:first:pl-4 xl:last:pr-4';

const ROW_BUTTON = 'button[aria-haspopup="dialog"]';

const isDataCell = ({ column }: { column: { id: string } }): boolean =>
  column.id !== 'select';

interface DataTableProps<T extends RowData> {
  table: DataTableInstance<T>;
  /** Names the table for screen readers. */
  label: string;
  /** Content of the dialog that a row opens. */
  renderDetails: (row: T) => ReactNode;
  /** Runs next to opening the dialog. */
  onRowClick?: (row: T) => void;
}

export function DataTable<T extends RowData>({
  table,
  label,
  renderDetails,
  onRowClick,
}: DataTableProps<T>) {
  const bodyRef = useRef<HTMLTableSectionElement>(null);
  const isFirstRender = useRef(true);
  // The row stays after closing, so the dialog keeps its content while it fades out.
  const [details, setDetails] = useState<{
    row: T;
    opener: HTMLElement | null;
    isOpen: boolean;
  }>();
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
  }, [pagination.pageIndex, sorting]);

  const openDetails = (row: T, rowElement: HTMLElement) => {
    onRowClick?.(row);
    setDetails({
      row,
      opener: rowElement.querySelector<HTMLElement>(ROW_BUTTON),
      isOpen: true,
    });
  };

  return (
    <div className="[--head-row:2.75rem] [--row:3.5rem] md:[--head-row:2.5rem] md:[--row:3rem] xl:[--head-row:2.25rem] xl:[--row:2.75rem] short:[--head-row:2rem] short:[--row:2.4375rem]">
      {/* The height of a full page, so the pager stays in place on a short one. */}
      <div className="min-h-[calc(var(--head-row)+var(--row)*5)] border-t">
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
          <Table
            aria-label={label}
            className="tabular-nums md:max-xl:text-[13px]"
          >
            <TableHeader className="bg-accent">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => {
                    const { column } = header;
                    const sorted = column.getIsSorted();
                    const SortIcon = sorted
                      ? SORT_ICONS[sorted]
                      : ChevronsUpDown;
                    return (
                      <TableHead
                        key={header.id}
                        aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
                        className={cn(
                          'h-(--head-row) text-[13px] text-muted-foreground',
                          CELL_PADDING,
                          column.columnDef.meta?.isNumeric && 'text-right'
                        )}
                      >
                        {column.getCanSort() ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="relative px-0! text-[13px] hover:bg-transparent dark:hover:bg-transparent"
                            onClick={column.getToggleSortingHandler()}
                          >
                            <table.FlexRender header={header} />
                            <SortIcon
                              className={cn(
                                'absolute left-full size-3',
                                !sorted && 'opacity-40'
                              )}
                            />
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
                  className="h-(--row) cursor-pointer -outline-offset-2 hover:bg-brand/8 has-[[aria-haspopup=dialog]:focus-visible]:outline-2 has-[[aria-haspopup=dialog]:focus-visible]:outline-brand"
                  onClick={({ currentTarget }) =>
                    openDetails(row.original, currentTarget)
                  }
                >
                  {row.getVisibleCells().map((cell, index, cells) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        'py-0 leading-5 short:leading-4.5',
                        CELL_PADDING,
                        cell.column.columnDef.meta?.isNumeric && 'text-right'
                      )}
                    >
                      {index === cells.findIndex(isDataCell) ? (
                        // The way in for a keyboard. Its click reaches the row.
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          className="block max-w-full cursor-pointer text-left outline-none"
                        >
                          <table.FlexRender cell={cell} />
                        </button>
                      ) : (
                        <table.FlexRender cell={cell} />
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <div className="flex items-center gap-2 border-t px-5 py-3 text-[13px] text-muted-foreground xl:px-4 xl:py-1.25 short:py-0.5">
        {selectedCount > 0 ? (
          <span>{selectedCount} selected</span>
        ) : (
          rowCount > 0 && (
            <span className="max-sm:hidden">Click a row for details</span>
          )
        )}
        <span role="status" className="mr-1 ml-auto tabular-nums">
          {rowCount === 0 ? 'No rows' : range}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="xl:size-8"
          aria-label="Previous page"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="xl:size-8"
          aria-label="Next page"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight />
        </Button>
      </div>

      <Dialog
        open={details?.isOpen ?? false}
        onOpenChange={(isOpen) => details && setDetails({ ...details, isOpen })}
      >
        {details && (
          <DetailContent opener={details.opener}>
            {renderDetails(details.row)}
          </DetailContent>
        )}
      </Dialog>
    </div>
  );
}
