import { useState } from 'react';
import Section, { CardTitle, Tags } from './common/SectionHeader';
import { additionalWork, projectFilters, projects } from '../data/portfolio';

function ProjectCard({project, highlight}) {
  return <article className={highlight ? "card project spotlight" : "card project"}>
    <div className="meta"><span>{project.category}</span><span className="badge">{project.status}</span></div>
    <CardTitle {...project} />
    <p>{project.description}</p>
    <Tags items={project.technologies} />
    <details>
      <summary>View Project Details<span className="sr-only"> for {project.title}</span></summary>
      <h4>Business problem</h4><p>{project.problem}</p>
      <h4>Key features</h4>
      <ul className="bullets">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <h4>Business value</h4><p>{project.value}</p>
      <p className="privacy">Internal enterprise project. Source code and confidential organizational data are not publicly available.</p>
    </details>
  </article>;
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter(p => filter === 'All' || p.filters.includes(filter));
  return <Section id="projects" title="Featured Projects">
    <div className="filters" role="group" aria-label="Filter projects">
      {projectFilters.map(label => <button key={label} aria-pressed={filter === label}
        onClick={() => setFilter(label)}>{label}</button>)}
      <span role="status">{visible.length} of {projects.length} projects</span>
    </div>
    <div className="cards projects" key={filter}>
      {visible.map((project,index) => <ProjectCard key={project.title} project={project}
        highlight={filter === 'All' && index < 3} />)}
    </div>
    <details className="card extra">
      <summary>Additional Technical Work</summary>
      <div className="cards">{additionalWork.map(([title,...items]) =>
        <div key={title}><h3>{title}</h3><ul className="bullets">{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
    </details>
  </Section>;
}
