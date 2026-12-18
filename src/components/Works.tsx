import { useEffect, useMemo, useRef, useState } from 'react';
import { filters, projects, type Category, type Project } from '../data/projects';
import { gsap, prefersReducedMotion } from '../lib/scroll';
import { ArrowUpRight } from './Icons';
import { PulseCover } from './PulseCover';

const BASE = import.meta.env.BASE_URL;

export function coverSrc(src: string): string {
  return `${BASE}${src}`;
}

export function linkHref(href: string): string {
  return href.startsWith('archive/') ? `${BASE}${href}` : href;
}

export function ProjectCover({ project }: { project: Project }) {
  if (project.cover.type === 'pulse') return <PulseCover />;
  return (
    <img
      src={coverSrc(project.cover.src)}
      alt={project.cover.alt}
      width={1440}
      height={900}
      loading="lazy"
      decoding="async"
    />
  );
}

interface WorkCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

function WorkCard({ project, onOpen }: WorkCardProps) {
  const cut = Number(project.index) % 2 === 0 ? 'br' : 'tl';
  return (
    <article
      className={`work-card work-card--${project.layout} work-card--cut-${cut}`}
      data-category={project.category}
    >
      <div className="work-card__cover">
        <ProjectCover project={project} />
        <span className="work-card__shade" aria-hidden="true" />
        <span className="work-card__index label">{project.index}</span>
        <span className="work-card__badge">{project.categoryLabel}</span>
        <span className="work-card__open" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>

      <div className="work-card__body">
        <div className="work-card__heading">
          <div>
            <h3 className="work-card__title">{project.title}</h3>
            <p className="work-card__subtitle">{project.subtitle}</p>
          </div>
          <span className="label work-card__year">{project.year}</span>
        </div>
        <p className="work-card__short">{project.short}</p>
        <ul className="tags" aria-label="Стек проекта">
          {project.stack.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="work-card__hit"
        onClick={() => onOpen(project)}
        aria-label={`Открыть кейс: ${project.title} — ${project.subtitle}`}
      />
    </article>
  );
}

export function Works({ onOpen }: { onOpen: (project: Project) => void }) {
  const [filter, setFilter] = useState<Category>('all');
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const cards = grid.querySelectorAll<HTMLElement>('.work-card');
    gsap.killTweensOf(cards);
    gsap.fromTo(
      cards,
      { y: 26, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out', stagger: 0.06, overwrite: true },
    );
  }, [filter]);

  return (
    <section id="works" className="section works" aria-labelledby="works-title">
      <div className="container">
        <div className="section-head">
          <span className="label section-head__index">02</span>
          <span className="section-head__rule" aria-hidden="true" />
          <span className="label">Избранные работы</span>
          <span className="label works__count" aria-live="polite">
            {String(visible.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div className="works__intro">
          <h2 id="works-title" className="display works__title" data-reveal>
            Работы<span className="works__dot">.</span>
          </h2>
          <div className="works__intro-side" data-reveal>
            <p className="works__lead">
              Шесть проектов из моего GitHub: продукты, AI-инструменты, сайты и эксперименты. Каждая карточка
              открывает кейс с задачей, решением и ссылками на живые демо или исходники.
            </p>
            <div className="works__filters" role="group" aria-label="Фильтр проектов по типу">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="works__grid" ref={gridRef} data-works-grid>
          {visible.map((project) => (
            <WorkCard key={project.id} project={project} onOpen={onOpen} />
          ))}
        </div>

        <p className="works__note label">
          Все проекты — личные, учебные или открытые. Ограничения и статус честно указаны внутри каждого кейса.
        </p>
      </div>
    </section>
  );
}
