import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HEADINGS = [
  '.latestprojects-heading',
  '.services-title',
  '.aboutme-right h2',
  '.favtools-heading',
  '.service-main .service-title',
  '.footer-cta-headline',
];

export default function ScrollStorytelling() {
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    if (prefersReduced) return undefined;
    if (typeof window === 'undefined') return undefined;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('main > section, .footer');

      sections.forEach((section) => {
        if (section.classList.contains('hero-section')) return;
        section.classList.add('story-section');

        // A thin accent line sweeps across the top edge as the section enters.
        gsap.fromTo(
          section,
          { '--story-line': 0 },
          {
            '--story-line': 1,
            ease: 'power2.out',
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              end: 'top 42%',
              scrub: 0.5,
            },
          }
        );
      });

      HEADINGS.forEach((selector) => {
        gsap.utils.toArray(selector).forEach((heading) => {
          gsap.fromTo(
            heading,
            { '--heading-reveal': 0, y: 12 },
            {
              '--heading-reveal': 1,
              y: 0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: heading,
                start: 'top 92%',
                end: 'top 55%',
                scrub: 0.45,
              },
            }
          );
        });
      });

      // Ambient orbs drift with scroll for depth.
      gsap.utils.toArray('.aboutme-bg-orb').forEach((orb, index) => {
        gsap.fromTo(
          orb,
          { yPercent: -25, xPercent: index % 2 === 0 ? -10 : 10 },
          {
            yPercent: 25,
            xPercent: index % 2 === 0 ? 10 : -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '.aboutme-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const raf = window.requestAnimationFrame(refresh);

    return () => {
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [prefersReduced, location.pathname]);

  return null;
}
