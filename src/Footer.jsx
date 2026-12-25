import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from './components/MagneticButton';
import { useReducedMotion } from './hooks/useReducedMotion';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const ctaRef = useRef(null);
  const headlineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !ctaRef.current || !headlineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { backgroundSize: '0% 100%' },
        {
          backgroundSize: '100% 100%',
          ease: 'none',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.6,
          },
        }
      );
    }, ctaRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <footer className="footer" id="contact">
      <div className="footer-cta" ref={ctaRef}>
        <div className="footer-cta-label">Have a project in mind?</div>
        <h2
          className={`footer-cta-headline${prefersReduced ? ' footer-cta-headline--static' : ''}`}
          ref={headlineRef}
        >
          Let&apos;s build something remarkable.
        </h2>
        <MagneticButton>
          <a className="footer-cta-btn" href="mailto:rajputharsh9825@gmail.com">
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </MagneticButton>
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <div>
            <div className="footer-name">Harsh Rajput.</div>
            <div className="footer-desc">Mobile, web, and full-stack development with a focus on clear, usable digital experiences.</div>
          </div>
        </div>
        <div className="footer-columns">
          <div className="footer-col">
            <div className="footer-col-title">Navigation</div>
            <ul>
              <li><Link to="/" replace>Home</Link></li>
              <li><Link to="/skills">Skills</Link></li>
              <li><Link to="/" state={{ scrollTo: 'about' }}>About</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/" state={{ scrollTo: 'contact' }}>Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-col-title">Contact</div>
            <ul>
              <li><a href="tel:+919824156034">+91 9824156034</a></li>
              <li><a href="mailto:rajputharsh9825@gmail.com">rajputharsh9825@gmail.com</a></li>
              <li>Vadodara, Gujarat, India</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>Copyright © {new Date().getFullYear()} <span className="footer-highlight">Harsh Rajput.</span> All Rights Reserved.</div>
      </div>
    </footer>
  );
}
