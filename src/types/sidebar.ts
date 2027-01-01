import type { LucideIcon } from 'lucide-react';

export interface MenuSection {
  group?: string;
  items: {
    icon: LucideIcon;
    label: string;
    href: string;
  }[];
}
