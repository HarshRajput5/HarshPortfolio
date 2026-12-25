import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../styles/components/home/LatestProjectsSection.css';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../ProjectCard';
import Reveal from '../Reveal';
import { featuredProjects } from '../../projects';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function LatestProjectsSection() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const total = featuredProjects.length;

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const slots = rowRef.current?.querySelectorAll('.latestprojects-card-slot');
      if (!slots || slots.length < 2) return;

      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const step = isDesktop ? 560 : 460;
      const enterY = isDesktop ? 90 : 60;
      const exitY = isDesktop ? -70 : -45;

      gsap.set(slots, { autoAlpha: 0, y: enterY, scale: 0.94, zIndex: 0 });
      gsap.set(slots[0], { autoAlpha: 1, y: 0, scale: 1, zIndex: 3 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76px',
          end: `+=${slots.length * step}`,
          scrub: 0.75,
          pin: true,
          pinType: 'transform',
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const nextIndex = Math.min(
              slots.length - 1,
              Math.floor(self.progress * slots.length)
            );
            setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
          },
        },
      });

      for (let index = 1; index < slots.length; index += 1) {
        const at = (index - 1) * 1.2;
        tl.to(
          slots[index - 1],
          { autoAlpha: 0, y: exitY, scale: 0.92, zIndex: 1, duration: 0.45, ease: 'power2.in' },
          at
        ).fromTo(
          slots[index],
          { autoAlpha: 0, y: enterY, scale: 0.94 },
          { autoAlpha: 1, y: 0, scale: 1, zIndex: 3, duration: 0.65, ease: 'power3.out' },
          at + 0.45
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const paddedCurrent = String(activeIndex + 1).padStart(2, '0');

  return (
    <section className="latestprojects-section" ref={sectionRef}>
      <Reveal className="latestprojects-label">Selected work</Reveal>
      <div className="latestprojects-header-row">
        <Reveal>
          <h2 className="latestprojects-heading">Featured projects</h2>
        </Reveal>
        <button className="latestprojects-viewall" onClick={() => navigate('/projects')}>
          View All Projects <span className="latestprojects-arrow">→</span>
        </button>
      </div>
      <div className="latestprojects-row" ref={rowRef}>
        {featuredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08} y={20}>
            <div className="latestprojects-card-slot">
              <ProjectCard project={project} />
            </div>
          </Reveal>
        ))}
      </div>
      {total > 1 && (
        <div className="latestprojects-stack-hud" aria-hidden="true">
          <div className="latestprojects-stack-meta">
            <span className="latestprojects-stack-index">{paddedCurrent}</span>
            <span className="latestprojects-stack-title">
              {featuredProjects[activeIndex]?.title}
            </span>
          </div>
          <div className="latestprojects-stack-dots">
            {featuredProjects.map((project, index) => (
              <span
                key={project.id}
                className={`latestprojects-stack-dot${index === activeIndex ? ' is-active' : ''}`}
              />
            ))}
          </div>
          <div className="latestprojects-stack-track">
            <div className="latestprojects-stack-fill" ref={progressBarRef} />
          </div>
        </div>
      )}
    </section>
  );
}
