import { cva, type VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';

const iconTileVariants = cva(
  'flex shrink-0 items-center justify-center rounded-md',
  {
    variants: {
      tone: {
        primary:
          'bg-primary-100 text-primary-500 dark:bg-primary-500/20 dark:text-primary-300',
        info: 'bg-info-100 text-info-700 dark:bg-info-500/20 dark:text-info-400',
        success:
          'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
        warning:
          'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
        destructive:
          'bg-destructive-100 text-destructive-600 dark:bg-destructive-500/20 dark:text-destructive-400',
      },
      size: {
        default: 'size-10 [&_svg]:size-5',
        sm: 'size-8 [&_svg]:size-4',
      },
    },
    defaultVariants: { tone: 'primary', size: 'default' },
  }
);

export type Tone = NonNullable<VariantProps<typeof iconTileVariants>['tone']>;

interface IconTileProps extends VariantProps<typeof iconTileVariants> {
  icon: LucideIcon;
}

export function IconTile({ icon: Icon, tone, size }: IconTileProps) {
  return (
    <span className={iconTileVariants({ tone, size })} aria-hidden="true">
      <Icon />
    </span>
  );
}
