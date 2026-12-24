import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-label">Mobile · Web · Full Stack</div>
          <h1>
            I'm <span className="highlight">Harsh Rajput.</span>
            <br />
            I build mobile and web experiences.
          </h1>
        </div>
        <p className="hero-desc">
          From clear interfaces to backend services, I work across the full product experience.
        </p>
        <div className="hero-buttons">
          <a className="btn-primary" href="#contact">
            Contact me <span className="play-icon" aria-hidden="true">↗</span>
          </a>
          <Link className="btn-outline" to="/projects">
            View projects
          </Link>
        </div>
        <div className="hero-image-block">
          <div className="hero-image-wrapper">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/AI_Character.png?alt=media&token=a3cb15ac-6dc3-45ba-9f70-13d78a5a7ef3"
              alt="Harsh Rajput"
              className="hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 