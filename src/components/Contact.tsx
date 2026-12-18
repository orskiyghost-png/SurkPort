import { contacts } from '../data/site';
import { ArrowUpRight, StarIcon } from './Icons';
import { Magnetic } from './Magnetic';

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head">
          <span className="label section-head__index">06</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Контакт</span>
        </div>

        <div className="contact__panel" data-reveal>
          <div className="contact__glow contact__glow--a" aria-hidden="true" />
          <div className="contact__glow contact__glow--b" aria-hidden="true" />
          <div className="contact__grid" aria-hidden="true" />

          <div className="contact__top">
            <p className="label contact__eyebrow">Есть задача или идея?</p>
            <StarIcon className="contact__star" aria-hidden="true" />
          </div>

          <h2 id="contact-title" className="contact__title">
            <span className="contact__line">Давайте сделаем</span>
            <span className="contact__line">
              что-то заметное<span className="contact__dot">.</span>
            </span>
          </h2>

          <div className="contact__bottom">
            <p className="contact__text">
              Открыт к проектам, коллаборациям и интересным экспериментам. Напишите пару слов о задаче — отвечу в
              Telegram или VK в течение дня.
            </p>

            <div className="contact__actions">
              <Magnetic>
                <a
                  className="btn btn--filled"
                  href={contacts.telegram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Telegram · {contacts.telegram.handle}
                  <ArrowUpRight className="icon-diagonal" />
                </a>
              </Magnetic>
              <Magnetic strength={0.14}>
                <a
                  className="btn btn--on-panel"
                  href={contacts.vk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VK · {contacts.vk.handle}
                  <ArrowUpRight className="icon-diagonal" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
