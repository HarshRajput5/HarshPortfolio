import { useEffect, useRef, useState } from 'react';
import './IntroOverlay.css';

const INTRO_STORAGE_KEY = 'portfolio-intro-seen';
const INTRO_DURATION = 1250;

function shouldShowIntro() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'seen';
  } catch (error) {
    console.error('Unable to read the portfolio intro session state.', error);
    return false;
  }
}

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(shouldShowIntro);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return undefined;

    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'seen');
    } catch (error) {
      console.error('Unable to save the portfolio intro session state.', error);
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        window.clearTimeout(timeoutRef.current);
        setIsVisible(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, INTRO_DURATION);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timeoutRef.current);
    };
  }, [isVisible]);

  const skipIntro = () => {
    window.clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="intro-overlay"
      role="dialog"
      aria-label="Portfolio introduction"
      onClick={skipIntro}
    >
      <div className="intro-overlay__inner">
        <div className="intro-overlay__eyebrow">Portfolio</div>
        <p className="intro-overlay__name">Harsh Rajput<span>.</span></p>
        <div className="intro-overlay__role">Mobile · Web · Full Stack</div>
      </div>
      <button
        className="intro-overlay__skip"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          skipIntro();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
