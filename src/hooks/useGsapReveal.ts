import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isPluginRegistered = false;

export function ensureGsapRegistered(): void {
  if (!isPluginRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    isPluginRegistered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  try {
    ensureGsapRegistered();
    ScrollTrigger.refresh();
  } catch {
    // Keep content resilient if GSAP is unavailable
  }
}

/**
 * Reusable GSAP + ScrollTrigger reveal hook.
 * All initial hidden states are applied strictly by GSAP so content remains
 * completely visible if JS animations are skipped or unavailable.
 */
export function useGsapReveal(
  scopeRef: RefObject<HTMLElement | null>,
  options?: { hasHero?: boolean },
): void {
  const hasHero = options?.hasHero ?? false;

  useLayoutEffect(() => {
    const scopeEl = scopeRef.current;
    if (!scopeEl || typeof window === 'undefined') return;
    if (prefersReducedMotion()) return;

    let ctx: gsap.Context | undefined;

    try {
      ensureGsapRegistered();

      ctx = gsap.context(() => {
        // 1. Optional Hero entrance animation (on load)
        if (hasHero) {
          const heroItems = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="hero-item"]');
          if (heroItems.length > 0) {
            gsap.from(heroItems, {
              opacity: 0,
              y: 26,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          }

          // Subtle parallax on hero photo with scrub
          const heroParallaxImg = scopeEl.querySelector<HTMLElement>('[data-gsap="hero-parallax"]');
          const heroSection = scopeEl.querySelector<HTMLElement>('[data-gsap="hero-section"]');
          if (heroParallaxImg && heroSection) {
            gsap.fromTo(
              heroParallaxImg,
              { yPercent: -4, scale: 1.08 },
              {
                yPercent: 4,
                scale: 1.08,
                ease: 'none',
                scrollTrigger: {
                  trigger: heroSection,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              },
            );
          }
        }

        // 2. Section ScrollTrigger reveals
        const sections = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="section-reveal"]');
        sections.forEach((section) => {
          gsap.from(section, {
            opacity: 0,
            y: 28,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          });
        });

        // 3. Staggered reveals for track cards, album cards, chapters, shop items
        const staggerGroups = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="stagger-group"]');
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
          if (items.length === 0) return;

          gsap.from(items, {
            opacity: 0,
            y: 22,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          });
        });

        // 4. Animated stat counters
        const counters = scopeEl.querySelectorAll<HTMLElement>('[data-gsap="counter"]');
        if (counters.length > 0) {
          const counterTrigger =
            scopeEl.querySelector<HTMLElement>('[data-gsap="counter-group"]') ?? counters[0];

          counters.forEach((el) => {
            const rawTarget = Number(el.dataset.target ?? '0');
            const prefix = el.dataset.prefix ?? '';
            const useCommas = el.dataset.commas === 'true';
            const finalText = el.textContent ?? '';
            const state = { value: 0 };

            gsap.to(state, {
              value: rawTarget,
              duration: 1.25,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: counterTrigger,
                start: 'top 85%',
                once: true,
              },
              onUpdate: () => {
                const rounded = Math.round(state.value);
                const formatted = useCommas
                  ? rounded.toLocaleString('en-US')
                  : String(rounded);
                el.textContent = `${prefix}${formatted}`;
              },
              onComplete: () => {
                el.textContent = finalText;
              },
            });
          });
        }
      }, scopeEl);

      // Ensure ScrollTrigger calculates positions accurately after layout
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    } catch {
      // If GSAP throws, revert so nothing stays hidden
      ctx?.revert();
    }

    return () => {
      ctx?.revert();
    };
  }, [scopeRef, hasHero]);
}
