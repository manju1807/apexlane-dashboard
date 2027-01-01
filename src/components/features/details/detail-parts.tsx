'use client';

import { Check, type LucideIcon, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { StatusBadge } from '@/components/common/status-badge';
import { TwoLines } from '@/components/common/two-lines';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import type { TripRow } from '@/services/fleet';
import { formatDate } from '@/utils/formatDate';

interface DetailContentProps {
  /** Gets the focus back on closing, for a dialog without a trigger. */
  opener?: HTMLElement | null;
  children: ReactNode;
}

/** The box of a detail dialog. Its first child must be a DetailHeader. */
export function DetailContent({ opener, children }: DetailContentProps) {
  return (
    <DialogContent
      onCloseAutoFocus={() => opener?.focus()}
      className="gap-0 overflow-hidden bg-card p-0 *:data-[slot=dialog-close]:text-white sm:max-w-xl"
    >
      <div
        data-scroll="brand"
        className="max-h-[calc(100svh-2rem)] overflow-y-auto"
      >
        {children}
      </div>
    </DialogContent>
  );
}

interface DetailTriggerProps {
  details: ReactNode;
  className?: string;
  /** Goes inside a button, so only text level elements. */
  children: ReactNode;
}

/** A button that opens a detail dialog. */
export function DetailTrigger({
  details,
  className,
  children,
}: DetailTriggerProps) {
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
          className
        )}
      >
        {children}
      </DialogTrigger>
      <DetailContent>{details}</DetailContent>
    </Dialog>
  );
}

interface CoverProps {
  /** Overlaps the lower edge of the cover. */
  visual: ReactNode;
  /** Across from the visual, under the cover. */
  aside?: ReactNode;
  /** On the cover itself. */
  action?: ReactNode;
  className?: string;
}

/** A purple band with road lines, as on a driver's card. */
export function Cover({ visual, aside, action, className }: CoverProps) {
  return (
    <div>
      <div
        className={cn(
          'relative h-20 overflow-hidden bg-linear-to-r from-brand from-40% to-brand-end',
          className
        )}
      >
        <svg
          viewBox="0 0 400 80"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          fill="none"
          strokeLinecap="round"
          className="absolute inset-0 size-full stroke-white/20"
        >
          <path d="M-10 62h110l44-44h120l30 30h120" strokeWidth="5" />
          <path d="M130 90l52-52h60l50-50" strokeWidth="5" />
          <path d="M300 90V60l30-30h90" strokeWidth="5" />
          <circle cx="144" cy="18" r="6" strokeWidth="4" />
          <circle cx="294" cy="48" r="6" strokeWidth="4" />
        </svg>
        {action}
      </div>
      <div className="relative -mt-9 flex items-end justify-between gap-3 px-5 xl:px-4">
        {visual}
        {aside}
      </div>
    </div>
  );
}

interface DetailHeaderProps {
  visual: ReactNode;
  title: string;
  note: ReactNode;
  badges?: ReactNode;
}

export function DetailHeader({
  visual,
  title,
  note,
  badges,
}: DetailHeaderProps) {
  return (
    <>
      <Cover
        visual={visual}
        aside={
          <span className="flex flex-wrap items-center justify-end gap-2">
            {badges}
          </span>
        }
      />
      <div className="px-5 pt-3 xl:px-4">
        <DialogTitle className="text-xl/7">{title}</DialogTitle>
        <DialogDescription>{note}</DialogDescription>
      </div>
    </>
  );
}

/** The large icon on a cover, when there is no person to show. */
export function CoverIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="tone-primary flex size-18 items-center justify-center rounded-2xl bg-(--tone-soft) text-(--tone-ink) ring-4 ring-card">
      <Icon aria-hidden="true" className="size-8" />
    </span>
  );
}

interface SectionProps {
  title?: string;
  children: ReactNode;
}

export function DetailSection({ title, children }: SectionProps) {
  return (
    <section className="px-5 pt-4 last:pb-5 xl:px-4 xl:last:pb-4">
      {title && <h3 className="mb-2 text-sm font-semibold">{title}</h3>}
      {children}
    </section>
  );
}

export interface Fact {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
}

export function Facts({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2 text-sm">
      {facts.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="min-w-0 rounded-lg bg-accent/70 px-3 py-2.5"
        >
          <dt className="flex items-center gap-1.5 text-xs/4 text-muted-foreground">
            <Icon aria-hidden="true" className="size-3.5 shrink-0 text-brand" />
            {label}
          </dt>
          <dd className="mt-1 font-medium break-words tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface StopProps {
  place: string;
  note: string;
  className?: string;
}

function Stop({ place, note, className }: StopProps) {
  return (
    <div className={cn('min-w-0 break-words', className)}>
      <p className="text-sm/5 font-medium">{place}</p>
      <p className="text-xs/4 text-muted-foreground">{note}</p>
    </div>
  );
}

/** Both stops of a trip, with how far it got between them. */
export function Journey({ trip }: { trip: TripRow }) {
  const { from, to, start, end, scheduledStart, status } = trip;
  const Icon = status === 'Completed' ? Check : Truck;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(2.5rem,1fr)_minmax(0,1fr)] items-center gap-3 rounded-lg border p-3.5">
      <Stop
        place={from}
        note={
          start
            ? `Left ${formatDate(start, 'd MMM, HH:mm')}`
            : `Planned ${formatDate(scheduledStart, 'd MMM, HH:mm')}`
        }
      />
      <div
        aria-hidden="true"
        className={cn(
          'relative flex h-8 items-center',
          status === 'Scheduled' ? 'justify-start' : 'justify-center',
          status === 'Completed' && 'justify-end'
        )}
      >
        <span
          className={cn(
            'absolute inset-x-0 top-1/2 border-t-2 border-dashed border-brand/50',
            status === 'Completed' && 'border-solid border-brand'
          )}
        />
        <span className="relative flex size-8 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-brand">
          <Icon className="size-4" />
        </span>
      </div>
      <Stop
        place={to}
        note={
          end ? `Arrived ${formatDate(end, 'd MMM, HH:mm')}` : 'Not there yet'
        }
        className="text-right"
      />
    </div>
  );
}

export function TripList({ trips }: { trips: TripRow[] }) {
  if (trips.length === 0) {
    return <p className="text-sm text-muted-foreground">No trips yet.</p>;
  }
  return (
    <ul className="divide-y rounded-lg border">
      {trips.map(({ id, route, driver, scheduledStart, status }) => (
        <li key={id} className="flex items-center gap-3 px-3 py-2 text-sm">
          <span className="tone-primary flex size-8 shrink-0 items-center justify-center rounded-md bg-(--tone-soft) font-semibold text-(--tone-ink) tabular-nums">
            {id}
          </span>
          <TwoLines
            title={route}
            note={`${driver}, planned ${formatDate(scheduledStart, 'd MMM, HH:mm')}`}
            className="flex-1"
          />
          <StatusBadge status={status} />
        </li>
      ))}
    </ul>
  );
}
