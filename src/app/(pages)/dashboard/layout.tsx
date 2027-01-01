import type { ReactNode } from 'react';
import { ClientOnly } from '@/components/common/client-only';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <ClientOnly>{children}</ClientOnly>;
}
