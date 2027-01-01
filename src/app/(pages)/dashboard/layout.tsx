'use client';

import type { ReactNode } from 'react';
import { useIsClient } from '@/hooks/use-is-client';

// These pages show local times and dates relative to today, which prerendered HTML cannot know.
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return useIsClient() ? children : null;
}
