import './Service.css';
import { Title, Meta } from 'react-head';
import { FaGlobe, FaLayerGroup, FaMobileAlt, FaPaintBrush, FaServer } from 'react-icons/fa';
import Reveal from '../components/Reveal';

const services = [
  {
    title: 'Mobile App Development',
    icon: FaMobileAlt,
    desc: 'Mobile app development for Android and iOS.',
  },
  {
    title: 'Web Development',
    icon: FaGlobe,
    desc: 'Web development for responsive, browser-based experiences.',
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    desc: 'Backend development for application services and APIs.',
  },
  {
    title: 'Full Stack Development',
    icon: FaLayerGroup,
    desc: 'Full-stack development across frontend and backend.',
  },
  {
    title: 'UI/UX',
    icon: FaPaintBrush,
    desc: 'UI/UX design for clear, usable digital experiences.',
  },
];

export default function Service() {
  return (
    <>
      <Title>Skills | Harsh Rajput - Portfolio</Title>
      <Meta name="description" content="Explore Harsh Rajput's skills in mobile app development, web development, backend development, full-stack development, and UI/UX." />
      <Meta name="keywords" content="Harsh Rajput, Mobile App Development, Web Development, Backend Development, Full Stack, UI/UX" />
      <main className="service-main">
        <div className="service-header">
          <Reveal>
            <span className="service-section-label">— Skills</span>
            <h2 className="service-title">
              <span className="service-title-highlight">Skills</span> I <span className="service-title-bold">Have</span>
            </h2>
          </Reveal>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.06} y={22}>
                <article className="service-card">
                  <div className="service-icon"><Icon aria-hidden="true" /></div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </main>
    </>
  );
} 