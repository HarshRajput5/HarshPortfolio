import { useEffect, useRef, useState } from 'react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const dialogRef = useRef(null);
  const pointerDownOnBackdrop = useRef(false);
  const screenshots = project.screenshots ?? [];

  useEffect(() => {
    if (galleryOpen && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
  }, [galleryOpen]);

  const openGallery = () => {
    setGalleryOpen(true);
    if (dialogRef.current && !dialogRef.current.open) {
      pointerDownOnBackdrop.current = false;
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
  };
  const closeGallery = () => dialogRef.current?.close();

  return (
    <>
      <article
        className={`latestprojects-card${screenshots.length ? ' latestprojects-card--interactive' : ''}`}
        role={screenshots.length ? 'button' : undefined}
        tabIndex={screenshots.length ? 0 : undefined}
        aria-label={screenshots.length ? `${project.title}: Explore UI` : undefined}
        aria-haspopup={screenshots.length ? 'dialog' : undefined}
        data-cursor={screenshots.length ? 'view' : undefined}
        data-cursor-label={screenshots.length ? 'View ↗' : undefined}
        onClick={screenshots.length ? openGallery : undefined}
        onKeyDown={screenshots.length ? (event) => {
          if (event.key === 'Enter' || event.key === ' ' || event.code === 'Space') {
            event.preventDefault();
            openGallery();
          }
        } : undefined}
      >
        <div className={`latestprojects-media${screenshots.length ? ' latestprojects-media--screen' : ''}`}>
          <img
            src={project.coverImage ?? project.image}
            alt={`${project.title} application screen`}
            className={`latestprojects-img${screenshots.length ? ' latestprojects-img--screen' : ''}`}
            loading="lazy"
            decoding="async"
          />
          {screenshots.length > 0 && (
            <span className="latestprojects-media-count">{screenshots.length} UI views</span>
          )}
        </div>
        <div className="latestprojects-tags">
          {project.tags.map((tag) => (
            <span className="latestprojects-tag" key={tag}>{tag}</span>
          ))}
        </div>
        <h3 className="latestprojects-title">{project.title}</h3>
        {project.description && (
          <p className="latestprojects-description">{project.description}</p>
        )}
        {screenshots.length > 0 && (
          <span className="latestprojects-gallery-trigger">
            Explore UI <span aria-hidden="true">↗</span>
          </span>
        )}
      </article>

      {screenshots.length > 0 && (
        <dialog
          className="project-gallery-dialog"
          ref={dialogRef}
          aria-labelledby={`gallery-title-${project.id}`}
          onClose={() => setGalleryOpen(false)}
          onPointerDown={(event) => {
            pointerDownOnBackdrop.current = event.target === dialogRef.current;
          }}
          onClick={(event) => {
            if (event.target === dialogRef.current && pointerDownOnBackdrop.current) {
              closeGallery();
            }
            pointerDownOnBackdrop.current = false;
          }}
        >
          <header className="project-gallery-header">
            <div>
              <span className="project-gallery-count">{screenshots.length} UI previews</span>
              <h2 id={`gallery-title-${project.id}`}>{project.title}</h2>
              {project.description && <p>{project.description}</p>}
            </div>
            <button
              className="project-gallery-close"
              type="button"
              aria-label="Close UI preview"
              onClick={closeGallery}
            >
              ×
            </button>
          </header>
          <div className="project-gallery-grid">
            {screenshots.map(({ fileName, src }, index) => (
              <figure className="project-gallery-image" key={fileName}>
                <img
                  src={src}
                  alt={`${project.title} app UI preview ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </dialog>
      )}
    </>
  );
}
