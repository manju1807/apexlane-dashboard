import { TwoLines } from './two-lines';

interface RouteLegProps {
  name: string;
  from: string;
  to: string;
}

/** A route name with its two stops, next to a small line between them. */
export function RouteLeg({ name, from, to }: RouteLegProps) {
  return (
    <span className="flex items-center gap-3" title={`${from} to ${to}`}>
      <span
        aria-hidden="true"
        className="relative ml-1 h-7 w-0.5 shrink-0 bg-info-500"
      >
        <span className="absolute -top-px -left-[3px] size-2 rounded-full border-2 border-info-500 bg-card" />
        <span className="absolute -bottom-px -left-[3px] size-2 rounded-full bg-info-500" />
      </span>
      <TwoLines
        title={name}
        note={`${from} to ${to}`}
        className="max-w-42 2xl:max-w-none"
      />
    </span>
  );
}
