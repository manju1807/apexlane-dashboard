'use client';

import {
  toTripActivityExport,
  tripActivityColumns,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { TripActivitySummary } from '@/components/views/reports/trip-activity-summary';
import { ReportsService } from '@/services/reports';

const getRows = (start: Date, end: Date) =>
  ReportsService.getTripActivityData(start, end).sort(
    (a, b) => b.totalIdleTime - a.totalIdleTime
  );

export default function TripActivityReport() {
  return (
    <ReportPage
      title="Trip Activity"
      description="Longest waiting trips first"
      getRows={getRows}
      columns={tripActivityColumns}
      renderSummary={(rows) => <TripActivitySummary rows={rows} />}
      toExportRow={toTripActivityExport}
      exportFileName="trip_activity_report"
    />
  );
}
