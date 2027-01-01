'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

// The chart library is large, so it loads after the page.
export const WeekBars = dynamic(
  () => import('./charts').then((charts) => charts.WeekBars),
  { ssr: false, loading: () => <Skeleton className="size-full" /> }
);
export const TrendArea = dynamic(
  () => import('./charts').then((charts) => charts.TrendArea),
  { ssr: false, loading: () => <Skeleton className="size-full" /> }
);
