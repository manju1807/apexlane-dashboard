import { cn } from '@/lib/utils';
import { getInitials } from '@/utils/getInitials';
import { TONE_CLASSES, type Tone } from './tone';

const AVATAR_TONES: Tone[] = ['primary', 'info', 'success', 'warning'];

// The same name always gets the same colour.
const getTone = (name: string): Tone => {
  const sum = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  return AVATAR_TONES[sum % AVATAR_TONES.length];
};

interface PersonProps {
  name: string;
  className?: string;
}

export function Avatar({ name, className }: PersonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-full bg-(--tone-soft) text-xs font-semibold text-(--tone-ink) xl:size-7 xl:text-[11px]',
        TONE_CLASSES[getTone(name)],
        className
      )}
    >
      {getInitials(name)}
    </span>
  );
}

export function Person({ name, className }: PersonProps) {
  if (name === '—') {
    return <span className="text-muted-foreground">—</span>;
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-medium whitespace-nowrap',
        className
      )}
    >
      <Avatar name={name} />
      {name}
    </span>
  );
}
