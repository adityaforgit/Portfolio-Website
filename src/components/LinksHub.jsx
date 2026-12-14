import React from 'react';
import { ArrowLeft, ArrowUpRight, CodeXml, FileText, GitFork, BriefcaseBusiness } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ExternalLink } from './PortfolioUI';
import SiteLink from './SiteLink';

const links = [
  { title: 'Résumé', description: 'View or download the PDF', href: PROFILE.resumeUrl, Icon: FileText },
  { title: 'LinkedIn', description: 'adithakur03', href: PROFILE.linkedin, Icon: BriefcaseBusiness },
  { title: 'GitHub', description: 'adityaforgit', href: PROFILE.github, Icon: GitFork },
];

export default function LinksHub() {
  return (
    <div className="links-page">
      <SiteLink to="/" className="text-link"><ArrowLeft size={17} aria-hidden="true" /> Back to portfolio</SiteLink>
      <div className="links-profile">
        <span className="links-mark" aria-hidden="true"><CodeXml size={33} /></span>
        <h1>{PROFILE.name}<span className="accent">.</span></h1>
        <p>Software engineering &amp; IoT · {PROFILE.location}</p>
      </div>
      <ul className="link-cards">
        {links.map(({ title, description, href, Icon }) => (
          <li key={title}>
            <ExternalLink href={href}>
              <span className="link-icon"><Icon size={22} aria-hidden="true" /></span>
              <span><strong>{title}</strong><small>{description}</small></span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
