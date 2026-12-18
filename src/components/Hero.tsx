import { contacts } from '../data/site';
import { useClock } from '../hooks/useClock';
import { ArrowDown, ArrowUpRight, StarIcon } from './Icons';
import { Magnetic } from './Magnetic';

export function Hero() {
  const time = useClock();

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__blob-wrap" data-blob="primary">
          <div className="hero__blob hero__blob--primary" />
        </div>
        <div className="hero__blob-wrap" data-blob="secondary">
          <div className="hero__blob hero__blob--secondary" />
        </div>
        <div className="hero__blob-wrap" data-blob="tertiary">
          <div className="hero__blob hero__blob--tertiary" />
        </div>
      </div>

      <div className="container hero__inner">
        <div className="hero__meta" data-hero="meta">
          <span className="hero__status label">
            <span className="hero__dot" aria-hidden="true" />
            Открыт к проектам
          </span>
          <span className="hero__place label">
            Россия · МСК <span className="hero__time">{time}</span>
          </span>
          <span className="hero__edition label">Портфолио 2026</span>
        </div>

        <div className="hero__stage">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">СУРКОВ</span>
            </span>
            <span className="hero__line hero__line--row">
              <span className="hero__line-clip">
                <span className="hero__line-inner">АРТЁМ</span>
              </span>
              <span className="hero__badge" aria-hidden="true">
                <svg className="hero__badge-ring" viewBox="0 0 200 200">
                  <defs>
                    <path id="hero-badge-path" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                  </defs>
                  <text>
                    <textPath href="#hero-badge-path" startOffset="0">
                      AI ENGINEER • MOTION DESIGN • UI/UX • ХУДОЖНИК •
                    </textPath>
                  </text>
                </svg>
                <StarIcon className="hero__badge-star" />
              </span>
            </span>
          </h1>

          <div className="hero__aside" data-hero="aside">
            <p className="hero__roles label label--accent">
              AI Engineer / Motion Design / UI/UX Designer / Художник
            </p>
            <p className="hero__lead">
              Проектирую интерфейсы, оживляю их движением и собираю AI-продукты — от первой идеи до рабочего
              продакшена.
            </p>
          </div>
        </div>

        <div className="hero__bottom" data-hero="bottom">
          <div className="hero__actions">
            <Magnetic>
              <a className="btn btn--filled" href="#works" data-anchor="works">
                Смотреть работы
                <ArrowDown className="icon-arrow" />
              </a>
            </Magnetic>
            <Magnetic strength={0.14}>
              <a
                className="btn btn--outlined"
                href={contacts.telegram.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram · {contacts.telegram.handle}
                <ArrowUpRight className="icon-diagonal" />
              </a>
            </Magnetic>
          </div>

          <a className="hero__scroll" href="#works" data-anchor="works" aria-label="Листайте к работам">
            <span className="label">Листайте</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
