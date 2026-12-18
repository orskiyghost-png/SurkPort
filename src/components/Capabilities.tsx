import { capabilities } from '../data/site';

export function Capabilities() {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <div className="section-head">
          <span className="label label--index">02</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Чем занимаюсь</span>
        </div>

        <h2 id="capabilities-title" className="display capabilities__title" data-reveal>
          Чем занимаюсь
        </h2>

        <ol className="cap-list">
          {capabilities.map((cap) => (
            <li className="cap-row" key={cap.index} data-cap-row>
              <span className="label label--index cap-row__num">{cap.index}</span>
              <h3 className="cap-row__title">{cap.title}</h3>
              <p className="cap-row__text">{cap.text}</p>
              <p className="label cap-row__tools">{cap.tools.join(', ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
