import { Title, Meta } from 'react-head';
import '../styles/components/home/LatestProjectsSection.css';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { projects } from '../projects';

export default function Project() {
  return (
    <>
      <Title>Projects | Harsh Rajput - Portfolio</Title>
      <Meta name="description" content="Portfolio of Harsh Rajput: Freelancer, Flutter, Android, iOS, React Developer. Explore my latest projects in mobile and web development." />
      <Meta name="keywords" content="Projects, Portfolio, Harsh Rajput, Freelancer, Flutter Developer, Android Developer, iOS Developer, React Developer, Website Developer, Mobile App Development, Web Development" />
      <section className="latestprojects-section">
        <Reveal>
          <div className="latestprojects-label">Selected work</div>
          <h1 className="latestprojects-heading">Projects</h1>
        </Reveal>
        <div className="latestprojects-row latestprojects-row--grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05} y={22}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
} 