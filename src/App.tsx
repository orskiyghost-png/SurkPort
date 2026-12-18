import { useEffect, useLayoutEffect } from 'react';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { useTheme } from './hooks/useTheme';
import { gsap, initSmoothScroll, prefersReducedMotion, scrollToId, ScrollTrigger } from './lib/scroll';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  // Smooth scroll + keyboard-friendly anchor navigation.
  useEffect(() => {
    const destroy = initSmoothScroll();

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      if (anchor.closest('.header') || anchor.closest('.mobile-menu')) return;
      const id = anchor.getAttribute('href')?.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      scrollToId(id);
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      destroy();
    };
  }, []);

  // Open deep links like /#about after the first paint.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash || hash === 'top') return;
    const timer = window.setTimeout(() => scrollToId(hash), 420);
    return () => window.clearTimeout(timer);
  }, []);

  // Restrained editorial motion: intro masks, image clip reveal, one scroll-linked manifesto.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.hero__line-inner', { yPercent: 108, duration: 0.62, stagger: 0.09 }, 0.05)
        .from('.hero__figure-frame', { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power2.out' }, 0.12)
        .from('.hero__figure-frame img', { scale: 1.05, duration: 1.15, ease: 'power2.out' }, 0.12)
        .from('[data-hero="fade"]', { y: 14, autoAlpha: 0, duration: 0.4, stagger: 0.06 }, 0.34);

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.38,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        );
      });

      const rows = gsap.utils.toArray<HTMLElement>('[data-cap-row]');
      if (rows.length) {
        gsap.fromTo(
          rows,
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.36,
            ease: 'power2.out',
            stagger: 0.07,
            scrollTrigger: { trigger: '.cap-list', start: 'top 84%', once: true },
          },
        );
      }

      const band = document.querySelector<HTMLElement>('[data-band]');
      if (band) {
        gsap.fromTo(
          band,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: { trigger: band, start: 'top 86%', once: true },
          },
        );
      }

      const words = gsap.utils.toArray<HTMLElement>('.about__word');
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.07,
            scrollTrigger: { trigger: '[data-manifesto]', start: 'top 82%', end: 'bottom 60%', scrub: 0.5 },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>('.section-head__rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: { trigger: rule, start: 'top 92%', once: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const loadTimer = window.setTimeout(refresh, 500);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(loadTimer);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Capabilities />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
