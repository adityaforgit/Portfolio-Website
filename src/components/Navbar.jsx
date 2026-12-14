import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Brand, ExternalLink } from './PortfolioUI';
import SiteLink from './SiteLink';

const sections = [
  { title: 'Work', path: '/work' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
];

export default function Navbar({ currentPath }) {
  const [open, setOpen] = useState(false);

  function closeMenu(event) {
    if (event.target.closest('a')) setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="shell nav-layout" onClick={closeMenu} onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}>
        <Brand />
        <button id="menu-toggle" className="nav-toggle" type="button" aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
        <div id="site-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
          <nav className="nav-links" aria-label="Main navigation">
            {sections.map(({ title, path }) => (
              <SiteLink key={path} to={path} aria-current={currentPath === path ? 'page' : undefined}
                className={currentPath.startsWith(`${path}/`) ? 'nav-parent' : undefined}>
                {title}
              </SiteLink>
            ))}
          </nav>
          <ExternalLink className="button button-outline nav-resume" href={PROFILE.resumeUrl}>
            Résumé <ArrowUpRight size={16} aria-hidden="true" />
          </ExternalLink>
        </div>
      </div>
    </header>
  );
}
