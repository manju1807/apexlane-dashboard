'use client';

import {
  toTripAlertExport,
  tripAlertColumns,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { ReportsService } from '@/services/reports';

export default function TripAlertsReport() {
  return (
    <ReportPage
      title="Trip Alerts"
      description="Speed violations and long idle times"
      getRows={ReportsService.getTripAlertsData}
      columns={tripAlertColumns}
      toExportRow={toTripAlertExport}
      exportFileName="trip_alerts_report"
    />
  );
}
