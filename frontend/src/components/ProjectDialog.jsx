import { useEffect, useRef } from "react";

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project) {
      // Remember what opened the dialog so focus can go back there on close
      triggerRef.current = document.activeElement;
      if (!dialog.open) dialog.showModal();
    } else {
      // Also runs after a native Escape close, where the dialog is already shut
      if (dialog.open) dialog.close();
      if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus();
    }
  }, [project]);

  const backdropClose = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) onClose();
  };

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={backdropClose}
      aria-labelledby="dialog-title"
    >
      <button
        className="dialog-close"
        type="button"
        aria-label="Цонх хаах"
        onClick={onClose}
      >
        ×
      </button>
      {project && (
        <>
          <p className="section-index dialog-kicker">PROJECT NOTES</p>
          <h2 id="dialog-title">{project.title}</h2>
          <p>{project.detail}</p>
          <div className="dialog-grid">
            <div>
              <span>FOCUS</span>
              <strong>{project.focus}</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>{project.status}</strong>
            </div>
          </div>
          <div className="case-study-grid">
            <article>
              <span>01 / CHALLENGE</span>
              <p>{project.challenge}</p>
            </article>
            <article>
              <span>02 / LESSON</span>
              <p>{project.lesson}</p>
            </article>
            <article>
              <span>03 / NEXT</span>
              <p>{project.next}</p>
            </article>
          </div>
          <div className="dialog-note">
            {project.link ? (
              <>
                <p>
                  Дэлгэрэнгүй код болон ажиллалтын тэмдэглэл эх сурвалж дээр
                  байна: <strong className="dialog-repo">{project.repo}</strong>
                </p>
                <a
                  className="button button-secondary"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open on GitHub <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (шинэ цонхонд нээгдэнэ)</span>
                </a>
              </>
            ) : (
              <p>
                GitHub холбоос болон дэлгэрэнгүй кейс судалгааг дараагийн
                хувилбарт нэмэхэд бэлэн бүтэцтэй.
              </p>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
