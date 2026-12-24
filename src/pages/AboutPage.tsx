import { useRef } from 'react';
import { ARTIST_INFO, type PageRoute } from '../data/artistData';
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
            <h2 className="section-heading">The Storyteller</h2>
            <div className="section-rule" aria-hidden="true" />
            <blockquote className="mt-6 max-w-2xl">
              <p className="pull-quote">
                &ldquo;... this song hits you with one little truth-bomb after the other, fanastic!&rdquo;
              </p>
              <cite className="pull-quote-cite block mt-2">
                -SongTown (Comes and Goes)
              </cite>
            </blockquote>
          </div>

          {/* Ronnie's bio blurb, verbatim (23 Dec 2026), current-day photo beside it */}
          <div data-gsap="section-reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-5 text-[var(--brown-soft)] text-base sm:text-lg leading-relaxed">
              <p className="text-pretty">
                I was offered a music publishing deal and beginning to get noticed. I played at The Bluebird and other venues around Memphis and Nashville. It was time to make a decision. Take the plunge and fully commit to the music? As an Electrical Engineer with a promising technical path in the real world, I had other options. I had been pretty sick and stared down mortality a couple of times. I also had 2 small children and a mortgage. My employer offered me a huge opportunity and I opted for the steady paycheck and health care. Truth is, I was scared to death. Ultimately, I became a manufacturing executive for 30 years, traveling the world, making a difference where ever I could.
              </p>
              <p className="text-pretty">
                This is me today. Now the situation is much different.
              </p>
              <p className="text-pretty">
                The kids are grown. I&apos;ve retired. The bills are paid. Now, it&apos;s my turn! I want to learn new things and master the craft of songwriting. I want to give my songs some light and air and see if they touch folks the way they did a long time ago. I owe it to myself.
              </p>
              <p className="text-pretty">
                That&apos;s the plan! Follow along if you like. It&apos;s going to be fun!
              </p>
            </div>
            <figure className="lg:col-span-5 lg:sticky lg:top-24 bg-[var(--card)] border border-[var(--line)] rounded-md p-gutter-sm">
              <ResilientImage
                src="/about-ronnie-today.jpg"
                alt="Ronnie W. Scott today, singing into a microphone with his guitar"
                fallbackLabel={ARTIST_INFO.name}
                className="w-full aspect-[4/5] object-cover object-top rounded"
              />
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
