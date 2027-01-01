import { Drivers } from '@/constants/drivers';
import { FuelInfoMock } from '@/constants/fuel-reports';
import { IdleReportsMock } from '@/constants/idle-reports';
import { VehicleMaintenanceMock } from '@/constants/maintenance-reports';
import { RoutesMock } from '@/constants/routes';
import { SpeedReportsMock } from '@/constants/speed-reports';
import { TripsMock } from '@/constants/trips';
import { Vehicles } from '@/constants/vehicles';
import { getTripStatus, isTripDelayed } from '@/utils/fleetStatus';

// Utility function to check if date is within range
const isDateInRange = (
  date: string,
  startDate: Date,
  endDate: Date
): boolean => {
  const checkDate = new Date(date);
  return checkDate >= startDate && checkDate <= endDate;
};

export const ReportsService = {
  // Trip Activity Reports
  getTripActivityData: (startDate: Date, endDate: Date) => {
    const tripsInRange = TripsMock.filter(
      (trip) =>
        trip.created_at && isDateInRange(trip.created_at, startDate, endDate)
    ).map((trip) => {
      const driver = Drivers.find((d) => d.id === trip.driver);
      const vehicle = Vehicles.find((v) => v.id === trip.vehicle);

      return {
        tripId: trip.id,
        driverName: driver?.fullname || 'Unknown',
        vehicleNumber: vehicle?.vehicle_number || 'Unknown',
        startTime: trip.start_time,
        endTime: trip.end_time,
        status: getTripStatus(trip),
        distanceTravelled: trip.distance_travelled || 0,
        totalIdleTime: trip.total_idle_time || 0,
        scheduledStartTime: trip.scheduled_start_time,
        isDelayed: isTripDelayed(trip),
      };
    });

    return tripsInRange;
  },

  // Trip Alerts Reports
  getTripAlertsData: (startDate: Date, endDate: Date) => {
    // Speed Violations
    const speedViolations = SpeedReportsMock.filter(
      (report) =>
        report.timestamp && isDateInRange(report.timestamp, startDate, endDate)
    ).map((report) => {
      const trip = TripsMock.find((t) => t.id === report.trip);
      const driver = trip ? Drivers.find((d) => d.id === trip.driver) : null;
      const vehicle = trip ? Vehicles.find((v) => v.id === trip.vehicle) : null;

      return {
        alertId: report.id,
        tripId: report.trip,
        type: 'Speed Violation' as const,
        driverName: driver?.fullname || 'Unknown',
        vehicleNumber: vehicle?.vehicle_number || 'Unknown',
        speed: report.speed,
        speedLimit:
          RoutesMock.find((route) => route.id === trip?.route)?.speed_limit ??
          0,
        timestamp: report.timestamp,
        location: `${report.latitude}, ${report.longitude}`,
        duration:
          report.start_speed_time && report.end_speed_time
            ? (new Date(report.end_speed_time).getTime() -
                new Date(report.start_speed_time).getTime()) /
              60000
            : 0,
      };
    });

    // Idle Time Alerts
    const idleAlerts = IdleReportsMock.filter(
      (report) =>
        report.timestamp && isDateInRange(report.timestamp, startDate, endDate)
    ).map((report) => {
      const trip = TripsMock.find((t) => t.id === report.trip);
      const driver = trip ? Drivers.find((d) => d.id === trip.driver) : null;
      const vehicle = trip ? Vehicles.find((v) => v.id === trip.vehicle) : null;

      return {
        alertId: report.id,
        tripId: report.trip,
        type: 'Extended Idle Time' as const,
        driverName: driver?.fullname || 'Unknown',
        vehicleNumber: vehicle?.vehicle_number || 'Unknown',
        timestamp: report.timestamp,
        location: `${report.latitude}, ${report.longitude}`,
        duration:
          report.start_idle_time && report.end_idle_time
            ? (new Date(report.end_idle_time).getTime() -
                new Date(report.start_idle_time).getTime()) /
              60000
            : 0,
      };
    });

    return [...speedViolations, ...idleAlerts];
  },

  // Fuel and Maintenance Reports
  getExpenseData: (startDate: Date, endDate: Date) => {
    // Fuel Reports
    const fuelReports = FuelInfoMock.filter(
      (report) =>
        report.fuel_filled_time &&
        isDateInRange(report.fuel_filled_time, startDate, endDate)
    ).map((report) => {
      const trip = TripsMock.find((t) => t.id === report.trip);
      const vehicle = trip ? Vehicles.find((v) => v.id === trip.vehicle) : null;
      const driver = trip ? Drivers.find((d) => d.id === trip.driver) : null;

      return {
        reportId: report.id,
        type: 'Fuel' as const,
        tripId: report.trip,
        driverName: driver?.fullname || 'Unknown',
        vehicleNumber: vehicle?.vehicle_number || 'Unknown',
        vehicleType: vehicle?.vehicle_type || 'Unknown',
        amount: report.fuel_cost || 0,
        quantity: report.fuel_filled || 0,
        odometer: report.odometer || 0,
        timestamp: report.fuel_filled_time,
        billNumber: report.bill_number,
      };
    });

    // Maintenance Reports
    const maintenanceReports = VehicleMaintenanceMock.filter(
      (report) =>
        report.maintenance_time &&
        isDateInRange(report.maintenance_time, startDate, endDate)
    ).map((report) => {
      const trip = TripsMock.find((t) => t.id === report.trip);
      const vehicle = trip ? Vehicles.find((v) => v.id === trip.vehicle) : null;
      const driver = trip ? Drivers.find((d) => d.id === trip.driver) : null;

      return {
        reportId: report.id,
        type: 'Maintenance' as const,
        tripId: report.trip,
        driverName: driver?.fullname || 'Unknown',
        vehicleNumber: vehicle?.vehicle_number || 'Unknown',
        vehicleType: vehicle?.vehicle_type || 'Unknown',
        serviceType: report.service_type,
        amount: report.bill_amount || 0,
        odometer: report.odometer || 0,
        timestamp: report.maintenance_time,
        serviceCenter: report.service_center_name,
        billNumber: report.bill_number,
      };
    });

    return [...fuelReports, ...maintenanceReports];
  },
};

type RowOf<K extends keyof typeof ReportsService> = ReturnType<
  (typeof ReportsService)[K]
>[number];

export type TripActivityRow = RowOf<'getTripActivityData'>;
export type TripAlertRow = RowOf<'getTripAlertsData'>;
export type ExpenseRow = RowOf<'getExpenseData'>;

/** A speed alert can also come from a vehicle that stayed within the limit. */
export const isOverLimit = (alert: TripAlertRow): boolean =>
  alert.type === 'Speed Violation' && (alert.speed ?? 0) > alert.speedLimit;
