import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { CaseDialog } from './components/CaseDialog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ScrollProgress } from './components/ScrollProgress';
import { Stack } from './components/Stack';
import { Works } from './components/Works';
import type { Project } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { gsap, hasFinePointer, initSmoothScroll, prefersReducedMotion, scrollToId, ScrollTrigger } from './lib/scroll';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selected, setSelected] = useState<Project | null>(null);

  const openCase = useCallback((project: Project) => setSelected(project), []);
  const closeCase = useCallback(() => setSelected(null), []);

  // Smooth scroll + keyboard-friendly anchor navigation.
  useEffect(() => {
    const destroy = initSmoothScroll();

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      if (anchor.closest('.header') || anchor.closest('.mobile-menu') || anchor.closest('.case')) return;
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

  // Open deep links like /#works after the first paint.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash || hash === 'top') return;
    const timer = window.setTimeout(() => scrollToId(hash), 420);
    return () => window.clearTimeout(timer);
  }, []);

  // All scroll-driven motion lives in one GSAP context so it can be reverted cleanly.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .from('[data-hero="meta"]', { y: 18, autoAlpha: 0, duration: 0.7 }, 0.08)
        .from('.hero__line-inner', { yPercent: 114, duration: 1.05, stagger: 0.1 }, 0.14)
        .from('.hero__badge', { scale: 0.55, autoAlpha: 0, rotate: -50, duration: 0.95, ease: 'back.out(1.6)' }, 0.56)
        .from('[data-hero="aside"]', { y: 26, autoAlpha: 0, duration: 0.8 }, 0.62)
        .from('[data-hero="bottom"]', { y: 22, autoAlpha: 0, duration: 0.8 }, 0.76)
        .from('.hero__blob-wrap', { scale: 0.72, autoAlpha: 0, duration: 1.5, stagger: 0.1, ease: 'power3.out' }, 0);

      // Pointer parallax for the blur blobs — desktop and non-reduced-motion only.
      if (hasFinePointer()) {
        const hero = document.querySelector<HTMLElement>('.hero');
        const wraps = gsap.utils.toArray<HTMLElement>('.hero__blob-wrap');
        if (hero && wraps.length) {
          const depths = [42, -34, 24];
          const movers = wraps.map((wrap, index) => ({
            x: gsap.quickTo(wrap, 'x', { duration: 1.25, ease: 'power3.out' }),
            y: gsap.quickTo(wrap, 'y', { duration: 1.25, ease: 'power3.out' }),
            depth: depths[index] ?? 24,
          }));
          const onMove = (event: MouseEvent) => {
            if (event.clientY > window.innerHeight * 1.15) return;
            const nx = (event.clientX / window.innerWidth - 0.5) * 2;
            const ny = (event.clientY / window.innerHeight - 0.5) * 2;
            movers.forEach((mover) => {
              mover.x(nx * mover.depth);
              mover.y(ny * mover.depth);
            });
          };
          window.addEventListener('mousemove', onMove, { passive: true });
        }
      }

      // Hero drifts away gently on scroll.
      gsap.to('.hero__stage', {
        yPercent: 10,
        autoAlpha: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // Generic scroll reveal.
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 87%', once: true },
          },
        );
      });

      // Works grid reveal.
      const cards = gsap.utils.toArray<HTMLElement>('[data-works-grid] .work-card');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 46, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.09,
            scrollTrigger: { trigger: '[data-works-grid]', start: 'top 82%', once: true },
          },
        );
      }

      // Manifesto: words light up as the reader scrolls through them.
      const words = gsap.utils.toArray<HTMLElement>('.about__word');
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: '[data-manifesto]', start: 'top 82%', end: 'bottom 58%', scrub: 0.6 },
          },
        );
      }

      // Slow parallax on the art images.
      gsap.utils.toArray<HTMLElement>('[data-parallax-img]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('figure') ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      // Section rules draw in from the left.
      gsap.utils.toArray<HTMLElement>('.section-head__rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: rule, start: 'top 93%', once: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const loadTimer = window.setTimeout(refresh, 600);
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
      <ScrollProgress />
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Works onOpen={openCase} />
        <Capabilities />
        <About />
        <Stack />
        <Contact />
      </main>

      <Footer />

      <CaseDialog project={selected} onClose={closeCase} />

      <div className="grain" aria-hidden="true" />
    </>
  );
}
