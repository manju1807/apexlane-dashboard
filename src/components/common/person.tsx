import { cn } from '@/lib/utils';
import { Portrait } from './portrait';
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
        'block size-8 shrink-0 overflow-hidden rounded-full bg-(--tone-soft) xl:size-7',
        TONE_CLASSES[getTone(name)],
        className
      )}
    >
      <Portrait name={name} />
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
        'inline-flex items-center gap-2.5 align-middle font-medium whitespace-nowrap',
        className
      )}
    >
      <Avatar name={name} />
      {name}
    </span>
  );
}
