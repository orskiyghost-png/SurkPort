import { stackGroups } from '../data/site';

export function Stack() {
  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <div className="container">
        <div className="section-head">
          <span className="label section-head__index">05</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Стек и инструменты</span>
        </div>

        <div className="stack__grid">
          <div className="stack__head">
            <h2 id="stack-title" className="display stack__title" data-reveal>
              Стек,
              <br />
              которым
              <br />
              работаю<span className="accent-dot">.</span>
            </h2>
            <p className="stack__lead" data-reveal>
              Выбираю инструменты под задачу, но этот набор закрывает большинство проектов — от лендинга на GitHub
              Pages до AI-агента на Cloudflare Workers.
            </p>
          </div>

          <div className="stack__groups">
            {stackGroups.map((group, index) => (
              <div className="stack__group" key={group.group} data-reveal>
                <div className="stack__group-head">
                  <span className="label label--accent">0{index + 1}</span>
                  <h3 className="stack__group-title">{group.group}</h3>
                </div>
                <ul className="stack__chips" aria-label={group.group}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
