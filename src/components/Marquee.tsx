import { StarIcon } from './Icons';

const items = [
  'AI Engineering',
  'Motion Design',
  'UI/UX Design',
  'Художник',
  'WebGL',
  'Scroll-анимации',
  'Дизайн-системы',
  'Прототипы',
];

export function Marquee() {
  return (
    <section className="marquee" aria-label="Направления работы">
      <p className="sr-only">{items.join(', ')}</p>
      <div className="marquee__track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {items.map((item) => (
              <span className="marquee__item" key={item}>
                {item}
                <StarIcon className="marquee__star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
