import { IdCard } from 'lucide-react';
import { ClientOnly } from '@/components/common/client-only';
import { ScoreRing } from '@/components/common/score-ring';
import { TONE_CLASSES, type Tone } from '@/components/common/tone';
import { cn } from '@/lib/utils';
import type { DriverStatus, EnhancedDriver } from '@/types';
import { getDocumentsStatus } from '@/utils/fleetStatus';
import { formatDate } from '@/utils/formatDate';

export const DRIVER_PRESENCE: Record<DriverStatus, Tone> = {
  active: 'info',
  available: 'success',
  offline: 'muted',
  'on-trip': 'info',
};

const LICENCE_LOOKS = {
  Valid: { tone: 'success', text: 'Valid until' },
  'Expiring Soon': { tone: 'warning', text: 'Ends soon,' },
  Expired: { tone: 'destructive', text: 'Expired' },
} as const;

const getSafetyTone = (rating: number): Tone => {
  if (rating >= 90) {
    return 'success';
  }
  return rating >= 80 ? 'info' : 'warning';
};

interface DriverProps {
  driver: EnhancedDriver;
}

/** The licence number on a strip in the colour of its state. */
export function LicenceStrip({ driver }: DriverProps) {
  const { license_expiry: expiry, license_number: number } = driver;
  const { tone, text } = LICENCE_LOOKS[getDocumentsStatus([expiry])];

  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-lg bg-(--tone-soft) px-3 py-2 text-(--tone-ink)',
        TONE_CLASSES[tone]
      )}
    >
      <IdCard aria-hidden="true" className="size-6 shrink-0" />
      <div className="min-w-0 text-xs/4">
        <p className="truncate text-[13px]/4.5 font-semibold tracking-wide">
          <span className="sr-only">Driving licence </span>
          {number || '—'}
        </p>
        <p>
          {text} <ClientOnly>{formatDate(expiry, 'd MMM yyyy')}</ClientOnly>
        </p>
      </div>
    </div>
  );
}

export function DriverScores({ driver }: DriverProps) {
  const { safetyMetrics, tripMetrics, timeManagement } = driver.metrics;

  return (
    <div className="grid grid-cols-3 gap-2">
      <ScoreRing
        label="Safety"
        value={safetyMetrics.safetyRating}
        tone={getSafetyTone(safetyMetrics.safetyRating)}
      />
      <ScoreRing
        label="On time"
        value={tripMetrics.onTimeRate}
        tone={tripMetrics.onTimeRate === 0 ? 'destructive' : 'primary'}
      />
      <ScoreRing
        label="Breaks"
        value={timeManagement.breakTimeCompliance}
        tone="info"
      />
    </div>
  );
}
