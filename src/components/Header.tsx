import { useCallback, useEffect, useRef, useState } from 'react';
import { contacts, navItems } from '../data/site';
import { lockScroll, scrollToId } from '../lib/scroll';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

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
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const clear = () => {
      if (window.scrollY < window.innerHeight * 0.55) setActive('');
    };
    window.addEventListener('scroll', clear, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', clear);
    };
  }, []);

  // Lock the page while the mobile menu is open and keep focus inside it.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        menuButtonRef.current?.focus({ preventScroll: true });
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

  useEffect(() => {
    const query = window.matchMedia('(min-width: 901px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const handleNav = useCallback((event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const isMenu = Boolean(event.currentTarget.closest('.mobile-menu'));
    const go = () => {
      scrollToId(id);
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
    };
    if (isMenu) {
      setOpen(false);
      window.setTimeout(go, 90);
    } else {
      go();
    }
  }, []);

  const themeAction = theme === 'dark' ? 'Светлая' : 'Тёмная';
  const themeLabel = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <a href="#top" className="brand" onClick={(event) => handleNav(event, 'top')}>
            Сурков Артём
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
            <button
              type="button"
              className="header__link theme-toggle"
              onClick={onToggleTheme}
              aria-label={themeLabel}
            >
              {themeAction}
            </button>
            <a
              className="header__write"
              href={contacts.telegram.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Написать
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="header__menu-btn"
              aria-label="Открыть меню"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Меню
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
            Сурков Артём
          </span>
          <button
            ref={closeRef}
            type="button"
            className="mobile-menu__close"
            onClick={() => setOpen(false)}
          >
            Закрыть
          </button>
        </div>

        <nav className="container mobile-menu__nav" aria-label="Мобильная навигация">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-menu__link"
              onClick={(event) => handleNav(event, item.id)}
            >
              <span className="label label--index">0{index + 1}</span>
              <span className="mobile-menu__label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="container mobile-menu__foot">
          <a href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
            Telegram · {contacts.telegram.handle}
          </a>
          <a href={contacts.vk.href} target="_blank" rel="noopener noreferrer">
            VK · {contacts.vk.handle}
          </a>
          <button type="button" className="mobile-menu__theme" onClick={onToggleTheme} aria-label={themeLabel}>
            {themeAction} тема
          </button>
        </div>
      </div>
    </>
  );
}
