'use client';

import {
  CircleCheck,
  Navigation,
  TriangleAlert,
  UsersRound,
} from 'lucide-react';
import { useRef } from 'react';
import { MetricGrid } from '@/components/common/metric-card';
import { PageHeader } from '@/components/common/page-header';
import { useDriver } from '@/hooks/useDriver';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';
import { DriverPanel } from './components/driver-panel';
import { DriverTable } from './components/driver-table';
import { StatusCards } from './components/status-card';

export default function DriverManagement() {
  const { drivers, selectedDrivers, overviewMetrics, selectDriver } =
    useDriver();
  const panelRef = useRef<HTMLDivElement>(null);
  const selectedDriver =
    drivers.find(({ id }) => id === selectedDrivers[0]) ?? drivers[0];

  const handleDriverSelect = (driverId: number) => {
    selectDriver(driverId);
    // On small screens the panel is above the table, out of view.
    panelRef.current?.scrollIntoView({
      block: 'nearest',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="reveal space-y-4">
      <PageHeader
        title="Drivers"
        description="Status, safety and assignments of every driver"
      />
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[20rem_minmax(0,1fr)]">
        <div ref={panelRef} className="min-w-0 scroll-mt-28">
          {selectedDriver && <DriverPanel driver={selectedDriver} />}
        </div>
        <div className="min-w-0 space-y-4">
          <MetricGrid
            metrics={[
              {
                title: 'Total Drivers',
                value: overviewMetrics.totalCount,
                subtitle: 'Registered drivers',
                icon: UsersRound,
              },
              {
                title: 'Active Drivers',
                value: overviewMetrics.activeCount,
                subtitle: 'Currently on trip',
                icon: Navigation,
                color: 'info',
              },
              {
                title: 'Available Drivers',
                value: overviewMetrics.availableCount,
                subtitle: 'Ready for dispatch',
                icon: CircleCheck,
                color: 'success',
              },
              {
                title: 'Critical Issues',
                value: overviewMetrics.criticalIssues.total,
                subtitle: 'Require attention',
                icon: TriangleAlert,
                color: 'destructive',
              },
            ]}
          />
          <StatusCards overviewMetrics={overviewMetrics} drivers={drivers} />
          <DriverTable data={drivers} onDriverSelect={handleDriverSelect} />
        </div>
      </div>
    </div>
  );
}
