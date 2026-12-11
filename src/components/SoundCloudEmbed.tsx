interface SoundCloudEmbedProps {
  trackUrl: string;
  title: string;
  height?: number;
}

export function SoundCloudEmbed({ trackUrl, title, height = 116 }: SoundCloudEmbedProps) {
  const src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    trackUrl,
  )}&color=%239e3b2a&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`;

  return (
    <div className="w-full overflow-hidden rounded border border-[var(--line)] bg-[var(--card)]">
      <iframe
        title={`SoundCloud player for ${title}`}
        width="100%"
        height={height}
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        loading="lazy"
        src={src}
        className="block w-full"
      />
    </div>
  );
}
