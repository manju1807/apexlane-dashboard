import { VehicleMaintenanceMock as Maintenance } from '@/constants/maintenance-reports';
import { RoutesMock as Routes } from '@/constants/routes';
import { TripsMock as Trips } from '@/constants/trips';
import { Vehicles } from '@/constants/vehicles';
import { isTripDelayed } from '@/utils/fleetStatus';
import type { Trip, VehicleMaintenance } from '../types/index';
import { getOverviewMetrics } from './driver';

export const getDashboardStats = () => {
  const now = new Date();
  const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const activeTrips = Trips.filter((t: Trip) => t.start_time && !t.end_time);
  const drivers = getOverviewMetrics();

  return {
    drivers: {
      total: drivers.totalCount,
      available: drivers.availableCount,
      onTrip: drivers.activeCount,
      offline: drivers.offlineCount,
    },
    vehicles: {
      total: Vehicles.length,
      available: Vehicles.length - activeTrips.length,
      onTrip: activeTrips.length,
      maintenance: Maintenance.filter(
        (m: VehicleMaintenance) =>
          m.maintenance_time && new Date(m.maintenance_time) >= lastWeek
      ).length,
    },
    trips: {
      total: Trips.length,
      inProgress: activeTrips.length,
      scheduled: Trips.filter((t: Trip) => !t.start_time).length,
      completed: Trips.filter((t: Trip) => t.end_time).length,
      delayed: Trips.filter(isTripDelayed).length,
    },
    routes: {
      total: Routes.length,
      active: new Set(activeTrips.map((t: Trip) => t.route)).size,
    },
  };
};

export type DashboardStats = ReturnType<typeof getDashboardStats>;
