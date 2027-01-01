'use client';

import {
  CircleCheck,
  Navigation,
  TriangleAlert,
  UsersRound,
} from 'lucide-react';
import { useMemo } from 'react';
import { MetricGrid } from '@/components/common/metric-card';
import { Page } from '@/components/common/page';
import { useDriver } from '@/hooks/useDriver';
import type { EnhancedDriver } from '@/types';
import { getDocumentsStatus } from '@/utils/fleetStatus';
import { DriverPanel } from './components/driver-panel';
import { DriverTable } from './components/driver-table';
import { StatusCards } from './components/status-card';

const LICENCE_ORDER = ['Expired', 'Expiring Soon', 'Valid'];

const getUrgency = ({ license_expiry, status }: EnhancedDriver): number =>
  LICENCE_ORDER.indexOf(getDocumentsStatus([license_expiry])) * 2 +
  (status === 'on-trip' ? 0 : 1);

export default function DriverManagement() {
  const {
    drivers: allDrivers,
    selectedDrivers,
    overviewMetrics,
    selectDriver,
  } = useDriver();
  const drivers = useMemo(
    () => allDrivers.toSorted((a, b) => getUrgency(a) - getUrgency(b)),
    [allDrivers]
  );
  const toShare = (count: number) => (count / drivers.length) * 100;
  const selectedDriver =
    drivers.find(({ id }) => id === selectedDrivers[0]) ?? drivers[0];

  return (
    <Page
      title="Drivers"
      description="Licence problems first. Pick a driver to see more"
    >
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-3 xl:max-[1399px]:grid-cols-[15rem_minmax(0,1fr)] short:gap-2">
        <div className="min-w-0">
          {selectedDriver && <DriverPanel driver={selectedDriver} />}
        </div>
        <div className="flex min-w-0 flex-col gap-4 xl:gap-3 short:gap-2">
          <MetricGrid
            metrics={[
              {
                title: 'Total drivers',
                value: overviewMetrics.totalCount,
                subtitle: 'Registered',
                icon: UsersRound,
              },
              {
                title: 'Active',
                value: overviewMetrics.activeCount,
                share: toShare(overviewMetrics.activeCount),
                subtitle: 'On a trip now',
                icon: Navigation,
                tone: 'info',
              },
              {
                title: 'Available',
                value: overviewMetrics.availableCount,
                share: toShare(overviewMetrics.availableCount),
                subtitle: 'Ready to send',
                icon: CircleCheck,
                tone: 'success',
              },
              {
                title: 'Critical issues',
                value: overviewMetrics.criticalIssues.total,
                share: toShare(overviewMetrics.criticalIssues.total),
                subtitle: 'Need attention',
                icon: TriangleAlert,
                tone: 'destructive',
              },
            ]}
          />
          <StatusCards overviewMetrics={overviewMetrics} drivers={drivers} />
          <DriverTable data={drivers} onDriverSelect={selectDriver} />
        </div>
      </div>
    </Page>
  );
}
