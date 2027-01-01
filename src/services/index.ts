import { VehicleMaintenanceMock as Maintenance } from '@/constants/maintenance-reports';
import { TripsMock as Trips } from '@/constants/trips';
import { Vehicles } from '@/constants/vehicles';
import type { Trip, VehicleMaintenance } from '../types/index';
import { getOverviewMetrics } from './driver';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const getRecentServices = (now: Date): VehicleMaintenance[] =>
  Maintenance.filter(
    ({ maintenance_time }) =>
      maintenance_time &&
      new Date(maintenance_time).getTime() >= now.getTime() - WEEK_MS
  );

/** What each service of the last 7 days cost, oldest first. */
export const getRecentServiceCosts = (now = new Date()) =>
  getRecentServices(now)
    .map(({ id, maintenance_time, bill_amount }) => ({
      id,
      date: maintenance_time ?? '',
      amount: bill_amount ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

export const getDashboardStats = () => {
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
    },
    trips: {
      total: Trips.length,
      inProgress: activeTrips.length,
      scheduled: Trips.filter((t: Trip) => !t.start_time).length,
      completed: Trips.filter((t: Trip) => t.end_time).length,
    },
  };
};

export type DashboardStats = ReturnType<typeof getDashboardStats>;
