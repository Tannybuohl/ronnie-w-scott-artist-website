import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ALBUMS,
  LATEST_TRACK,
  SOUNDCLOUD_PROFILE_URL,
  SOUNDCLOUD_STATS,
  STREAMING_CHANNELS,
  TOP_TRACKS,
  type PageRoute,
} from '../data/artistData';
import { ResilientImage } from '../components/ResilientImage';
import { PlatformIcon } from '../components/PlatformIcon';
import { SoundCloudEmbed } from '../components/SoundCloudEmbed';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface MusicPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function MusicPage({ onNavigate }: MusicPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef);

  const musicChannels = STREAMING_CHANNELS.slice(0, 6);

  return (
    <div ref={pageRef}>
      {/* Page Header */}
      <section className="border-b border-[rgba(217,180,95,0.25)] bg-gradient-to-br from-[#2b1f14] via-[#3a2a1c] to-[#4a3524]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-md"
        >
          <span className="hero-kicker">Discography &amp; Tracks</span>
          <h1 className="inner-hero-title text-balance">Music &amp; Releases</h1>
          <p className="hero-sub text-pretty">
            Three official releases from 2018 to 2023, the latest single released 10 Dec 2026, and top-played recordings on SoundCloud.
          </p>
        </div>
      </section>

      {/* Releases */}
      <section className="border-b border-[var(--line)] bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <div data-gsap="section-reveal" className="flex flex-col">
            <h2 className="section-heading">Albums &amp; EP</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 gap-gutter-lg">
            {ALBUMS.map((album) => (
              <article
                key={album.id}
                data-gsap="stagger-item"
                className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center"
              >
                <div className="md:col-span-4 relative aspect-square overflow-hidden rounded bg-[var(--beige)]">
                  <ResilientImage
                    src={album.imageUrl}
                    alt={album.imageAlt}
                    fallbackLabel={album.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b1f14]/90 via-[#2b1f14]/55 to-transparent p-4 pt-10">
                    <h3 className="release-cover-h3">{album.title}</h3>
                  </div>
                </div>
                <div className="md:col-span-8 flex flex-col gap-gutter-md">
                  <span className="card-meta tabular-nums">
                    {album.formatMusic} · {album.artistPageLabel}
                  </span>
                  <p className="text-[var(--brown-soft)] max-w-prose text-pretty whitespace-pre-line">
                    {album.musicDescription}
                  </p>
                  {album.tracks && album.tracks.length > 0 && (
                    <div className="border-t border-[var(--line)] pt-3">
                      <span className="card-meta block mb-2">EP Tracklist</span>
                      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[0.94rem] text-[var(--brown)]">
                        {album.tracks.map((trackName, trackIdx) => (
                          <li key={trackName} className="flex items-baseline gap-2">
                            <span className="font-bold text-[var(--gold)] tabular-nums">
                              {trackIdx + 1}.
                            </span>
                            <span>{trackName}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {album.id === 'songs-of-a-father-husband-son' && (
                    <div>
                      <button
                        type="button"
                        onClick={() => onNavigate('connect', 'shop')}
                        className="btn-type text-[var(--red)] hover:text-[var(--red-dark)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] rounded-sm"
                      >
                        Order EP in Shop ($15.00)
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Track + Full SoundCloud Top Tracks */}
      <section className="border-b border-[var(--line)] bg-[var(--cream)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <div
            data-gsap="section-reveal"
            className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <span className="card-meta tabular-nums inline-flex items-center gap-2">
                <PlatformIcon platform="soundcloud" size={15} className="text-[var(--red)]" />
                <span>Latest Track · {LATEST_TRACK.releaseDate}</span>
              </span>
              <h2 className="card-h3">{LATEST_TRACK.title}</h2>
            </div>
            {LATEST_TRACK.soundcloudUrl && (
              <SoundCloudEmbed
                trackUrl={LATEST_TRACK.soundcloudUrl}
                title={LATEST_TRACK.title}
                height={116}
              />
            )}
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div
              data-gsap="section-reveal"
              className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-4"
            >
              <div className="flex flex-col">
                <span className="eyebrow inline-flex items-center gap-2">
                  <PlatformIcon platform="soundcloud" size={16} className="text-[var(--red)]" />
                  <span>SoundCloud</span>
                </span>
                <h2 className="section-heading">SoundCloud Top Tracks</h2>
                <div className="section-rule" aria-hidden="true" />
              </div>
              <span className="card-meta tabular-nums">
                {SOUNDCLOUD_STATS.followers} followers · {SOUNDCLOUD_STATS.tracks} tracks ·{' '}
                {SOUNDCLOUD_STATS.totalPlays} total plays
              </span>
            </div>

            <div
              data-gsap="stagger-group"
              className="flex flex-col divide-y divide-[var(--line)] border border-[var(--line)] rounded-md bg-[var(--card)]"
            >
              {TOP_TRACKS.map((track, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                const metaParts = [track.releaseDate, track.genre].filter(Boolean).join(' · ');

                return (
                  <div
                    key={track.id}
                    data-gsap="stagger-item"
                    className="px-gutter-lg py-gutter-md flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="track-rank tabular-nums w-8 shrink-0">
                          {indexLabel}
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-[var(--brown)] truncate">
                            {track.title}
                          </span>
                          {metaParts && (
                            <span className="text-[0.82rem] text-[var(--brown-soft)] tabular-nums">
                              {metaParts}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="track-plays tabular-nums whitespace-nowrap shrink-0">
                        {track.plays}
                      </span>
                    </div>
                    {track.soundcloudUrl && (
                      <SoundCloudEmbed
                        trackUrl={track.soundcloudUrl}
                        title={track.title}
                        height={116}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* SoundCloud Profile Playlist Embed */}
            <div data-gsap="section-reveal" className="pt-4 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="card-meta inline-flex items-center gap-2">
                  <PlatformIcon platform="soundcloud" size={16} className="text-[var(--red)]" />
                  <span>Full SoundCloud Profile Playlist (30 Tracks)</span>
                </span>
                <a
                  href={SOUNDCLOUD_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-type inline-flex items-center gap-1 text-[var(--red)] hover:text-[var(--red-dark)] hover:underline"
                >
                  <span>Open SoundCloud Profile</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <SoundCloudEmbed
                trackUrl={SOUNDCLOUD_PROFILE_URL}
                title="Ronnie W. Scott SoundCloud Profile Playlist"
                height={300}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Streaming Directory with Two-Page Note */}
      <section id="streaming" className="bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
          <div data-gsap="section-reveal" className="flex flex-col">
            <span className="eyebrow">Where to Stream</span>
            <h2 className="section-heading">Streaming Artist Pages</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="section-intro max-w-prose text-pretty">
              Please note: Spotify and Apple Music each have two artist pages under Ronnie W. Scott&apos;s name. Use the release labels below to find the exact album or EP you&apos;re looking for.
            </p>
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {musicChannels.map((channel) => (
              <a
                key={channel.id}
                data-gsap="stagger-item"
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[var(--card)] hover:bg-[var(--beige)]/50 border border-[var(--line)] rounded-md p-gutter-lg flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded bg-[var(--cream-2)] border border-[var(--line)] text-[var(--red)]">
                    <PlatformIcon platform={channel.iconKey} size={22} />
                  </span>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="card-meta">{channel.musicBadge}</span>
                    <h3 className="stream-card-h3">{channel.musicTitle}</h3>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[var(--red)] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
