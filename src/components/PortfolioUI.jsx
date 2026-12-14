import React from 'react';
import { ArrowUpRight, CodeXml } from 'lucide-react';
import SiteLink from './SiteLink';

export function Brand({ className = '' }) {
  return (
    <SiteLink to="/" className={`brand ${className}`}>
      <span className="brand-mark"><CodeXml size={19} strokeWidth={2.25} aria-hidden="true" /></span>
      Aditya Thakur
    </SiteLink>
  );
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

export function Availability() {
  return <span className="availability"><span aria-hidden="true" />Open to internships</span>;
}

export function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export function TechTags({ items }) {
  return <ul className="tech-tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectImage({ project, eager = false }) {
  return (
    <div className={`project-visual project-visual--${project.slug}`}>
      <div className="project-device">
        <img src={project.cardImage ?? project.coverImage} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, wide = false, eager = false }) {
  return (
    <article className={`project-card ${wide ? 'project-card--wide' : ''}`}>
      <SiteLink to={`/work/${project.slug}`} className="project-link" aria-labelledby={`title-${project.slug}`}>
        <ProjectImage project={project} eager={eager} />
        <div className="project-copy">
          <p className="project-meta"><span>{project.category}</span><span className="meta-divider" />{project.year}</p>
          <h3 id={`title-${project.slug}`}>{project.title}</h3>
          <p className="project-description">{project.description}</p>
        </div>
        <span className="project-arrow"><ArrowUpRight size={21} aria-hidden="true" /></span>
      </SiteLink>
    </article>
  );
}

export function PageIntro({ label, title, children }) {
  return (
    <header className="page-intro">
      <Eyebrow>{label}</Eyebrow>
      <h1 className="page-title">{title}<span className="accent">.</span></h1>
      {children && <p className="intro-copy">{children}</p>}
    </header>
  );
}
