import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SERVICES_DATA } from '../data/siteData';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [expandedId, setExpandedId] = useState<string | null>('media-walls');

  return (
    <div className="pt-16 bg-[#F7F5F0]">
      {/* Page Header */}
      <section className="py-14 lg:py-20 border-b border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
            onNavigate={onNavigate}
          />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
              Design &amp; Installation
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-tight text-[#242522]">
              Bespoke Timberwork Services
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#77736C]">
              Devine Timberworks specialises in three core areas for homes across Galway and surrounding areas: bespoke media walls, custom storage units and decorative timber wall panelling.
            </p>
          </div>

          {/* Quick Section Jump Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="px-4 py-2 text-xs font-medium tracking-wide bg-[#EAE6DE] text-[#242522] hover:bg-[#242522] hover:text-[#F7F5F0] rounded-xs transition-colors whitespace-nowrap"
              >
                {service.number} · {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[#242522]/10">
        {SERVICES_DATA.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const isQuoteGuideOpen = expandedId === service.id;

          return (
            <section
              key={service.id}
              id={service.slug}
              className="py-16 lg:py-24 scroll-mt-20"
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                  {/* Image */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal>
                      <div className="aspect-[4/3] overflow-hidden rounded-xs bg-[#EAE6DE]">
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="mt-2.5 text-xs text-[#77736C]">
                        Illustrative architectural concept study · {service.title}
                      </p>
                    </Reveal>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <Reveal delay={0.05}>
                      <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] tabular-nums">
                        {service.number} — Service Overview
                      </span>
                      <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242522]">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#77736C]">
                        {service.fullDescription}
                      </p>

                      {/* Options & Benefits */}
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#242522]/10">
                        <div>
                          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#242522]">
                            Possible Design Options
                          </h3>
                          <ul className="mt-3 space-y-2 text-sm text-[#77736C] leading-relaxed">
                            {service.designOptions.map((opt) => (
                              <li key={opt} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 w-1 h-1 rounded-full bg-[#76563F] shrink-0"
                                />
                                <span>{opt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#242522]">
                            Practical Benefits
                          </h3>
                          <ul className="mt-3 space-y-2 text-sm text-[#77736C] leading-relaxed">
                            {service.practicalBenefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 w-1 h-1 rounded-full bg-[#A68B69] shrink-0"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Suitable Applications */}
                      <div className="mt-6 pt-5 border-t border-[#242522]/10">
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#242522]">
                          Suitable Applications
                        </p>
                        <p className="mt-1.5 text-sm text-[#77736C]">
                          {service.suitableApplications.join(' · ')}
                        </p>
                      </div>

                      {/* Expandable Quote Preparation Guide */}
                      <div className="mt-6 border border-[#242522]/12 rounded-xs bg-[#EAE6DE]/40">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isQuoteGuideOpen ? null : service.id)
                          }
                          aria-expanded={isQuoteGuideOpen}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left text-sm font-medium text-[#242522] hover:bg-[#EAE6DE]/70 transition-colors cursor-pointer"
                        >
                          <span>Helpful details to include when requesting a quote</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#76563F] transition-transform duration-200 ${
                              isQuoteGuideOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isQuoteGuideOpen && (
                          <div className="px-5 pb-4 pt-1 border-t border-[#242522]/10">
                            <ul className="space-y-1.5 text-sm text-[#77736C]">
                              {service.quoteGuidance.map((guide) => (
                                <li key={guide}>— {guide}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(
                              `/contact?type=${encodeURIComponent(
                                service.projectTypeDefault
                              )}`
                            )
                          }
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
                        >
                          <span>Request a Quote for {service.shortTitle}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}
