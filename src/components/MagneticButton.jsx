import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function MagneticButton({ children, className = '', strength = 0.28, ...rest }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (event) => {
    if (prefersReduced) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;

    const maxPull = 10;
    setOffset({
      x: Math.max(-maxPull, Math.min(maxPull, x)),
      y: Math.max(-maxPull, Math.min(maxPull, y)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'inline-block',
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.12s ease-out',
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
