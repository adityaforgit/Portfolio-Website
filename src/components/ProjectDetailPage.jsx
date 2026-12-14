import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { ARCHIVE_PROJECTS } from '../data/portfolioData';
import { Eyebrow, ExternalLink, ProjectImage, TechTags } from './PortfolioUI';
import SiteLink from './SiteLink';

export default function ProjectDetailPage({ project }) {
  const dialogRef = useRef(null);
  const [image, setImage] = useState(null);
  const index = ARCHIVE_PROJECTS.indexOf(project);
  const next = ARCHIVE_PROJECTS[(index + 1) % ARCHIVE_PROJECTS.length];

  return (
    <article className="shell page-section case-study">
      <SiteLink to="/work" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</SiteLink>
      <header className="case-header">
        <Eyebrow>{project.category} · {project.year}</Eyebrow>
        <h1 className="page-title">{project.title}<span className="accent">.</span></h1>
        <div className="case-overview">
          <div>
            <p className="intro-copy">{project.summary}</p>
            <div className="button-row">
              {project.links.map((link) => (
                <ExternalLink key={link.label} href={link.url} className={`button ${link.primary ? 'button-primary' : 'button-outline'}`}>
                  {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </ExternalLink>
              ))}
            </div>
          </div>
          <dl className="case-details">
            <div><dt>Context</dt><dd>{project.client}</dd></div>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Project status</dt><dd>{project.duration}</dd></div>
          </dl>
        </div>
      </header>

      <ProjectImage project={project} eager />

      <section className="case-story" aria-label="Project approach">
        {[
          ['The challenge', project.brief],
          ['The approach', project.idea],
          ['The outcome', project.debrief],
        ].map(([title, copy]) => <div key={title}><h2>{title}</h2><p>{copy}</p></div>)}
        <div className="case-stack"><h2>Tech stack</h2><TechTags items={project.stack} /></div>
      </section>

      <section className="case-gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="section-title">Project gallery<span className="accent">.</span></h2>
        <div className="gallery-grid">
          {project.evidence.map((item) => (
            <figure key={item.image}>
              <button type="button" className="gallery-button" aria-label={`Enlarge ${item.caption}`} onClick={() => {
                setImage(item);
                dialogRef.current.showModal();
              }}>
                <img src={item.image} alt="" loading="lazy" />
                <span><Maximize2 size={17} aria-hidden="true" /></span>
              </button>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        <dialog ref={dialogRef} className="image-dialog" aria-label={image?.caption ?? 'Project image'}>
          <div className="dialog-bar">
            <p>{image?.caption}</p>
            <button type="button" aria-label="Close image" onClick={() => dialogRef.current.close()}><X size={22} aria-hidden="true" /></button>
          </div>
          {image && <img src={image.image} alt={image.caption} />}
        </dialog>
      </section>

      <SiteLink to={`/work/${next.slug}`} className="next-project">
        <div><Eyebrow>Next project</Eyebrow><span>{next.title}</span></div>
        <ArrowRight aria-hidden="true" />
      </SiteLink>
    </article>
  );
}
