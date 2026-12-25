import '../../styles/components/home/LatestProjectsSection.css';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../ProjectCard';
import Reveal from '../Reveal';
import { featuredProjects } from '../../projects';

export default function LatestProjectsSection() {
  const navigate = useNavigate();

  return (
    <section className="latestprojects-section">
      <Reveal className="latestprojects-label">Selected work</Reveal>
      <div className="latestprojects-header-row">
        <Reveal>
          <h2 className="latestprojects-heading">Featured projects</h2>
        </Reveal>
        <button className="latestprojects-viewall" onClick={() => navigate('/projects')}>
          View All Projects <span className="latestprojects-arrow">→</span>
        </button>
      </div>
      <div className="latestprojects-row">
        {featuredProjects.map((project, index) => (
          <div
            className="latestprojects-card-slot"
            key={project.id}
            style={{ '--stack-index': index }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
