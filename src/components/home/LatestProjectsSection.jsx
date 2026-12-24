import '../../styles/components/home/LatestProjectsSection.css';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../ProjectCard';
import { featuredProjects } from '../../projects';

export default function LatestProjectsSection() {
  const navigate = useNavigate();
  return (
    <section className="latestprojects-section">
      <div className="latestprojects-label">Selected work</div>
      <div className="latestprojects-header-row">
        <h2 className="latestprojects-heading">
          Featured projects
        </h2>
        <button className="latestprojects-viewall" onClick={() => navigate('/projects')}>
          
            View All Projects <span className="latestprojects-arrow">→</span>
        </button>
      </div>
      <div className="latestprojects-row">
        {featuredProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </section>
  );
} 