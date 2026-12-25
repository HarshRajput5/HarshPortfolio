import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Hero3DScene.css';

const CHIPS = [
  { name: 'Flutter', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'Dart', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
  { name: 'Firebase', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Figma', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
];

export default function Hero3DScene({ sectionRef }) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);
  const glowRef = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const smoothX = useSpring(rotX, { stiffness: 90, damping: 22, mass: 0.5 });
  const smoothY = useSpring(rotY, { stiffness: 90, damping: 22, mass: 0.5 });
  const [isCoarse, setIsCoarse] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const orientationSeen = useRef(false);
  const touchRef = useRef({ active: false, x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollRotX = useTransform(scrollYProgress, [0, 1], [0, -8]);
  const scrollRotY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const combinedX = useTransform([smoothX, scrollRotX], ([a, b]) => a + b);
  const combinedY = useTransform([smoothY, scrollRotY], ([a, b]) => a + b);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const coarse = window.matchMedia('(pointer: coarse)');
    const update = () => setIsCoarse(coarse.matches);
    update();
    coarse.addEventListener('change', update);
    return () => coarse.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const section = sectionRef?.current;
    const stage = stageRef?.current;

    if (!isCoarse) {
      const onMove = (event) => {
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        rotY.set(x * 26);
        rotX.set(-y * 20);
        if (glowRef.current) {
          glowRef.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
          glowRef.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
        }
      };
      const onLeave = () => {
        rotX.set(0);
        rotY.set(0);
      };
      section?.addEventListener('mousemove', onMove);
      section?.addEventListener('mouseleave', onLeave);
      return () => {
        section?.removeEventListener('mousemove', onMove);
        section?.removeEventListener('mouseleave', onLeave);
      };
    }

    // Mobile 1: drag across the portrait to rotate it in 3D (passive, never blocks scroll).
    const onTouchStart = (event) => {
      const touch = event.touches?.[0];
      if (!touch) return;
      touchRef.current = { active: true, x: touch.clientX, y: touch.clientY };
      setHasInteracted(true);
    };
    const onTouchMove = (event) => {
      if (!touchRef.current.active) return;
      const touch = event.touches?.[0];
      if (!touch) return;
      const dx = touch.clientX - touchRef.current.x;
      const dy = touch.clientY - touchRef.current.y;
      rotY.set(Math.max(-26, Math.min(26, dx * 0.22)));
      rotX.set(Math.max(-18, Math.min(18, -dy * 0.16)));
      if (glowRef.current) {
        glowRef.current.style.setProperty('--gx', `${Math.max(0, Math.min(100, 50 + dx * 0.4))}%`);
        glowRef.current.style.setProperty('--gy', `${Math.max(0, Math.min(100, 35 + dy * 0.4))}%`);
      }
    };
    const onTouchEnd = () => {
      touchRef.current.active = false;
      rotX.set(0);
      rotY.set(0);
    };
    stage?.addEventListener('touchstart', onTouchStart, { passive: true });
    stage?.addEventListener('touchmove', onTouchMove, { passive: true });
    stage?.addEventListener('touchend', onTouchEnd, { passive: true });
    stage?.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // Mobile 2: device tilt when available (touch drag takes priority).
    const onOrientation = (event) => {
      if (touchRef.current.active || event.gamma == null || event.beta == null) return;
      orientationSeen.current = true;
      rotY.set(Math.max(-20, Math.min(20, event.gamma * 0.65)));
      rotX.set(Math.max(-14, Math.min(14, (event.beta - 45) * 0.4)));
    };
    window.addEventListener('deviceorientation', onOrientation);

    return () => {
      stage?.removeEventListener('touchstart', onTouchStart);
      stage?.removeEventListener('touchmove', onTouchMove);
      stage?.removeEventListener('touchend', onTouchEnd);
      stage?.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [prefersReduced, isCoarse, rotX, rotY, sectionRef]);

  // Mobile 3: gentle continuous auto-sway when no tilt sensor or touch is active.
  useAnimationFrame((time) => {
    if (prefersReduced || !isCoarse || orientationSeen.current || touchRef.current.active) return;
    rotY.set(Math.sin(time / 1900) * 13);
    rotX.set(Math.cos(time / 2500) * 8);
  });

  return (
    <div className="hero3d-stage" ref={stageRef} aria-label="Interactive 3D portrait">
      <div className="hero3d-grid" aria-hidden="true" />
      <motion.div
        className="hero3d-world"
        style={prefersReduced ? undefined : { rotateX: combinedX, rotateY: combinedY, transformPerspective: 1100 }}
      >
        <div className="hero3d-orbit hero3d-orbit--a" aria-hidden="true" />
        <div className="hero3d-orbit hero3d-orbit--b" aria-hidden="true" />
        <div className="hero3d-orbit hero3d-orbit--c" aria-hidden="true" />

        <div className="hero3d-core" ref={glowRef}>
          <div className="hero3d-core__sheen" aria-hidden="true" />
          <div className="hero3d-core__rim" aria-hidden="true" />
          <img
            src="https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/AI_Character.png?alt=media&token=a3cb15ac-6dc3-45ba-9f70-13d78a5a7ef3"
            alt="Harsh Rajput"
            className="hero3d-portrait"
          />
        </div>

        {CHIPS.map((chip, index) => (
          <div
            className={`hero3d-chip hero3d-chip--${index}`}
            key={chip.name}
            aria-hidden="true"
            title={chip.name}
          >
            <img src={chip.img} alt="" />
          </div>
        ))}
      </motion.div>
      <div className="hero3d-floor-shadow" aria-hidden="true" />
      {isCoarse && !hasInteracted && !prefersReduced && (
        <span className="hero3d-hint" aria-hidden="true">Drag to rotate ⇄</span>
      )}
    </div>
  );
}
