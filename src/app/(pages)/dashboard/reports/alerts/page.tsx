'use client';

import { AlertDetails } from '@/components/features/details/alert-details';
import {
  toTripAlertExport,
  tripAlertColumns,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { TripAlertsSummary } from '@/components/views/reports/trip-alerts-summary';
import { isOverLimit, ReportsService } from '@/services/reports';

const getRows = (start: Date, end: Date) =>
  ReportsService.getTripAlertsData(start, end).sort(
    (a, b) =>
      Number(isOverLimit(b)) - Number(isOverLimit(a)) ||
      (b.timestamp ?? '').localeCompare(a.timestamp ?? '')
  );

export default function TripAlertsReport() {
  return (
    <ReportPage
      title="Trip Alerts"
      description="Over the limit first, then newest"
      getRows={getRows}
      columns={tripAlertColumns}
      renderSummary={(rows) => <TripAlertsSummary rows={rows} />}
      renderDetails={(alert) => <AlertDetails alert={alert} />}
      toExportRow={toTripAlertExport}
      exportFileName="trip_alerts_report"
    />
  );
}
