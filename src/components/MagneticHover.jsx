import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SELECTOR = 'a, button';
const MAX_PULL = 9;

export default function MagneticHover() {
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    if (prefersReduced) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return undefined;

    const cleanups = [];
    const elements = document.querySelectorAll(SELECTOR);

    elements.forEach((el) => {
      if (el.closest('.magnetic-wrap') || el.classList.contains('magnetic-wrap')) return;

      let raf = 0;
      let x = 0;
      let y = 0;
      const isButton = el.matches('a, button');

      const onMove = (event) => {
        const rect = el.getBoundingClientRect();
        x = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
        y = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
        x = Math.max(-MAX_PULL, Math.min(MAX_PULL, x));
        y = Math.max(-MAX_PULL, Math.min(MAX_PULL, y));

        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          el.style.transition = 'transform 0.12s ease-out, background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.3s ease';
          raf = 0;
        });
      };

      const onLeave = () => {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.3s ease';
        el.style.transform = '';
      };

      if (isButton) {
        el.setAttribute('data-cursor', 'link');
      }

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        if (raf) window.cancelAnimationFrame(raf);
        el.style.transform = '';
        el.style.transition = '';
        if (isButton && !el.hasAttribute('data-cursor-label')) el.removeAttribute('data-cursor');
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [prefersReduced, location.pathname]);

  return null;
}
