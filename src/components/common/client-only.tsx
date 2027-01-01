'use client';

import type { ReactNode } from 'react';
import { useIsClient } from '@/hooks/use-is-client';

/**
 * For local times and dates relative to today, which prerendered HTML cannot know.
 * Use it in client components: server children are formatted at build time.
 */
export function ClientOnly({ children }: { children: ReactNode }) {
  return useIsClient() ? children : null;
}
