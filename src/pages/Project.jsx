import { Title, Meta } from 'react-head';
import '../styles/components/home/LatestProjectsSection.css';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../projects';

export default function Project() {
  return (
    <>
      <Title>Projects | Harsh Rajput - Portfolio</Title>
      <Meta name="description" content="Portfolio of Harsh Rajput: Freelancer, Flutter, Android, iOS, React Developer. Explore my latest projects in mobile and web development." />
      <Meta name="keywords" content="Projects, Portfolio, Harsh Rajput, Freelancer, Flutter Developer, Android Developer, iOS Developer, React Developer, Website Developer, Mobile App Development, Web Development" />
      <section className="latestprojects-section">
        <div className="latestprojects-label">Selected work</div>
        <h1 className="latestprojects-heading">Projects</h1>
        <div className="latestprojects-row">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </section>
    </>
  );
} 