import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import MagneticButton from '../MagneticButton';
import Hero3DScene from './Hero3DScene';
import './HeroSection.css';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const lineVariants = {
  hidden: { y: '110%', opacity: 0, rotate: 1.5 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.9, delay, ease: EASE_OUT_EXPO },
  }),
};

const fadeVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: (delay = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay, ease: EASE_OUT_EXPO },
  }),
};

const HeroSection = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const animateProps = (variants, delay) =>
    prefersReduced
      ? {}
      : {
          variants,
          initial: 'hidden',
          animate: 'visible',
          custom: delay,
        };

  return (
    <section className="hero-section" ref={sectionRef}>
      <motion.div
        className="hero-ambient-glow"
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: glowY }}
      />
      <div className="hero-content">
        <motion.div className="hero-copy" style={prefersReduced ? undefined : { y: copyY }}>
          <motion.div className="hero-label" {...animateProps(fadeVariants, 0.05)}>
            <span className="hero-label-dot" aria-hidden="true" />
            Mobile · Web · Full Stack
          </motion.div>
          <h1>
            <span className="hero-line-mask">
              <motion.span className="hero-line-inner" {...animateProps(lineVariants, 0.14)}>
                I&apos;m <span className="highlight">Harsh Rajput.</span>
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span className="hero-line-inner" {...animateProps(lineVariants, 0.3)}>
                I build mobile and web experiences.
              </motion.span>
            </span>
          </h1>
        </motion.div>
        <motion.p className="hero-desc" {...animateProps(fadeVariants, 0.48)}>
          From clear interfaces to backend services, I work across the full product experience.
        </motion.p>
        <motion.div className="hero-buttons" {...animateProps(fadeVariants, 0.6)}>
          <MagneticButton>
            <a className="btn-primary" href="#contact">
              Contact me <span className="play-icon" aria-hidden="true">↗</span>
            </a>
          </MagneticButton>
          <MagneticButton>
            <Link className="btn-outline" to="/projects">
              View projects
            </Link>
          </MagneticButton>
        </motion.div>
        <motion.div
          className="hero-image-block"
          {...animateProps(fadeVariants, 0.32)}
          style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
        >
          <Hero3DScene sectionRef={sectionRef} />
        </motion.div>
      </div>
      <motion.a
        className="hero-scroll-cue"
        href="#about"
        aria-label="Scroll down"
        {...animateProps(fadeVariants, 0.9)}
      >
        <span className="hero-scroll-cue__line" aria-hidden="true" />
        <span className="hero-scroll-cue__text">Scroll</span>
      </motion.a>
    </section>
  );
};

export default HeroSection;
