import { useEffect, useRef } from 'react';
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
  const indexRef = useRef(null);
  const titleRef = useRef(null);
  const dotsRef = useRef(null);
  const lastIndexRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const total = featuredProjects.length;

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const slots = rowRef.current?.querySelectorAll('.latestprojects-card-slot');
      if (!slots || slots.length < 2) return;

      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const step = isDesktop ? 520 : 420;
      const enterY = isDesktop ? 80 : 50;
      const exitY = isDesktop ? -60 : -40;

      gsap.set(slots, { autoAlpha: 0, y: enterY, scale: 0.95, zIndex: 0, force3D: true });
      gsap.set(slots[0], { autoAlpha: 1, y: 0, scale: 1, zIndex: 3, force3D: true });

      const syncHud = (progress) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress})`;
        }
        const nextIndex = Math.min(
          slots.length - 1,
          Math.floor(progress * slots.length)
        );
        if (nextIndex === lastIndexRef.current) return;
        lastIndexRef.current = nextIndex;

        if (indexRef.current) {
          indexRef.current.textContent = String(nextIndex + 1).padStart(2, '0');
        }
        if (titleRef.current) {
          titleRef.current.textContent = featuredProjects[nextIndex]?.title ?? '';
        }
        const dots = dotsRef.current?.children;
        if (dots) {
          for (let i = 0; i < dots.length; i += 1) {
            dots[i].classList.toggle('is-active', i === nextIndex);
          }
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76px',
          end: `+=${slots.length * step}`,
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => syncHud(self.progress),
        },
      });

      for (let index = 1; index < slots.length; index += 1) {
        const at = (index - 1) * 1.2;
        tl.to(
          slots[index - 1],
          { autoAlpha: 0, y: exitY, scale: 0.92, zIndex: 1, duration: 0.45, ease: 'power2.in', force3D: true },
          at
        ).fromTo(
          slots[index],
          { autoAlpha: 0, y: enterY, scale: 0.95, force3D: true },
          { autoAlpha: 1, y: 0, scale: 1, zIndex: 3, duration: 0.65, ease: 'power3.out', force3D: true },
          at + 0.45
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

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
            <span className="latestprojects-stack-index" ref={indexRef}>01</span>
            <span className="latestprojects-stack-title" ref={titleRef}>
              {featuredProjects[0]?.title}
            </span>
          </div>
          <div className="latestprojects-stack-dots" ref={dotsRef}>
            {featuredProjects.map((project, index) => (
              <span
                key={project.id}
                className={`latestprojects-stack-dot${index === 0 ? ' is-active' : ''}`}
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
