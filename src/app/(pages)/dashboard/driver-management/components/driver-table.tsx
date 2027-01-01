'use client';

import { Columns3, RotateCcw } from 'lucide-react';
import { SearchInput } from '@/components/common/search-input';
import { StatusFilter } from '@/components/common/status-filter';
import { DataTable } from '@/components/data-table/data-table';
import { ExportButton } from '@/components/data-table/export-button';
import { useDataTable } from '@/components/data-table/use-data-table';
import { DriverDetails } from '@/components/features/details/driver-details';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { EnhancedDriver } from '@/types';
import { DRIVER_STATUS_LABELS } from '@/utils/driverStatus';
import { columns } from './columns-def';

interface DriverTableProps {
  data: EnhancedDriver[];
  onDriverSelect: (driverId: number) => void;
}

const STATUS_OPTIONS = ['On Trip', 'Available', 'Offline'];

const toExportRow = (driver: EnhancedDriver) => ({
  ID: driver.id,
  Name: driver.fullname,
  Status: DRIVER_STATUS_LABELS[driver.status],
  Contact: driver.contact,
  License: driver.license_number ?? '',
  'Current Vehicle': driver.currentVehicle?.vehicle_number ?? 'Unassigned',
  'Safety Score (%)': driver.metrics.safetyMetrics.safetyRating,
  'On-Time Rate (%)': driver.metrics.tripMetrics.onTimeRate ?? 'N/A',
  Region: driver.state ?? '',
});

export function DriverTable({ data, onDriverSelect }: DriverTableProps) {
  const table = useDataTable({
    data,
    columns,
    isSelectable: true,
  });
  const status = table.state.columnFilters.find(({ id }) => id === 'status');

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-center gap-3 p-4 xl:py-2 short:py-1">
        <SearchInput
          label="Search drivers"
          value={table.state.globalFilter ?? ''}
          onValueChange={table.setGlobalFilter}
          className="sm:w-60"
        />
        <StatusFilter
          statuses={STATUS_OPTIONS}
          value={status?.value as string | undefined}
          onValueChange={(value) =>
            table.getColumn('status')?.setFilterValue(value)
          }
        />
        <Button
          variant="outline"
          size="icon"
          aria-label="Clear filters"
          onClick={() => {
            table.setGlobalFilter('');
            table.resetColumnFilters();
          }}
        >
          <RotateCcw />
        </Button>
        <div className="flex gap-3 sm:ml-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Columns3 />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllLeafColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(isVisible) =>
                      column.toggleVisibility(isVisible)
                    }
                  >
                    {String(column.columnDef.header)}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <ExportButton
            table={table}
            toExportRow={toExportRow}
            fileName="driversData"
            sheetName="Drivers"
          />
        </div>
      </div>
      <DataTable
        table={table}
        label="Drivers"
        renderDetails={(driver) => <DriverDetails driver={driver} />}
        onRowClick={(driver) => onDriverSelect(driver.id)}
      />
    </Card>
  );
}
