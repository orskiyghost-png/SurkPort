import { contacts } from '../data/site';
import { ArrowUp } from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="36" height="36">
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
          <div>
            <p className="footer__name">Сурков Артём</p>
            <p className="label">AI Engineer · Motion · UI/UX · Художник</p>
          </div>
        </div>

        <p className="label footer__note">© 2026 · Россия · Сделано вручную на React, GSAP и Material 3</p>

        <nav className="footer__links" aria-label="Социальные сети и наверх">
          <a href={contacts.github.href} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={contacts.telegram.href} target="_blank" rel="noopener noreferrer">
            Telegram
          </a>
          <a href={contacts.vk.href} target="_blank" rel="noopener noreferrer">
            VK
          </a>
          <a href="#top" data-anchor="top" className="footer__top">
            Наверх
            <ArrowUp />
          </a>
        </nav>
      </div>
    </footer>
  );
}
