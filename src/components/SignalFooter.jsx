import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Availability, Brand, ExternalLink } from './PortfolioUI';
import SiteLink from './SiteLink';

export default function SignalFooter({ showContact = true }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        {showContact && (
          <div className="footer-callout">
            <div>
              <Availability />
              <h2>Let’s talk<span>.</span></h2>
            </div>
            <SiteLink to="/contact" className="button button-violet">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></SiteLink>
          </div>
        )}
        <div className="footer-links">
          <div>
            <Brand />
            <p className="footer-credit">© {new Date().getFullYear()} {PROFILE.name}</p>
          </div>
          <nav aria-label="Footer navigation">
            <ExternalLink href={PROFILE.github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></ExternalLink>
            <ExternalLink href={PROFILE.linkedin}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></ExternalLink>
            <SiteLink to="/links">Links <ArrowUpRight size={14} aria-hidden="true" /></SiteLink>
          </nav>
          <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
