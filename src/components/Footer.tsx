import { ARTIST_INFO, FOOTER_PLATFORM_LINKS, type PageRoute } from '../data/artistData';
import { PlatformIcon } from './PlatformIcon';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'music', label: 'Music' },
  { id: 'about', label: 'About' },
  { id: 'connect', label: 'Connect' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[rgba(217,180,95,0.25)] bg-[var(--ink)] text-[#f3e8d2]">
      <div className="max-w-[1200px] mx-auto px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
        <div className="flex flex-col gap-3">
          <h3 className="footer-h3">{ARTIST_INFO.name}</h3>
          <p className="text-[0.92rem] text-[#e8dcc4]">
            {ARTIST_INFO.tagline} · {ARTIST_INFO.locationFull}
          </p>
          <p className="text-[0.92rem] text-[#e8dcc4]">
            Publishing: {ARTIST_INFO.publishing}
          </p>
          <div className="flex items-center gap-3 pt-1">
            {FOOTER_PLATFORM_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ARTIST_INFO.name} on ${item.label}`}
                title={item.label}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(217,180,95,0.3)] text-[var(--gold-soft)] hover:bg-[rgba(217,180,95,0.12)] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-soft)]"
              >
                <PlatformIcon platform={item.iconKey} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="footer-h4">Navigation</h4>
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-4">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="nav-link-type text-[#f3e8d2] hover:text-[var(--gold-soft)] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-soft)] rounded-sm"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="footer-h4">Contact</h4>
          {ARTIST_INFO.emails.map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="text-[0.92rem] text-[#f3e8d2] hover:text-[var(--gold-soft)] transition-colors duration-150 break-all"
            >
              {email}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-[rgba(217,180,95,0.25)]">
        <p className="max-w-[1200px] mx-auto px-page-margin py-4 text-center text-[0.92rem] text-[#e8dcc4]">
          © 2026 JUG’S CREATIONS
        </p>
      </div>
    </footer>
  );
}
