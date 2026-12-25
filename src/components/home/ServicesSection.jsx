import '../../styles/components/home/ServicesSection.css';
import { Link } from 'react-router-dom';
import { FaGlobe, FaLayerGroup, FaMobileAlt, FaPaintBrush, FaServer } from 'react-icons/fa';
import Reveal from '../Reveal';

const services = [
  {
    icon: FaMobileAlt,
    title: 'Mobile App Development',
    desc: 'Mobile app development for Android and iOS.',
  },
  {
    icon: FaGlobe,
    title: 'Web Development',
    desc: 'Web development for responsive, browser-based experiences.',
  },
  {
    icon: FaServer,
    title: 'Backend Development',
    desc: 'Backend development for application services and APIs.',
  },
  {
    icon: FaLayerGroup,
    title: 'Full Stack Development',
    desc: 'Full-stack development across frontend and backend.',
  },
  {
    icon: FaPaintBrush,
    title: 'UI/UX',
    desc: 'UI/UX design for clear, usable digital experiences.',
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section">
      <div className="services-header-row">
        <Reveal>
          <h2 className="services-title">
            <span className="highlight">What I</span> <span className="normal">do</span>
          </h2>
        </Reveal>
        <Link className="services-viewall" to="/skills">
          <span>View All Skills</span>
          <span className="arrow">→</span>
        </Link>
      </div>
      <div className="services-cards">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.title} delay={index * 0.06} y={20}>
              <article className="service-card">
                <div className="service-icon"><Icon aria-hidden="true" /></div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
