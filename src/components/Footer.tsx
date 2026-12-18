import { ArrowUp } from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="label">© 2026 Сурков Артём · Москва</p>
        <p className="label footer__colophon">React · GSAP · GitHub Pages</p>
        <a className="footer__top label" href="#top" data-scroll-to="top">
          Наверх
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
