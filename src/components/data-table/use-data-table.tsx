import {
  type ColumnDef,
  type ColumnFiltersState,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equalsString,
  filterFn_includesString,
  globalFilteringFeature,
  metaHelper,
  type ReactTable,
  type RowData,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import { Checkbox } from '@/components/ui/checkbox';

/** Every table shows the same number of rows. */
const PAGE_SIZE = 5;

const features = tableFeatures({
  columnMeta: metaHelper<{ isNumeric?: boolean }>(),
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: {
    equalsString: filterFn_equalsString,
    includesString: filterFn_includesString,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    text: sortFn_text,
  },
});

export type DataTableColumn<T extends RowData> = ColumnDef<typeof features, T>;
export type DataTableInstance<T extends RowData> = ReactTable<
  typeof features,
  T
>;

interface UseDataTableOptions<T extends RowData> {
  /** Must keep the same identity between renders, or the table goes back to page 1. */
  data: T[];
  columns: DataTableColumn<T>[];
  isSelectable?: boolean;
  initialFilters?: ColumnFiltersState;
}

const createSelectColumn = <T extends RowData>(): DataTableColumn<T> => ({
  id: 'select',
  enableSorting: false,
  enableHiding: false,
  header: ({ table }) => {
    const isSome = table.getIsSomeRowsSelected() && 'indeterminate';
    return (
      <Checkbox
        checked={table.getIsAllRowsSelected() || isSome}
        onCheckedChange={(isChecked) =>
          table.toggleAllRowsSelected(isChecked === true)
        }
        aria-label="Select all rows"
      />
    );
  },
  cell: ({ row }) => (
    <Checkbox
      checked={row.getIsSelected()}
      onCheckedChange={(isChecked) => row.toggleSelected(isChecked === true)}
      onClick={(event) => event.stopPropagation()}
      aria-label="Select row"
    />
  ),
});

export function useDataTable<T extends RowData>({
  data,
  columns,
  isSelectable = false,
  initialFilters = [],
}: UseDataTableOptions<T>): DataTableInstance<T> {
  const allColumns = useMemo(
    () => (isSelectable ? [createSelectColumn<T>(), ...columns] : columns),
    [columns, isSelectable]
  );

  return useTable({
    features,
    data,
    columns: allColumns,
    globalFilterFn: 'includesString',
    initialState: {
      pagination: { pageIndex: 0, pageSize: PAGE_SIZE },
      columnFilters: initialFilters,
    },
  });
}
