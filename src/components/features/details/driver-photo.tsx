import { Avatar } from '@/components/common/person';
import { TONE_CLASSES, type Tone } from '@/components/common/tone';
import { cn } from '@/lib/utils';

interface DriverPhotoProps {
  name: string;
  /** Colour of the presence dot. Without one there is no dot. */
  presence?: Tone;
}

/** The large portrait on a cover. */
export function DriverPhoto({ name, presence }: DriverPhotoProps) {
  return (
    <span className="relative shrink-0 rounded-full ring-4 ring-card">
      <Avatar name={name} className="size-18 xl:size-18" />
      {presence && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute right-0.5 bottom-0.5 size-4.5 rounded-full border-3 border-card bg-(--tone)',
            TONE_CLASSES[presence]
          )}
        />
      )}
    </span>
  );
}
