import { Drivers } from '@/constants/drivers';

const SKIN_TONES = ['#f0c49d', '#d9a173', '#b67a50'];
const HAIR = '#2b2230';

const hasLongHair = (name: string): boolean =>
  Drivers.find(({ fullname }) => fullname === name)?.gender === 'Female';

/** A drawn driver in a cap. Takes its colours from the tone around it. */
export function Portrait({ name }: { name: string }) {
  const skin = SKIN_TONES[name.length % SKIN_TONES.length];

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-full">
      {hasLongHair(name) && (
        <path
          d="M12.8 21c0-7 5-11 11.2-11s11.2 4 11.2 11v11c0 3-2 5-5 5H17.8c-3 0-5-2-5-5z"
          fill={HAIR}
        />
      )}
      <path
        d="M5 49c0-9.5 8-14.5 19-14.5S43 39.5 43 49z"
        className="fill-(--tone)"
      />
      <path d="M17.5 34.8 24 42l6.5-7.2L24 37z" fill="white" />
      <path
        d="M20 27h8v7.5c0 2-1.8 3.5-4 3.5s-4-1.5-4-3.5z"
        fill={skin}
        className="brightness-90"
      />
      <circle cx="15.6" cy="23.5" r="1.9" fill={skin} />
      <circle cx="32.4" cy="23.5" r="1.9" fill={skin} />
      <ellipse cx="24" cy="23" rx="8.4" ry="9.4" fill={skin} />
      <path
        d="M15.4 22.5v-5h17.2v5c-.7-2-1.5-3.2-2.5-3.7H17.9c-1 .5-1.8 1.7-2.5 3.7z"
        fill={HAIR}
      />
      <circle cx="20.7" cy="24" r="1.1" fill={HAIR} />
      <circle cx="27.3" cy="24" r="1.1" fill={HAIR} />
      <path
        d="M21 27.7c1.8 1.5 4.2 1.5 6 0"
        fill="none"
        stroke={HAIR}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M14.5 17.5c0-6.8 4-10 9.5-10s9.5 3.2 9.5 10z"
        className="fill-(--tone)"
      />
      <path
        d="M12.8 17.2h22.4c.8 0 1.1.9.5 1.4-2.6 1.8-7 2.4-11.7 2.4s-9.1-.6-11.7-2.4c-.6-.5-.3-1.4.5-1.4z"
        className="fill-[color-mix(in_srgb,var(--tone)_65%,black)]"
      />
      <circle cx="24" cy="12.5" r="1.8" fill="white" />
    </svg>
  );
}
