import '../../styles/components/home/AboutMeSection.css';

export default function AboutMeSection() {
  return (
    <section className="aboutme-section" id="about">
      <div className="aboutme-left">
        <div className="aboutme-image-circle">
          <img src="https://firebasestorage.googleapis.com/v0/b/interior-designer-7d03e.appspot.com/o/AI_Character.png?alt=media&token=a3cb15ac-6dc3-45ba-9f70-13d78a5a7ef3" alt="Harsh Rajput" className="aboutme-img" />
        </div>
      </div>
      <div className="aboutme-right">
        <div className="aboutme-label">— About Me</div>
        <h2>
          Who is <span className="aboutme-highlight">Harsh Rajput?</span>
        </h2>
        <p className="aboutme-desc">
          I work across mobile app, web, backend, full-stack development, and UI/UX—taking digital products from interface design through implementation.
        </p>
        <div className="aboutme-stats">
          <div><span className="stat-number">6+</span><br />Projects completed</div>
          <div><span className="stat-number">5+</span><br />Industries covered</div>
          <div><span className="stat-number">2+</span><br />Years of Experience</div>
        </div>
      </div>
    </section>
  );
} 