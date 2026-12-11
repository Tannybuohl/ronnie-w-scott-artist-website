export type PlatformKey = 'soundcloud' | 'spotify' | 'applemusic' | 'youtube' | 'facebook';

const ICONIFY_MAP: Record<PlatformKey, string> = {
  soundcloud: 'simple-icons:soundcloud',
  spotify: 'simple-icons:spotify',
  applemusic: 'simple-icons:applemusic',
  youtube: 'simple-icons:youtube',
  facebook: 'simple-icons:facebook',
};

interface PlatformIconProps {
  platform: PlatformKey;
  size?: number;
  className?: string;
}

export function PlatformIcon({ platform, size = 20, className = '' }: PlatformIconProps) {
  return (
    <iconify-icon
      icon={ICONIFY_MAP[platform]}
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    />
  );
}
