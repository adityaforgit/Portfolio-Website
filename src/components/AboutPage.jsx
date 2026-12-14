import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE, SERVICE_RECORD, SKILL_MATRIX } from '../data/portfolioData';
import EngineeringArt from './EngineeringArt';
import ResumeQRCode from './ResumeQRCode';
import { Availability, Eyebrow, ExternalLink, PageIntro, TechTags } from './PortfolioUI';
import SiteLink from './SiteLink';

export default function AboutPage() {
  return (
    <div className="shell page-section">
      <PageIntro label="About" title={PROFILE.name}>
        I’m studying Computer Science &amp; Engineering with a focus on IoT at {PROFILE.institution}.
      </PageIntro>
      <div className="about-layout">
        <div>
          <EngineeringArt />
          <p className="about-location"><MapPin size={16} aria-hidden="true" />{PROFILE.location}</p>
          <SiteLink to="/links" className="qr-card">
            <span className="qr-code" aria-hidden="true"><ResumeQRCode className="qr-svg" /></span>
            <span><strong>Scan to connect</strong><small>Résumé, GitHub, and LinkedIn</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </SiteLink>
        </div>
        <div className="about-bio">
          <Availability />
          <h2>What I like to build<span className="accent">.</span></h2>
          <p>I work with Java and Spring Boot on the backend, React and Next.js on the web, and ESP32 and MQTT when a project needs to talk to hardware.</p>
          <p>My recent projects include InfraAudit AI for highway document review, an interactive CPU scheduling visualizer, and CareBrief, a tool for preparing for a clinician visit.</p>
          <dl className="case-details about-details">
            <div><dt>Education</dt><dd>{PROFILE.degree} · {PROFILE.period}</dd></div>
            <div><dt>Languages</dt><dd>{PROFILE.languages.map(({ name, level }) => `${name} (${level.toLowerCase()})`).join(' · ')}</dd></div>
          </dl>
          <div className="button-row">
            <ExternalLink href={PROFILE.resumeUrl} className="button button-primary">View résumé <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
            <SiteLink to="/work" className="button button-outline">Explore my work</SiteLink>
          </div>
        </div>
      </div>

      <section className="content-section" aria-labelledby="experience-title">
        <Eyebrow>Background</Eyebrow>
        <h2 id="experience-title" className="section-title">Education &amp; projects<span className="accent">.</span></h2>
        <ul className="timeline">
          {SERVICE_RECORD.map(({ period, role, org, detail }) => (
            <li key={role}><span>{period}</span><div><h3>{role}</h3><p>{org}</p></div><p>{detail}</p></li>
          ))}
        </ul>
      </section>

      <section className="content-section" aria-labelledby="toolkit-title">
        <h2 id="toolkit-title" className="section-title">Toolkit<span className="accent">.</span></h2>
        <div className="toolkit">
          {SKILL_MATRIX.map(({ category, items }) => (
            <section key={category}><h3>{category}</h3><TechTags items={items} /></section>
          ))}
        </div>
      </section>
    </div>
  );
}
