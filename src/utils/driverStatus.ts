import type { Status } from '@/components/common/status-badge';
import type { DriverStatus } from '@/types';

export const DRIVER_STATUS_LABELS: Record<DriverStatus, Status> = {
  active: 'Active',
  available: 'Available',
  offline: 'Offline',
  'on-trip': 'On Trip',
};
