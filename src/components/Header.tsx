import { useCallback, useEffect, useRef, useState } from 'react';
import { contacts, navItems } from '../data/site';
import { lockScroll, scrollToId } from '../lib/scroll';
import type { Theme } from '../hooks/useTheme';
import { ArrowUpRight, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const clear = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive('');
    };
    window.addEventListener('scroll', clear, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', clear);
    };
  }, []);

  // Lock the page while the mobile menu is open and manage focus.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        hamburgerRef.current?.focus({ preventScroll: true });
      }
      return;
    }
    wasOpen.current = true;
    lockScroll(true);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusables = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !menuRef.current.contains(current))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !menuRef.current.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      lockScroll(false);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1081px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const handleNav = useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const isMenu = Boolean(event.currentTarget.closest('.mobile-menu'));
    if (isMenu) {
      setOpen(false);
      window.setTimeout(() => {
        scrollToId(id);
        window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
      }, 90);
    } else {
      scrollToId(id);
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
    }
  }, []);

  const themeLabel = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#top" className="brand" onClick={(event) => handleNav(event, 'top')} aria-label="Сурков Артём — на главную">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="40" height="40">
                <rect width="64" height="64" rx="18" fill="var(--md-sys-color-primary)" />
                <path
                  d="M43 20.5c-4.6-4.6-21-5-21 5.8 0 11.4 22.5 6.6 22.5 18.2 0 9.7-15.4 10.6-23 4.2"
                  fill="none"
                  stroke="var(--md-sys-color-on-primary)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__name">Сурков</span>
              <span className="brand__sub label">Портфолио · 2026</span>
            </span>
          </a>

          <nav className="header__nav" aria-label="Основная навигация">
            <ul className="header__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`header__link ${active === item.id ? 'is-active' : ''}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    onClick={(event) => handleNav(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <button type="button" className="icon-btn theme-toggle" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
              <span className={`theme-toggle__icon ${theme === 'dark' ? 'is-sun' : 'is-moon'}`}>
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </span>
            </button>
            <a
              className="btn btn--filled btn--sm header__cta"
              href={contacts.telegram.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Написать
              <ArrowUpRight className="icon-diagonal" />
            </a>
            <button
              ref={hamburgerRef}
              type="button"
              className="icon-btn header__burger"
              aria-label="Открыть меню"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Навигация по портфолио"
        aria-hidden={!open}
      >
        <div className="container mobile-menu__top">
          <span className="brand" aria-hidden="true">
            <span className="brand__mark">
              <svg viewBox="0 0 64 64" width="40" height="40">
                <rect width="64" height="64" rx="18" fill="var(--md-sys-color-primary)" />
                <path
                  d="M43 20.5c-4.6-4.6-21-5-21 5.8 0 11.4 22.5 6.6 22.5 18.2 0 9.7-15.4 10.6-23 4.2"
                  fill="none"
                  stroke="var(--md-sys-color-on-primary)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </span>
          <button ref={closeRef} type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Закрыть меню">
            <CloseIcon />
          </button>
        </div>

        <nav className="container mobile-menu__nav" aria-label="Мобильная навигация">
          {navItems.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} className="mobile-menu__link" onClick={(event) => handleNav(event, item.id)}>
              <span className="mobile-menu__index label label--accent">0{index + 1}</span>
              <span className="mobile-menu__label">{item.label}</span>
              <ArrowUpRight className="mobile-menu__arrow" />
            </a>
          ))}
        </nav>

        <div className="container mobile-menu__foot">
          <a href={contacts.telegram.href} target="_blank" rel="noopener noreferrer" className="btn btn--filled">
            Telegram · {contacts.telegram.handle}
            <ArrowUpRight className="icon-diagonal" />
          </a>
          <a href={contacts.vk.href} target="_blank" rel="noopener noreferrer" className="btn btn--outlined">
            VK · {contacts.vk.handle}
          </a>
        </div>
      </div>
    </>
  );
}
