import { Rocket } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import Reveal from './Reveal';
import Section from './Section';

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="project-card">
    {project.image && (
      <img className="project-image" src={project.image.src} alt={project.image.alt} loading="lazy" />
    )}
    <div className="project-body">
      <div>
        <p className="project-sector">{project.sector}</p>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-highlight">
          <strong>{project.highlight.value}</strong> {project.highlight.label}
        </p>
      </div>
      <div className="project-facts">
        <dl className="project-facts">
          <div><dt>Problema</dt><dd>{project.problem}</dd></div>
          <div><dt>Mi rol</dt><dd>{project.role}</dd></div>
          <div><dt>Resultado</dt><dd>{project.result}</dd></div>
        </dl>
        {project.technologies && (
          <ul className="project-tech" aria-label="Tecnologías">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {project.link && <a className="project-link" href={project.link.href}>{project.link.label}</a>}
      </div>
    </div>
  </article>
);

export default function ProjectsSection() {
  return (
    <Section id="proyectos" title="Proyectos destacados" icon={Rocket} accent="green">
      <div className="project-grid">
        {projects.map(project => (
          <Reveal key={project.id} className="project-item">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
