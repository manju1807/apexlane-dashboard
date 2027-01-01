import { Drivers } from '@/constants/drivers';
import { RoutesMock } from '@/constants/routes';
import { TripsMock } from '@/constants/trips';
import { Vehicles } from '@/constants/vehicles';
import type { Trip, Vehicle } from '@/types';
import {
  type DocumentsStatus,
  getDocumentsStatus,
  getMinutesLate,
  getTripStatus,
  isTripDelayed,
  type TripStatus,
} from '@/utils/fleetStatus';

export interface VehicleRow {
  id: number;
  number: string;
  model: string;
  type: string;
  capacity: string;
  driver: string;
  registrationExpiry?: string | null;
  insuranceExpiry?: string | null;
  pollutionExpiry?: string | null;
  documents: DocumentsStatus;
  status: 'On Trip' | 'Available';
}

export interface TripRow {
  id: number;
  driver: string;
  vehicle: string;
  vehicleType: string;
  route: string;
  from: string;
  to: string;
  scheduledStart?: string | null;
  start?: string | null;
  end?: string | null;
  distance: number;
  idleTime: number;
  isDelayed: boolean;
  status: TripStatus;
}

export interface RouteRow {
  id: number;
  name: string;
  from: string;
  to: string;
  driver: string;
  vehicle: string;
  currentSpeed: number | null;
  speedLimit: number;
  isSpeeding: boolean;
  isDelayed: boolean;
  status: 'Active' | 'Scheduled' | 'Idle';
}

const isActive = (trip: Trip) => getTripStatus(trip) === 'In Progress';
const driverName = (trip?: Trip) =>
  Drivers.find((driver) => driver.id === trip?.driver)?.fullname || '—';
const findVehicle = (trip?: Trip) =>
  Vehicles.find((vehicle) => vehicle.id === trip?.vehicle);
const vehicleNumber = (trip?: Trip) => findVehicle(trip)?.vehicle_number || '—';

export const getVehicleRows = (): VehicleRow[] =>
  Vehicles.map((vehicle) => {
    const trip = TripsMock.find(
      (item) => item.vehicle === vehicle.id && isActive(item)
    );
    const type = vehicle.vehicle_type || '—';
    const unit = /truck|tanker/i.test(type) ? 'kg' : 'seats';

    return {
      id: vehicle.id,
      number: vehicle.vehicle_number || '—',
      model: `${vehicle.vehicle_make} ${vehicle.vehicle_model}`,
      type,
      capacity: `${vehicle.vehicle_capacity?.toLocaleString('en-IN')} ${unit}`,
      driver: driverName(trip),
      registrationExpiry: vehicle.rc_expiry,
      insuranceExpiry: vehicle.insurance_expiry,
      pollutionExpiry: vehicle.pollution_expiry,
      documents: getDocumentsStatus([
        vehicle.rc_expiry,
        vehicle.insurance_expiry,
        vehicle.pollution_expiry,
      ]),
      status: trip ? 'On Trip' : 'Available',
    };
  });

export const getTripRows = (): TripRow[] =>
  TripsMock.map((trip) => {
    const route = RoutesMock.find((item) => item.id === trip.route);

    return {
      id: trip.id,
      driver: driverName(trip),
      vehicle: vehicleNumber(trip),
      vehicleType: findVehicle(trip)?.vehicle_type || '—',
      route: route?.route_name || '—',
      from: route?.start_location || '—',
      to: route?.end_location || '—',
      scheduledStart: trip.scheduled_start_time,
      start: trip.start_time,
      end: trip.end_time,
      distance: trip.distance_travelled || 0,
      idleTime: trip.total_idle_time || 0,
      isDelayed: isTripDelayed(trip),
      status: getTripStatus(trip),
    };
  });

export const getTripRow = (id: number): TripRow | undefined =>
  getTripRows().find((trip) => trip.id === id);

export const getVehicle = (id: number): Vehicle | undefined =>
  Vehicles.find((vehicle) => vehicle.id === id);

export const getRouteRows = (): RouteRow[] =>
  RoutesMock.map((route) => {
    const trips = TripsMock.filter((trip) => trip.route === route.id);
    const activeTrip = trips.find(isActive);
    const trip =
      activeTrip || trips.find((item) => getTripStatus(item) === 'Scheduled');

    return {
      id: route.id,
      name: route.route_name || '—',
      from: route.start_location || '—',
      to: route.end_location || '—',
      driver: driverName(trip),
      vehicle: vehicleNumber(trip),
      currentSpeed: activeTrip?.current_speed ?? null,
      speedLimit: route.speed_limit || 0,
      isSpeeding: activeTrip?.is_speeding || false,
      isDelayed: activeTrip ? isTripDelayed(activeTrip) : false,
      status: activeTrip ? 'Active' : trip ? 'Scheduled' : 'Idle',
    };
  });

/** Trips on the road, the most delayed first. */
export const getRunningTrips = (): TripRow[] =>
  getTripRows()
    .filter(({ status }) => status === 'In Progress')
    .sort((a, b) => getMinutesLate(b) - getMinutesLate(a));
