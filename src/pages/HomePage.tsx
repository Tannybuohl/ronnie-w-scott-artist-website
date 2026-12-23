import { useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  ALBUMS,
  ARTIST_INFO,
  LATEST_TRACK,
  SOUNDCLOUD_STATS,
  STREAMING_CHANNELS,
  TOP_TRACKS,
  type PageRoute,
} from '../data/artistData';
import { ResilientImage } from '../components/ResilientImage';
import { PlatformIcon } from '../components/PlatformIcon';
import { SoundCloudEmbed } from '../components/SoundCloudEmbed';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, { hasHero: true });

  const homeChannels = STREAMING_CHANNELS.slice(0, 6);

  return (
    <div ref={pageRef}>
      {/* 1. Hero Section */}
      <section
        data-gsap="hero-section"
        className="border-b border-[rgba(217,180,95,0.25)] bg-gradient-to-br from-[#2b1f14] via-[#3a2a1c] to-[#4a3524]"
      >
        <div className="max-w-[1200px] mx-auto px-page-margin py-[clamp(3.5rem,8vw,6.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div data-gsap="hero-item" className="flex flex-col">
              <span className="hero-kicker">PROUD MISSISSIPPIAN</span>
              <h1 className="hero-title text-balance">
                RONNIE <span className="text-[var(--gold-soft)]">W.</span> SCOTT
              </h1>
            </div>
            {/* Ronnie's welcome blurb, verbatim (21 Dec 2026 round-one edit) */}
            <div data-gsap="hero-item" className="flex flex-col gap-4 text-[#f3e8d2]">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">WELCOME! Pleased to meet you!</h2>
              <p className="text-base sm:text-lg leading-relaxed text-pretty">
                I am a: Veteran. Survivor. Engineer. Executive. Builder. Creator. Poet. Singer. Songwriter. Musician. Believer. Dreamer. Optimist.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-pretty">
                What an amazing adventure life has been! This story revolves around a humble Father, Husband, and Son - navigating the "4th quarter" of life. My sincere goal is to share my music with you and the rest of the universe. I want to make a difference in peoples lives. I want to move you. Make you smile. Make you cry. Make you think. From my heart to yours. Won't you tag along?
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure
              data-gsap="hero-item"
              className="bg-[#2b1f14]/60 border border-[rgba(217,180,95,0.28)] rounded-md p-gutter-sm"
            >
              <div className="overflow-hidden rounded">
                <ResilientImage
                  src={ARTIST_INFO.heroImage.url}
                  alt={ARTIST_INFO.heroImage.alt}
                  fallbackLabel={ARTIST_INFO.name}
                  gsapRole="hero-parallax"
                  className="w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] object-cover object-top rounded will-change-transform"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Latest Track Section */}
      <section id="latest-track" className="border-b border-[var(--line)] bg-[var(--cream-2)]">
        <div data-gsap="section-reveal" className="max-w-[1200px] mx-auto px-page-margin py-gutter-xl">
          <div className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="card-meta tabular-nums inline-flex items-center gap-2">
                  <PlatformIcon platform="soundcloud" size={15} className="text-[var(--red)]" />
                  <span>Latest Track · {LATEST_TRACK.releaseDate}</span>
                </span>
                <h2 className="card-h3">
                  {LATEST_TRACK.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="btn-type text-[var(--red)] hover:text-[var(--red-dark)] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] rounded-sm"
              >
                All Music
              </button>
            </div>

            {LATEST_TRACK.soundcloudUrl && (
              <SoundCloudEmbed
                trackUrl={LATEST_TRACK.soundcloudUrl}
                title={LATEST_TRACK.title}
                height={116}
              />
            )}
          </div>
        </div>
      </section>

      {/* 3. Top Tracks on SoundCloud */}
      <section className="border-b border-[var(--line)] bg-[var(--cream)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <div
            data-gsap="section-reveal"
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--line)] pb-gutter-lg"
          >
            <div className="flex flex-col">
              <span className="eyebrow inline-flex items-center gap-2">
                <PlatformIcon platform="soundcloud" size={16} className="text-[var(--red)]" />
                <span>SoundCloud</span>
              </span>
              <h2 className="section-heading">Top Tracks on SoundCloud</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>

            <div
              data-gsap="counter-group"
              className="bg-[var(--brown)] rounded-md px-6 py-4 flex flex-wrap items-center gap-7"
            >
              <div className="flex flex-col gap-1">
                <span
                  data-gsap="counter"
                  data-target="174"
                  className="stat-number tabular-nums"
                >
                  {SOUNDCLOUD_STATS.followers}
                </span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="flex flex-col gap-1">
                <span
                  data-gsap="counter"
                  data-target="30"
                  className="stat-number tabular-nums"
                >
                  {SOUNDCLOUD_STATS.tracks}
                </span>
                <span className="stat-label">Tracks</span>
              </div>
              <div className="flex flex-col gap-1">
                <span
                  data-gsap="counter"
                  data-target="8627"
                  data-prefix="~"
                  data-commas="true"
                  className="stat-number tabular-nums"
                >
                  {SOUNDCLOUD_STATS.totalPlays}
                </span>
                <span className="stat-label">Total Plays</span>
              </div>
            </div>
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {TOP_TRACKS.map((track) => {
              const metaParts = [track.releaseDate, track.genre].filter(Boolean).join(' · ');

              return (
                <div
                  key={track.id}
                  data-gsap="stagger-item"
                  className="bg-[var(--card)] border border-[var(--line)] rounded px-gutter-lg py-gutter-md flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-bold text-[var(--brown)] truncate">
                        {track.title}
                      </span>
                      {metaParts && (
                        <span className="text-[0.82rem] text-[var(--brown-soft)] tabular-nums">
                          {metaParts}
                        </span>
                      )}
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
        </div>
      </section>

      {/* 4. Albums & Releases */}
      <section className="border-b border-[var(--line)] bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin pt-section pb-gutter-lg flex flex-col gap-gutter-xl">
          <div data-gsap="section-reveal" className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col">
              <span className="eyebrow">Discography</span>
              <h2 className="section-heading">Albums &amp; EP</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="btn-type text-[var(--red)] hover:text-[var(--red-dark)] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] rounded-sm"
            >
              Explore All Releases
            </button>
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
            {ALBUMS.map((album) => (
              <article
                key={album.id}
                data-gsap="stagger-item"
                className="bg-[var(--card)] border border-[var(--line)] rounded-md overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('music')}
                  className="text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[var(--beige)]">
                    <ResilientImage
                      src={album.imageUrl}
                      alt={album.imageAlt}
                      fallbackLabel={album.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-2">
                    <span className="card-meta tabular-nums">
                      {album.formatHome}
                    </span>
                    <h3 className="card-h3">
                      {album.title}
                    </h3>
                    <p className="text-[var(--brown-soft)] text-pretty whitespace-pre-line">
                      {album.homeDescription}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Teaser & 6. Shop Teaser */}
      <section className="border-b border-[var(--line)] bg-[var(--cream)]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-[clamp(3rem,7vw,5.5rem)] grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
        >
          <div className="lg:col-span-9 flex flex-col justify-between gap-gutter-lg sm:pl-6 lg:pl-10">
            <div className="flex flex-col">
              <span className="eyebrow">The Story</span>
              <h2 className="section-heading text-balance">
                From Mississippi to Greensboro, Georgia
              </h2>
              <div className="section-rule" aria-hidden="true" />
              {/* Ronnie's Story blurb, verbatim (23 Dec 2026 HOME page edit) */}
              <blockquote className="mt-2 max-w-3xl">
                <p className="font-serif italic text-[clamp(0.65rem,2.6vw,1.35rem)] leading-relaxed text-[var(--brown)]">
                  <span className="block whitespace-nowrap">A poor boy from Mississippi, is destined for the fields</span>
                  <span className="block whitespace-nowrap">Dreamin about all that I could be, with a little money and some wheels</span>
                  <span className="block whitespace-nowrap">Leaving home at seventeen, a really rough road in front of me</span>
                  <span className="block whitespace-nowrap">Always learnin&apos; and workin&apos;, to become who you see</span>
                </p>
                <footer className="mt-4 text-right font-serif italic text-lg text-[var(--brown-soft)]">
                  - &ldquo;So Far, So Good&rdquo;
                </footer>
              </blockquote>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="btn-type inline-flex items-center justify-center gap-2 bg-[var(--card)] text-[var(--brown)] border border-[var(--line)] hover:bg-[var(--cream-2)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
              >
                <span>Read Ronnie&apos;s Story</span>
              </button>
            </div>
          </div>

          <article className="lg:col-span-3 bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col">
              <span className="eyebrow">Music Shop</span>
              <h2 className="section-heading">Own the Recordings</h2>
              <div className="section-rule" aria-hidden="true" />
              <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-4 mt-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-bold text-[var(--brown)]">
                    FATHER – HUSBAND – SON EP
                  </span>
                  <span className="card-price tabular-nums whitespace-nowrap">
                    $15.00
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--brown-soft)]">
                    Digital Singles
                  </span>
                  <span className="card-price tabular-nums whitespace-nowrap">
                    $0.99 each
                  </span>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('connect', 'shop')}
                className="btn-type w-full inline-flex items-center justify-center gap-2 bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
              >
                <span>Browse Catalog &amp; Buy</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 7. Streaming Links Section */}
      <section className="bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-lg">
          <div data-gsap="section-reveal" className="flex flex-col">
            <span className="eyebrow">Listen Everywhere</span>
            <h2 className="section-heading">Streaming &amp; Official Channels</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="section-intro">
              Note: Spotify and Apple Music each list two artist pages under Ronnie W. Scott, separated by release.
            </p>
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {homeChannels.map((channel) => (
              <button
                key={channel.id}
                type="button"
                data-gsap="stagger-item"
                onClick={() => onNavigate('music', 'streaming')}
                className="text-left bg-[var(--card)] hover:bg-[var(--beige)]/50 border border-[var(--line)] rounded-md p-gutter-md flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded bg-[var(--cream-2)] border border-[var(--line)] text-[var(--red)]">
                    <PlatformIcon platform={channel.iconKey} size={20} />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <h3 className="stream-card-h3">{channel.platform}</h3>
                    <span className="text-[0.9rem] text-[var(--brown-soft)] truncate">
                      {channel.homeSubtext}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[var(--red)] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
