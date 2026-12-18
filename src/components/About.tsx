import { facts, principles } from '../data/site';

const BASE = import.meta.env.BASE_URL;

const manifesto =
  'Меня зовут Артём. Работаю на стыке инженерии, дизайна и движения: собираю AI-инструменты, проектирую интерфейсы и оживляю их так, чтобы каждый элемент был на своём месте.';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <span className="label section-head__index">04</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Обо мне</span>
        </div>

        <div className="about__grid">
          <div className="about__art" data-about-art>
            <figure className="about__figure about__figure--main">
              <div className="about__figure-frame">
                <img
                  src={`${BASE}art/sculpture.jpg`}
                  alt="Красная глянцевая скульптура-спираль на светлом фоне"
                  width={920}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  data-parallax-img
                />
              </div>
              <figcaption className="label">Скульптура / алый лак / 2026</figcaption>
            </figure>

            <figure className="about__figure about__figure--sub">
              <div className="about__figure-frame">
                <img
                  src={`${BASE}art/craft.jpg`}
                  alt="Руки раскладывают алые карточки по сетке на светлом столе"
                  width={1180}
                  height={920}
                  loading="lazy"
                  decoding="async"
                  data-parallax-img
                />
              </div>
              <figcaption className="label">Процесс / сетка / 2026</figcaption>
            </figure>
          </div>

          <div className="about__content">
            <h2 id="about-title" className="display about__title" data-reveal>
              Делаю сам —<br />
              от идеи до запуска<span className="accent-dot">.</span>
            </h2>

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
                Mini App и LLM-агентами. Люблю задачи, где нужно разобраться в чужой предметной области и собрать
                инструмент, который экономит время.
              </p>
              <p data-reveal>
                Не разделяю дизайн и разработку: макет, который нельзя собрать, — плохой макет. Поэтому довожу
                проект до продакшена сам и отвечаю за сетку, типографику, анимацию и то, чтобы всё работало без
                багов.
              </p>
            </div>

            <dl className="about__facts">
              {facts.map((fact) => (
                <div className="about__fact" key={fact.label} data-reveal>
                  <dt className="label about__fact-label">{fact.label}</dt>
                  <dd className="about__fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="principles">
          {principles.map((principle) => (
            <article className="principle" key={principle.index} data-reveal>
              <span className="label label--accent">{principle.index}</span>
              <h3 className="principle__title">{principle.title}</h3>
              <p className="principle__text">{principle.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
