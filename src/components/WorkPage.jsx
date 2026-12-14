import React, { useState } from 'react';
import { ARCHIVE_PROJECTS } from '../data/portfolioData';
import { PageIntro, ProjectCard } from './PortfolioUI';

const categories = ['All projects', ...new Set(ARCHIVE_PROJECTS.map(({ category }) => category))];

export default function WorkPage() {
  const [category, setCategory] = useState(categories[0]);
  const projects = category === categories[0] ? ARCHIVE_PROJECTS : ARCHIVE_PROJECTS.filter((project) => project.category === category);

  return (
    <section className="shell page-section">
      <PageIntro label="Portfolio" title="Project archive">
        Projects in infrastructure review, systems education, health tech, and civic technology, with screenshots and source code.
      </PageIntro>
      <div className="filter-bar">
        <div className="filter-list" role="group" aria-label="Filter projects">
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <p className="result-count" role="status">{projects.length} {projects.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => <ProjectCard key={project.slug} project={project} eager={index < 2} />)}
      </div>
    </section>
  );
}
