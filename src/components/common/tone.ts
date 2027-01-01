/** Sets --tone, --tone-soft and --tone-ink for everything inside. */
export const TONE_CLASSES = {
  primary: 'tone-primary',
  info: 'tone-info',
  success: 'tone-success',
  warning: 'tone-warning',
  destructive: 'tone-destructive',
  muted: 'tone-muted',
} as const;

export type Tone = keyof typeof TONE_CLASSES;
