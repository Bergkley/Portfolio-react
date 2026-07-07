import { useEffect, useRef } from 'react';

function ModalLink({ href, icon, label }) {
  return (
    <a className="button button--secondary" href={href} target="_blank" rel="noopener noreferrer">
      <i className={`bx ${icon}`} aria-hidden="true" /> {label}
    </a>
  );
}

export function ProjectModal({ copy, onClose, project }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const lastFocusedElement = document.activeElement;

    window.requestAnimationFrame(() => dialog?.focus());

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      );

      if (!focusable.length) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.classList.add('modal-open');
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };
  }, [onClose]);

  if (!project) {
    return null;
  }

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose} />
      <article
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        tabIndex="-1"
        ref={dialogRef}
      >
        <button className="icon-button modal__close" type="button" onClick={onClose} aria-label={copy.aria.closeProject}>
          <i className="bx bx-x" aria-hidden="true" />
        </button>
        <img className="modal__image" src={project.image} alt={project.alt} width="720" height="420" loading="lazy" decoding="async" />
        <span className="project-card__category">{project.categoryLabel}</span>
        <h2 id="modalTitle">{project.title}</h2>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={copy.aria.modalTech}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="modal__actions">
          {project.demo && <ModalLink href={project.demo} icon="bx-link-external" label={copy.portfolio.accessProject} />}
          {project.source && <ModalLink href={project.source} icon="bxl-github" label={copy.portfolio.sourceCode} />}
        </div>
      </article>
    </div>
  );
}
