import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE, FEATURED_PROJECTS } from '../data/portfolioData';
import EngineeringArt from './EngineeringArt';
import MotionKnot from './MotionKnot';
import { Availability, Eyebrow, ExternalLink, ProjectCard, TechTags } from './PortfolioUI';
import SiteLink from './SiteLink';

export default function HomePage() {
  return (
    <>
      <section className="shell hero">
        <div className="hero-layout">
          <div className="hero-copy">
            <Eyebrow>Software engineering &amp; IoT</Eyebrow>
            <h1>Aditya<br /> <span>Thakur<span className="hero-period">.</span></span></h1>
            <p>I build web apps, backend services, and software for connected devices.</p>
            <div className="button-row">
              <a className="button button-primary" href="#selected-work">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
              <SiteLink className="button button-plain" to="/contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></SiteLink>
            </div>
          </div>
          <MotionKnot />
        </div>
        <div className="hero-info">
          <span><MapPin size={15} aria-hidden="true" />{PROFILE.location}</span>
          <Availability />
        </div>
      </section>

      <section id="selected-work" className="shell section home-work" aria-labelledby="selected-title">
        <div className="section-head">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 id="selected-title" className="section-title">Selected work<span className="accent">.</span></h2>
          </div>
          <SiteLink to="/work" className="text-link">View all projects <ArrowRight size={18} aria-hidden="true" /></SiteLink>
        </div>
        <div className="project-grid">
          {FEATURED_PROJECTS.map((project, index) => <ProjectCard key={project.slug} project={project} wide={index === 2} />)}
        </div>
      </section>

      <section className="home-about">
        <div className="shell home-about-layout">
          <EngineeringArt />
          <div className="home-about-copy">
            <Eyebrow>About me</Eyebrow>
            <h2 className="section-title">From backend<br className="desktop-break" /> to browser<span className="accent">.</span></h2>
            <p>I’m a Computer Science &amp; Engineering undergraduate in Kolkata, specializing in IoT. My projects range from Spring Boot services to apps for students and civic tech prototypes.</p>
            <TechTags items={['Java', 'Spring Boot', 'React', 'Next.js', 'ESP32', 'MQTT']} />
            <div className="button-row">
              <SiteLink to="/about" className="button button-primary">More about me <ArrowRight size={17} aria-hidden="true" /></SiteLink>
              <ExternalLink href={PROFILE.github} className="button button-plain">GitHub <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
