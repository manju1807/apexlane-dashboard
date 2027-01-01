'use client';

import {
  expenseColumns,
  toExpenseExport,
} from '@/components/views/reports/columns';
import { ExpenseSummary } from '@/components/views/reports/expense-summary';
import ReportPage from '@/components/views/reports/report-page';
import { ReportsService } from '@/services/reports';

const getRows = (start: Date, end: Date) =>
  ReportsService.getExpenseData(start, end).sort((a, b) =>
    (b.timestamp ?? '').localeCompare(a.timestamp ?? '')
  );

export default function FuelMaintenanceReport() {
  return (
    <ReportPage
      title="Fuel & Maintenance"
      description="Newest bills first"
      getRows={getRows}
      columns={expenseColumns}
      renderSummary={(rows) => <ExpenseSummary rows={rows} />}
      toExportRow={toExpenseExport}
      exportFileName="fuel_maintenance_report"
    />
  );
}
