import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS_INFO } from '../data/siteData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Work', path: '/work' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeTop = currentPath === '/' && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-16 transition-colors duration-200 ${
          isHomeTop
            ? 'bg-gradient-to-b from-[#242522]/70 to-transparent text-[#F7F5F0]'
            : 'bg-[#F7F5F0]/95 backdrop-blur-sm text-[#242522] border-b border-[#242522]/10'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <BrandMark inverted={isHomeTop} onClick={() => handleLinkClick('/')} />

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium tracking-[0.01em]"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath === item.path || currentPath.startsWith(`${item.path}/`);

              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isHomeTop
                      ? active
                        ? 'text-[#F7F5F0]'
                        : 'text-[#F7F5F0]/85 hover:text-[#F7F5F0]'
                      : active
                      ? 'text-[#76563F]'
                      : 'text-[#242522]/80 hover:text-[#242522]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                      isHomeTop ? 'bg-[#F7F5F0]' : 'bg-[#76563F]'
                    } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 rounded-xs cursor-pointer ${
                isHomeTop
                  ? 'bg-[#F7F5F0] text-[#242522] hover:bg-[#EAE6DE]'
                  : 'bg-[#242522] text-[#F7F5F0] hover:bg-[#76563F]'
              }`}
            >
              Request a Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xs transition-colors cursor-pointer ${
                isHomeTop
                  ? 'text-[#F7F5F0] hover:bg-[#F7F5F0]/15'
                  : 'text-[#242522] hover:bg-[#EAE6DE]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-30 bg-[#F7F5F0] text-[#242522] pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <nav aria-label="Mobile Menu" className="flex flex-col divide-y divide-[#242522]/10 border-t border-b border-[#242522]/10">
            {NAV_LINKS.map((item) => {
              const active =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath === item.path || currentPath.startsWith(`${item.path}/`);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-4 font-serif text-3xl tracking-tight transition-colors ${
                    active ? 'text-[#76563F]' : 'text-[#242522]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-8 space-y-5">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="w-full py-3.5 px-6 bg-[#242522] text-[#F7F5F0] text-sm font-medium tracking-[0.02em] rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
            >
              Request a Free Quote
            </button>

            <div className="pt-2 space-y-2 text-sm text-[#77736C]">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#242522] font-medium py-1"
              >
                <Phone className="w-4 h-4 text-[#76563F]" aria-hidden="true" />
                <span>Call Rory: {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <p>{BUSINESS_INFO.serviceArea}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
