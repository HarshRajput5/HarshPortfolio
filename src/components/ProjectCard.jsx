import { useEffect, useRef, useState } from 'react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const dialogRef = useRef(null);
  const pointerDownOnBackdrop = useRef(false);
  const screenshots = project.screenshots ?? [];

  useEffect(() => {
    if (galleryOpen && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
  }, [galleryOpen]);

  useEffect(() => {
    if (!galleryOpen || screenshots.length < 2) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % screenshots.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryOpen, screenshots.length]);

  const openGallery = () => {
    setActiveSlide(0);
    setGalleryOpen(true);
    if (dialogRef.current && !dialogRef.current.open) {
      pointerDownOnBackdrop.current = false;
      dialogRef.current.scrollTop = 0;
      dialogRef.current.showModal();
    }
  };
  const closeGallery = () => dialogRef.current?.close();
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % screenshots.length);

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
              <span className="project-gallery-count">
                {activeSlide + 1} / {screenshots.length} UI previews
              </span>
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
          <div className="project-slider">
            <div className="project-slider-stage">
              {screenshots.length > 1 && (
                <button
                  className="project-slider-nav project-slider-nav--prev"
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={prevSlide}
                >
                  ‹
                </button>
              )}
              <figure className="project-slider-frame">
                <img
                  src={screenshots[activeSlide]?.src}
                  alt={`${project.title} app UI preview ${activeSlide + 1}`}
                  decoding="async"
                />
              </figure>
              {screenshots.length > 1 && (
                <button
                  className="project-slider-nav project-slider-nav--next"
                  type="button"
                  aria-label="Next screenshot"
                  onClick={nextSlide}
                >
                  ›
                </button>
              )}
            </div>
            {screenshots.length > 1 && (
              <div className="project-slider-thumbs" role="tablist" aria-label="Screenshots">
                {screenshots.map(({ fileName, src }, index) => (
                  <button
                    key={fileName}
                    type="button"
                    role="tab"
                    aria-selected={index === activeSlide}
                    aria-label={`View screenshot ${index + 1}`}
                    className={`project-slider-thumb${index === activeSlide ? ' is-active' : ''}`}
                    onClick={() => setActiveSlide(index)}
                  >
                    <img src={src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
