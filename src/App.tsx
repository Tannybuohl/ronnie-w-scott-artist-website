import { useCallback, useEffect, useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { NowPlayingBar } from './components/NowPlayingBar';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';
import type { PageRoute } from './data/artistData';
import { refreshScrollTriggers } from './hooks/useGsapReveal';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Ronnie W. Scott — Singer Songwriter | Indie Artist',
  music: 'Music — Ronnie W. Scott',
  about: 'About — Ronnie W. Scott',
  connect: 'Connect & Shop — Ronnie W. Scott',
};

function parseRouteFromLocation(): { page: PageRoute; hash?: string } {
  if (typeof window === 'undefined') return { page: 'home' };
  const path = window.location.pathname.toLowerCase();
  const rawHash = window.location.hash.replace(/^#/, '');

  if (path.includes('/music') || rawHash === 'music') {
    return { page: 'music', hash: rawHash === 'streaming' ? 'streaming' : undefined };
  }
  if (path.includes('/about') || rawHash === 'about') {
    return { page: 'about' };
  }
  if (path.includes('/connect') || rawHash === 'connect' || rawHash === 'shop') {
    return { page: 'connect', hash: rawHash === 'shop' ? 'shop' : undefined };
  }
  if (rawHash === 'streaming') {
    return { page: 'music', hash: 'streaming' };
  }
  return { page: 'home', hash: rawHash || undefined };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromLocation().page);
  const [pendingHash, setPendingHash] = useState<string | undefined>(
    () => parseRouteFromLocation().hash,
  );

  const navigate = useCallback((page: PageRoute, hash?: string) => {
    setCurrentPage(page);
    setPendingHash(hash);

    const nextPath = page === 'home' ? '/' : `/${page}`;
    const nextUrl = hash ? `${nextPath}#${hash}` : nextPath;
    if (typeof window !== 'undefined') {
      window.history.pushState({ page, hash }, '', nextUrl);
    }

    if (!hash) {
      // Instant, not smooth: a smooth scroll racing the page swap left the
      // new page opening mid-scroll at the old position.
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.requestAnimationFrame(() =>
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }),
      );
    } else {
      // Same-page anchor (e.g. Shop Music while already on Connect):
      // pendingHash may not change, so scroll directly if target exists.
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
      }
    }
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    const rafId = window.requestAnimationFrame(() => {
      refreshScrollTriggers();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [currentPage]);

  useEffect(() => {
    if (!pendingHash) return;
    // Retry across layout/animation settling: one early smooth scroll was
    // being overridden by GSAP reveal transforms + ScrollTrigger refresh,
    // landing users at the top/contact area instead of the shop.
    const scrollToTarget = () => {
      const target = document.getElementById(pendingHash);
      if (target) {
        target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        refreshScrollTriggers();
      }
    };
    const timers = [0, 120, 400, 900].map((delay) =>
      window.setTimeout(scrollToTarget, delay),
    );
    const clearTimer = window.setTimeout(() => setPendingHash(undefined), 1000);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(clearTimer);
    };
  }, [currentPage, pendingHash]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromLocation();
      setCurrentPage(parsed.page);
      setPendingHash(parsed.hash);
      if (!parsed.hash) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <AudioProvider>
      <div className="min-h-screen flex flex-col bg-[var(--cream)] text-[var(--ink)]">
        <Header currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1">
          {currentPage === 'home' && <HomePage onNavigate={navigate} />}
          {currentPage === 'music' && <MusicPage onNavigate={navigate} />}
          {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
          {currentPage === 'connect' && <ConnectPage />}
        </main>

        <Footer onNavigate={navigate} />
        <NowPlayingBar />
      </div>
    </AudioProvider>
  );
}
