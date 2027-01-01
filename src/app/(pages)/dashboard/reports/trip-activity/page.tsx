'use client';

import { TripDetails } from '@/components/features/details/trip-details';
import {
  toTripActivityExport,
  tripActivityColumns,
} from '@/components/views/reports/columns';
import ReportPage from '@/components/views/reports/report-page';
import { TripActivitySummary } from '@/components/views/reports/trip-activity-summary';
import { getTripRow } from '@/services/fleet';
import { ReportsService, type TripActivityRow } from '@/services/reports';

const getRows = (start: Date, end: Date) =>
  ReportsService.getTripActivityData(start, end).sort(
    (a, b) => b.totalIdleTime - a.totalIdleTime
  );

const renderDetails = ({ tripId }: TripActivityRow) => {
  const trip = getTripRow(tripId);
  return trip && <TripDetails trip={trip} />;
};

export default function TripActivityReport() {
  return (
    <ReportPage
      title="Trip Activity"
      description="Longest waiting trips first"
      getRows={getRows}
      columns={tripActivityColumns}
      renderSummary={(rows) => <TripActivitySummary rows={rows} />}
      renderDetails={renderDetails}
      toExportRow={toTripActivityExport}
      exportFileName="trip_activity_report"
    />
  );
}
