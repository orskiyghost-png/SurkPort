import { capabilities } from '../data/site';
import { capabilityIcons } from './Icons';

export function Capabilities() {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <div className="section-head">
          <span className="label section-head__index">03</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Направления</span>
        </div>

        <div className="capabilities__intro">
          <h2 id="capabilities-title" className="display" data-reveal>
            Четыре роли —<br />
            один процесс<span className="accent-dot">.</span>
          </h2>
          <p className="capabilities__lead" data-reveal>
            AI, движение, интерфейсы и художественный вкус — не отдельные услуги, а один способ думать о продукте.
            Обычно работаю сразу на всех четырёх уровнях.
          </p>
        </div>

        <div className="capabilities__grid">
          {capabilities.map((cap, index) => {
            const Icon = capabilityIcons[cap.icon];
            return (
              <article
                key={cap.id}
                className={`cap-card cap-card--${cap.accent} cap-card--${index % 2 === 0 ? 'wide' : 'narrow'}`}
                data-reveal
              >
                <div className="cap-card__top">
                  <span className="label cap-card__index">{cap.index}</span>
                  <span className="cap-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                </div>

                <div className="cap-card__content">
                  <h3 className="cap-card__title">{cap.title}</h3>
                  <p className="cap-card__lead">{cap.lead}</p>
                  <p className="cap-card__text">{cap.text}</p>
                </div>

                <ul className="cap-card__tags" aria-label={`Инструменты: ${cap.title}`}>
                  {cap.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <span className="cap-card__glow" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
