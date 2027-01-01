'use client';

import {
  toTripActivityExport,
  tripActivityColumns,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { ReportsService } from '@/services/reports';

export default function TripActivityReport() {
  return (
    <ReportPage
      title="Trip Activity"
      description="Trips created in the chosen period"
      getRows={ReportsService.getTripActivityData}
      columns={tripActivityColumns}
      toExportRow={toTripActivityExport}
      exportFileName="trip_activity_report"
    />
  );
}
