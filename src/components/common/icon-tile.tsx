import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TONE_CLASSES, type Tone } from './tone';

interface IconTileProps {
  icon: LucideIcon;
  tone?: Tone;
  size?: 'default' | 'sm';
  className?: string;
}

export function IconTile({
  icon: Icon,
  tone = 'primary',
  size = 'default',
  className,
}: IconTileProps) {
  return (
    <span
      className={cn(
        'flex shrink-0 items-center justify-center rounded-lg bg-(--tone-soft) text-(--tone-ink)',
        size === 'sm'
          ? 'size-8 rounded-md [&_svg]:size-4.5'
          : 'size-10 md:size-8 [&_svg]:size-5 md:[&_svg]:size-4.5',
        TONE_CLASSES[tone],
        className
      )}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
}
