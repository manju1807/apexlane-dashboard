import type { RowData } from '@tanstack/react-table';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getTodayDate } from '@/utils/getTodayDate';
import { exportTableData } from '@/utils/tableExport';
import type { DataTableInstance } from './use-data-table';

interface ExportButtonProps<T extends RowData> {
  table: DataTableInstance<T>;
  toExportRow: (row: T) => object;
  fileName: string;
  sheetName: string;
}

/** Exports the selected rows, or every row that matches the filters. */
export function ExportButton<T extends RowData>({
  table,
  toExportRow,
  fileName,
  sheetName,
}: ExportButtonProps<T>) {
  const [hasError, setHasError] = useState(false);
  const filtered = table.getFilteredRowModel().rows;

  const handleExport = async () => {
    const selected = table.getSelectedRowModel().rows;
    const rows = selected.length > 0 ? selected : filtered;
    setHasError(false);
    try {
      await exportTableData({
        data: rows.map(({ original }) => toExportRow(original)),
        filename: `${fileName}-${getTodayDate()}`,
        sheetName,
      });
    } catch (error: unknown) {
      console.error(error);
      setHasError(true);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Button
        variant="brand"
        onClick={handleExport}
        disabled={filtered.length === 0}
      >
        <Download />
        Export
      </Button>
      {hasError && (
        <p role="alert" className="text-xs text-destructive">
          Export failed. Reload and try again.
        </p>
      )}
    </div>
  );
}
