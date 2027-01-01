import { Bus, Car, type LucideIcon, Truck } from 'lucide-react';
import type { Tone } from './tone';

export const getVehicleIcon = (
  type: string
): { icon: LucideIcon; tone: Tone } => {
  if (/truck|tanker/i.test(type)) {
    return { icon: Truck, tone: 'warning' };
  }
  return /bus/i.test(type)
    ? { icon: Bus, tone: 'success' }
    : { icon: Car, tone: 'info' };
};
