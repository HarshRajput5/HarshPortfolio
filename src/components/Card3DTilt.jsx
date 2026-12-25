import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SELECTOR = '.service-card, .favtools-card, .latestprojects-card';

export default function Card3DTilt() {
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    if (prefersReduced) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const coarse = window.matchMedia('(pointer: coarse)');
    const cleanups = [];
    const cards = document.querySelectorAll(SELECTOR);

    const applyTilt = (card, clientX, clientY, lift) => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 11;
      const rotateX = ((y / rect.height) - 0.5) * -11;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${lift})`;
    };

    cards.forEach((card) => {
      let raf = 0;

      if (coarse.matches) {
        let touching = false;
        const onTouchStart = (event) => {
          const touch = event.touches?.[0];
          if (!touch) return;
          touching = true;
          applyTilt(card, touch.clientX, touch.clientY, '-3px');
        };
        const onTouchMove = (event) => {
          if (!touching) return;
          const touch = event.touches?.[0];
          if (!touch) return;
          if (raf) return;
          raf = window.requestAnimationFrame(() => {
            applyTilt(card, touch.clientX, touch.clientY, '-3px');
            raf = 0;
          });
        };
        const onTouchEnd = () => {
          touching = false;
          if (raf) {
            window.cancelAnimationFrame(raf);
            raf = 0;
          }
          card.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
          card.style.transform = '';
        };

        card.addEventListener('touchstart', onTouchStart, { passive: true });
        card.addEventListener('touchmove', onTouchMove, { passive: true });
        card.addEventListener('touchend', onTouchEnd, { passive: true });
        card.addEventListener('touchcancel', onTouchEnd, { passive: true });
        cleanups.push(() => {
          card.removeEventListener('touchstart', onTouchStart);
          card.removeEventListener('touchmove', onTouchMove);
          card.removeEventListener('touchend', onTouchEnd);
          card.removeEventListener('touchcancel', onTouchEnd);
          if (raf) window.cancelAnimationFrame(raf);
          card.style.transform = '';
        });
        return;
      }

      const onMove = (event) => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          applyTilt(card, event.clientX, event.clientY, '-6px');
          raf = 0;
        });
      };

      const onLeave = () => {
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        card.style.transform = '';
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        if (raf) window.cancelAnimationFrame(raf);
        card.style.transform = '';
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [prefersReduced, location.pathname]);

  return null;
}
