import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getRouteSeoMeta } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';

interface RouteLocation {
  pathname: string;
  search: string;
  hash: string;
}

function readLocation(): RouteLocation {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export default function App() {
  const [location, setLocation] = useState<RouteLocation>(readLocation);

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setLocation({
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
    });

    if (url.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(url.hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocation(readLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = getRouteSeoMeta(location.pathname);
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [location.pathname]);

  const queryType = new URLSearchParams(location.search).get('type') || undefined;

  const renderPage = () => {
    const path = location.pathname;

    if (path === '/' || path === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (path === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (path === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (path === '/work') {
      return <WorkPage onNavigate={navigate} />;
    }
    if (path.startsWith('/work/')) {
      const slug = path.slice('/work/'.length).replace(/\/$/, '');
      return <ProjectDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (path === '/contact') {
      return <ContactPage onNavigate={navigate} initialProjectType={queryType} />;
    }
    if (path === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />;
    }

    return (
      <div className="pt-32 pb-24 px-5 sm:px-8 max-w-3xl mx-auto text-center">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F]">
          Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#242522]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base text-[#77736C]">
          Return to the Devine Timberworks homepage or browse our services and portfolio.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-8 px-7 py-3 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
        >
          Back to Home
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#242522]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#242522] focus:text-[#F7F5F0] focus:text-sm focus:rounded-xs"
      >
        Skip to main content
      </a>
      <Navbar currentPath={location.pathname} onNavigate={navigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
