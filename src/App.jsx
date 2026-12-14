import React, { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import WorkPage from './components/WorkPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import LinksHub from './components/LinksHub';
import SignalFooter from './components/SignalFooter';
import SiteLink, { NavigationContext } from './components/SiteLink';
import { PageIntro } from './components/PortfolioUI';
import { PROFILE, PROJECTS } from './data/portfolioData';

const routes = {
  '/': { Component: HomePage, title: 'Software Engineering & IoT' },
  '/work': { Component: WorkPage, title: 'Project Archive' },
  '/about': { Component: AboutPage, title: 'About' },
  '/contact': { Component: ContactPage, title: 'Contact' },
  '/links': { Component: LinksHub, title: 'Links & Résumé' },
};

function getPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return window.location.hash === '#links' || path === '/links.html' ? '/links' : path;
}

function NotFound() {
  return (
    <div className="shell page-section">
      <PageIntro label="404" title="Page not found">This page may have moved.</PageIntro>
      <SiteLink className="button button-primary" to="/work">Browse projects</SiteLink>
    </div>
  );
}

export default function App() {
  const [path, setPath] = useState(getPath);
  const main = useRef(null);
  const previousPath = useRef(path);
  const resetScroll = useRef(false);
  const project = PROJECTS.find((item) => path === `/work/${item.slug}`);
  const route = Object.hasOwn(routes, path) ? routes[path] : null;
  const Component = route?.Component ?? (project ? ProjectDetailPage : NotFound);
  const title = route?.title ?? project?.title ?? 'Page Not Found';
  const isLinks = path === '/links';

  useEffect(() => {
    function syncPath() {
      setPath(getPath());
    }
    window.addEventListener('popstate', syncPath);
    window.addEventListener('hashchange', syncPath);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('hashchange', syncPath);
    };
  }, []);

  const navigate = useCallback((to) => {
    if (window.location.pathname !== to || window.location.hash || window.location.search) {
      window.history.pushState(null, '', to);
    }
    if (path === to) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    resetScroll.current = true;
    setPath(to);
  }, [path]);

  useEffect(() => {
    document.title = `${PROFILE.name} — ${title}`;
    if (path !== previousPath.current) {
      previousPath.current = path;
      if (resetScroll.current) window.scrollTo({ top: 0, behavior: 'instant' });
      resetScroll.current = false;
      main.current?.focus({ preventScroll: true });
    }
  }, [path, title]);

  return (
    <NavigationContext.Provider value={navigate}>
      <div id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        {!isLinks && <Navbar key={path} currentPath={path} />}
        <main ref={main} id="main-content" tabIndex={-1} className={isLinks ? 'links-main' : undefined}>
          <Component key={path} project={project} />
        </main>
        {!isLinks && <SignalFooter showContact={path !== '/contact'} />}
      </div>
    </NavigationContext.Provider>
  );
}
