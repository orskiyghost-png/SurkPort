import { manifesto } from '../data/site';

const BASE = import.meta.env.BASE_URL;

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <span className="label label--index">01</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">О себе</span>
        </div>

        <div className="about__grid">
          <div className="about__aside">
            <h2 id="about-title" className="display about__title" data-reveal>
              О себе
            </h2>
          </div>

          <div className="about__body">
            <p className="about__manifesto" data-manifesto>
              {manifesto.split(' ').map((word, index) => (
                <span className="about__word" key={`${word}-${index}`}>
                  {word}{' '}
                </span>
              ))}
            </p>

            <div className="about__cols">
              <p data-reveal>
                Пишу код и проектирую интерфейсы: от лендингов и портфолио до веб-приложений с картами, Telegram
                Mini App и LLM-агентами.
              </p>
              <p data-reveal>
                Не разделяю дизайн и разработку: довожу проект до запуска сам — сетку, типографику, анимацию и код.
              </p>
            </div>
          </div>
        </div>
      </div>

      <figure className="about__band">
        <div className="about__band-frame" data-band>
          <img
            src={`${BASE}art/craft.jpg`}
            alt="Руки раскладывают алые карточки по сетке на светлом столе"
            width={1180}
            height={920}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="container about__band-caption">
          <figcaption className="label">Процесс / сетка / 2026</figcaption>
        </div>
      </figure>
    </section>
  );
}
