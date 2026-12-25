import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CustomCursor.css';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, .latestprojects-card--interactive';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const arrowRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (prefersReduced) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    document.body.classList.add('has-custom-cursor');

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      const cursorLabel = target?.getAttribute('data-cursor-label') || '';
      const cursorType = target?.getAttribute('data-cursor') || (target ? 'link' : '');
      if (arrowRef.current) {
        arrowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-3px, -2px)`;
        arrowRef.current.style.opacity = cursorType === 'view' ? '0' : '1';
      }
      if (ringRef.current) ringRef.current.style.opacity = '1';

      setActive(Boolean(cursorType));
      setLabel(cursorLabel);
      if (ringRef.current) ringRef.current.dataset.type = cursorType || '';
      if (arrowRef.current) arrowRef.current.dataset.type = cursorType || '';
    };

    const onDown = () => {
      if (ringRef.current) ringRef.current.classList.add('is-down');
      if (arrowRef.current) arrowRef.current.classList.add('is-down');
    };
    const onUp = () => {
      if (ringRef.current) ringRef.current.classList.remove('is-down');
      if (arrowRef.current) arrowRef.current.classList.remove('is-down');
    };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (arrowRef.current) arrowRef.current.style.opacity = '0';
    };
    const onEnter = () => {
      if (ringRef.current) ringRef.current.style.opacity = '1';
      if (arrowRef.current) {
        arrowRef.current.style.opacity = arrowRef.current.dataset.type === 'view' ? '0' : '1';
      }
    };

    const tick = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className={`custom-cursor-ring${active ? ' is-active' : ''}`} aria-hidden="true">
        {label ? <span className="custom-cursor-label">{label}</span> : null}
      </div>
      <div ref={arrowRef} className={`custom-cursor-arrow${active ? ' is-active' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            d="M4 2.5 20 12.5 13.1 13.9 10 20.5 4 2.5Z"
            fill="currentColor"
            stroke="rgba(247, 248, 245, 0.95)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
