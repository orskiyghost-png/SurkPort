import { useEffect, useRef } from 'react';
import type { Project } from '../data/projects';
import { lockScroll } from '../lib/scroll';
import { linkHref, ProjectCover } from './Works';
import { ArrowUpRight, CheckIcon, CloseIcon } from './Icons';

interface CaseDialogProps {
  project: Project | null;
  onClose: () => void;
}

/** Native modal dialog: handles focus trapping, ESC and backdrop clicks. */
export function CaseDialog({ project, onClose }: CaseDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!project) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    lockScroll(true);
    const scroller = dialog.querySelector<HTMLElement>('.case__scroll');
    if (scroller) scroller.scrollTop = 0;

    return () => {
      if (dialog.open) dialog.close();
      lockScroll(false);
    };
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="case"
      aria-labelledby={project ? 'case-title' : undefined}
      onClose={() => onCloseRef.current()}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {project && (
        <div className="case__shell">
          <header className="case__bar">
            <span className="label">
              Кейс {project.index} <span className="case__sep">/</span> {project.categoryLabel}{' '}
              <span className="case__sep">/</span> {project.year}
            </span>
            <button
              type="button"
              className="icon-btn case__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Закрыть кейс"
              autoFocus
            >
              <CloseIcon />
            </button>
          </header>

          <div className="case__scroll">
            <div className="case__cover">
              <ProjectCover project={project} />
            </div>

            <div className="case__grid">
              <div className="case__main">
                <p className="label label--accent">{project.subtitle}</p>
                <h2 id="case-title" className="case__title">
                  {project.title}
                </h2>
                <p className="case__lead">{project.short}</p>

                <div className="case__block">
                  <h3>Задача</h3>
                  <p>{project.challenge}</p>
                </div>
                <div className="case__block">
                  <h3>Решение</h3>
                  <p>{project.solution}</p>
                </div>
                <div className="case__block">
                  <h3>Что внутри</h3>
                  <ul className="case__list">
                    {project.highlights.map((item) => (
                      <li key={item}>
                        <CheckIcon aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="case__side">
                <dl className="case__facts">
                  <div>
                    <dt className="label">Роль</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt className="label">Тип</dt>
                    <dd>{project.categoryLabel}</dd>
                  </div>
                  <div>
                    <dt className="label">Год</dt>
                    <dd>{project.year}</dd>
                  </div>
                </dl>

                <div className="case__stack">
                  <h3 className="label">Стек</h3>
                  <ul className="tags">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="case__links">
                  {project.links.map((link, index) => (
                    <a
                      key={link.href}
                      className={`btn ${index === 0 ? 'btn--filled' : 'btn--outlined'} case__link`}
                      href={linkHref(link.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ArrowUpRight className="icon-diagonal" />
                    </a>
                  ))}
                </div>

                {project.note && <p className="case__note">{project.note}</p>}
              </aside>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
