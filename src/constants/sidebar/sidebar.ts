import {
  Activity,
  Fuel,
  Home,
  MapPin,
  Navigation,
  Route,
  TriangleAlert,
  Truck,
  UsersRound,
} from 'lucide-react';
import type { MenuSection } from '@/types/sidebar';

export const MENU_STRUCTURE: MenuSection[] = [
  {
    items: [{ icon: Home, label: 'Home', href: '/' }],
  },
  {
    group: 'TRACKING',
    items: [
      {
        icon: MapPin,
        label: 'Live Maps',
        href: '/dashboard/maps',
      },
      {
        icon: Navigation,
        label: 'Active Routes',
        href: '/dashboard/routes-management',
      },
    ],
  },
  {
    group: 'MANAGEMENT',
    items: [
      {
        icon: UsersRound,
        label: 'Drivers',
        href: '/dashboard/driver-management',
      },
      {
        icon: Truck,
        label: 'Vehicles',
        href: '/dashboard/vehicle-management',
      },
      {
        icon: Route,
        label: 'Trips',
        href: '/dashboard/trips-management',
      },
    ],
  },
  {
    group: 'REPORTS',
    items: [
      {
        icon: Activity,
        label: 'Trip Activity',
        href: '/dashboard/reports/trip-activity',
      },
      {
        icon: TriangleAlert,
        label: 'Trip Alerts',
        href: '/dashboard/reports/alerts',
      },
      {
        icon: Fuel,
        label: 'Fuel & Maintenance',
        href: '/dashboard/reports/maintenance',
      },
    ],
  },
];
