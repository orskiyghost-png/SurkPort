import { contacts, roles } from '../data/site';
import { ArrowDown, ArrowUpRight } from './Icons';

const BASE = import.meta.env.BASE_URL;

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__intro">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">Артём</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner">Сурков</span>
            </span>
          </h1>
        </div>

        <figure className="hero__figure">
          <div className="hero__figure-frame">
            <img
              src={`${BASE}art/sculpture.jpg`}
              alt="Красная глянцевая скульптура-спираль на светлом фоне"
              width={920}
              height={1200}
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <figcaption className="label">Скульптура / алый лак / 2026</figcaption>
        </figure>

        <div className="hero__body" data-hero="fade">
          <ul className="hero__roles label" aria-label="Роли">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
          <p className="hero__lead">
            Делаю интерфейсы, движение и AI-продукты: от идеи до запуска.
          </p>
        </div>

        <div className="hero__actions" data-hero="fade">
          <a
            className="text-link text-link--lg"
            href={contacts.telegram.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram · {contacts.telegram.handle}
            <ArrowUpRight />
          </a>
          <a
            className="text-link"
            href={contacts.vk.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            VK · {contacts.vk.handle}
            <ArrowUpRight />
          </a>
        </div>

        <a className="hero__scroll label" href="#about" data-scroll-to="about">
          Листать
          <ArrowDown />
        </a>
      </div>
    </section>
  );
}
