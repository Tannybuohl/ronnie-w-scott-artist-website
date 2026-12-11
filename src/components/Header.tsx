import type { PageRoute } from '../data/artistData';
import { ARTIST_INFO } from '../data/artistData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'music', label: 'Music' },
  { id: 'about', label: 'About' },
  { id: 'connect', label: 'Connect' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[var(--cream)]/95 backdrop-blur-sm border-b border-[var(--line)]">
      <div className="max-w-[1200px] mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex flex-col text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] rounded-sm"
        >
          <span className="brand-name whitespace-nowrap">
            Ronnie <span className="text-[var(--red)]">W.</span> Scott
          </span>
          <span className="brand-sub whitespace-nowrap">
            {ARTIST_INFO.locationShort}
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="flex items-center gap-5 sm:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`nav-link-type pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] rounded-sm ${
                  isActive
                    ? 'text-[var(--red)] border-b-2 border-[var(--red)]'
                    : 'text-[var(--brown-soft)] hover:text-[var(--red)] border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('connect', 'shop')}
            className="btn-type inline-flex items-center justify-center bg-[var(--red)] text-white hover:bg-[var(--red-dark)] px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)] focus-visible:ring-offset-2"
          >
            Shop Music
          </button>
        </div>
      </div>
    </header>
  );
}
