import { BrandMark } from './BrandMark';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/siteData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleNav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#242522] text-[#F7F5F0] border-t border-[#F7F5F0]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark inverted onClick={() => onNavigate('/')} />
            <p className="text-[#EAE6DE]/80 text-[15px] leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline} Designed and fitted with care for homes across{' '}
              {BUSINESS_INFO.serviceArea}.
            </p>
            <p className="text-xs text-[#A68B69] tracking-wide">
              Operated by {BUSINESS_INFO.owner} · {BUSINESS_INFO.location}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A68B69]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#EAE6DE]/85">
              <li>
                <a href="/" onClick={handleNav('/')} className="hover:text-[#F7F5F0] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={handleNav('/about')} className="hover:text-[#F7F5F0] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/services" onClick={handleNav('/services')} className="hover:text-[#F7F5F0] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/work" onClick={handleNav('/work')} className="hover:text-[#F7F5F0] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="/contact" onClick={handleNav('/contact')} className="hover:text-[#F7F5F0] transition-colors">
                  Contact & Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A68B69]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#EAE6DE]/85">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services#${service.slug}`}
                    onClick={handleNav(`/services#${service.slug}`)}
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#A68B69]">
              Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-[#EAE6DE]/85">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#F7F5F0] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="hover:text-[#F7F5F0] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="text-[#EAE6DE]/70">{BUSINESS_INFO.location}</li>
              <li className="pt-2 flex items-center gap-5">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#F7F5F0] underline underline-offset-4 decoration-[#A68B69] hover:text-[#A68B69] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#F7F5F0] underline underline-offset-4 decoration-[#A68B69] hover:text-[#A68B69] transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F7F5F0]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAE6DE]/60">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              onClick={handleNav('/privacy')}
              className="hover:text-[#F7F5F0] transition-colors"
            >
              Privacy Policy
            </a>
            <span>{BUSINESS_INFO.serviceArea}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
