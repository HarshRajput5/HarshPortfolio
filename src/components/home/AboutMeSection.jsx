import '../../styles/components/home/AboutMeSection.css';
import Reveal from '../Reveal';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function Stat({ value, suffix, label, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReduced = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 70, damping: 20, mass: 0.6 });
  const rounded = useTransform(spring, (latest) => Math.round(latest));
  const numberRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) {
      if (numberRef.current) numberRef.current.textContent = String(value);
      return;
    }
    if (inView) {
      const timer = setTimeout(() => motionValue.set(value), delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, motionValue, value, delay, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const unsubscribe = rounded.on('change', (v) => {
      if (numberRef.current) numberRef.current.textContent = String(v);
    });
    return unsubscribe;
  }, [rounded, prefersReduced]);

  return (
    <div ref={ref}>
      <span className="stat-number">
        <span ref={numberRef}>{prefersReduced ? value : 0}</span>
        {suffix}
      </span>
      <br />
      {label}
    </div>
  );
}

export default function AboutMeSection() {
  return (
    <section className="aboutme-section" id="about">
      <div className="aboutme-bg-orb aboutme-bg-orb--a" aria-hidden="true" />
      <div className="aboutme-bg-orb aboutme-bg-orb--b" aria-hidden="true" />
      <Reveal className="aboutme-left" y={28}>
        <motion.div
          className="aboutme-image-circle"
          whileHover={{ y: -6 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/AI_Character.png?alt=media&token=a3cb15ac-6dc3-45ba-9f70-13d78a5a7ef3"
            alt="Harsh Rajput"
            className="aboutme-img"
          />
        </motion.div>
      </Reveal>
      <div className="aboutme-right">
        <Reveal delay={0.06}>
          <div className="aboutme-label">— About Me</div>
          <h2>
            Who is <span className="aboutme-highlight">Harsh Rajput?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="aboutme-desc">
            I work across mobile app, web, backend, full-stack development, and UI/UX—taking digital products from interface design through implementation.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="aboutme-stats">
            <Stat value={6} suffix="+" label="Projects completed" delay={0} />
            <Stat value={5} suffix="+" label="Industries covered" delay={0.1} />
            <Stat value={2} suffix="+" label="Years of Experience" delay={0.2} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
