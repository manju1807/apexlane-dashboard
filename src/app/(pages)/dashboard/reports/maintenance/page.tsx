'use client';

import {
  expenseColumns,
  toExpenseExport,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { ReportsService } from '@/services/reports';

export default function FuelMaintenanceReport() {
  return (
    <ReportPage
      title="Fuel & Maintenance"
      description="Fuel bills and service costs for every trip"
      getRows={ReportsService.getExpenseData}
      columns={expenseColumns}
      toExportRow={toExpenseExport}
      exportFileName="fuel_maintenance_report"
    />
  );
}
