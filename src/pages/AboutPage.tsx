import { useRef } from 'react';
import { ARTIST_INFO, BIO_CHAPTERS, type PageRoute } from '../data/artistData';
import { ResilientImage } from '../components/ResilientImage';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef);

  return (
    <div ref={pageRef}>
      {/* About Hero */}
      <section className="border-b border-[rgba(217,180,95,0.25)] bg-gradient-to-br from-[#2b1f14] via-[#3a2a1c] to-[#4a3524]">
        <div
          data-gsap="section-reveal"
          className="max-w-[1200px] mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
        >
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <span className="hero-kicker">Biography</span>
              <h1 className="inner-hero-title text-balance">The Man Behind the Songs</h1>
            </div>
            <p className="hero-quote text-pretty">
              &ldquo;This is me … a hundred years ago … IYKYK&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="btn-type inline-flex items-center justify-center bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-soft)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b1f14]"
              >
                Explore Discography
              </button>
              <button
                type="button"
                onClick={() => onNavigate('connect')}
                className="btn-type inline-flex items-center justify-center bg-transparent text-[#f3e8d2] border border-[rgba(243,232,210,0.45)] hover:bg-white/10 px-gutter-lg py-3 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-soft)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b1f14]"
              >
                Connect with Ronnie
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="bg-[#2b1f14]/60 border border-[rgba(217,180,95,0.28)] rounded-md p-gutter-sm">
              <ResilientImage
                src={ARTIST_INFO.aboutImage.url}
                alt={ARTIST_INFO.aboutImage.alt}
                fallbackLabel="Greensboro, Georgia"
                className="w-full aspect-[4/3] object-cover rounded"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="bg-[var(--cream-2)]">
        <div className="max-w-[1200px] mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
          <div data-gsap="section-reveal" className="flex flex-col">
            <span className="eyebrow">Greensboro, Georgia</span>
            <h2 className="section-heading">Life &amp; Songwriting</h2>
            <div className="section-rule" aria-hidden="true" />
            <blockquote className="mt-6 max-w-2xl">
              <p className="pull-quote">
                &ldquo;{ARTIST_INFO.quote}&rdquo;
              </p>
              <cite className="pull-quote-cite block mt-2">
                — {ARTIST_INFO.name}
              </cite>
            </blockquote>
          </div>

          <div data-gsap="stagger-group" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {BIO_CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                data-gsap="stagger-item"
                className="bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="card-meta">{chapter.kicker}</span>
                <h3 className="chapter-h3">{chapter.title}</h3>
                <p className="text-[var(--brown-soft)] text-pretty">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
