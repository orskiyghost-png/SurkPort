import { contactList } from '../data/site';
import { ArrowUpRight } from './Icons';

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head section-head--on-ink">
          <span className="label label--index">03</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Контакт</span>
        </div>

        <div className="contact__grid">
          <h2 id="contact-title" className="contact__title">
            Напишите
          </h2>

          <div className="contact__side">
            <p className="contact__text">Открыт к проектам и коллаборациям. Отвечаю в Telegram или VK.</p>
            <ul className="contact__links">
              {contactList.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className="label contact__link-label">{item.label}</span>
                    <span className="contact__link-value">{item.handle}</span>
                    <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
