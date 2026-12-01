import { ArrowDown, ArrowRight, Instagram } from 'lucide-react';
import {
  BUSINESS_INFO,
  PROCESS_STEPS,
  SERVICES_DATA,
  WHY_CHOOSE_PILLARS,
} from '../data/siteData';
import { INSTAGRAM_GALLERY_ITEMS, PORTFOLIO_PROJECTS } from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { FinalCtaSection } from '../components/FinalCtaSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome).slice(0, 4);

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end bg-[#242522] text-[#F7F5F0] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_media_wall_1796146426358.jpg"
            alt="Bespoke fluted walnut and oak media wall with concealed lighting in a contemporary living room"
            loading="eager"
            fallbackTitle="Devine Timberworks"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#242522]/90 via-[#242522]/45 to-[#242522]/30"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#EAE6DE]/85 mb-4">
              Galway, Ireland · Bespoke Interior Timberwork
            </p>
            <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[66px] font-medium leading-[1.04] tracking-[-0.015em] text-[#F7F5F0]">
              Beautifully Crafted. Designed Around You.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#EAE6DE]/90 max-w-2xl">
              Transform your living space with bespoke media walls, custom storage and beautifully finished timber panelling, designed and installed by Devine Timberworks in Galway.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F7F5F0] text-[#242522] text-sm font-medium tracking-[0.02em] rounded-xs hover:bg-[#EAE6DE] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#F7F5F0]/45 bg-[#242522]/30 text-[#F7F5F0] text-sm font-medium tracking-[0.02em] rounded-xs hover:bg-[#F7F5F0]/15 transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Work</span>
              </button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#F7F5F0]/15 flex items-center justify-between text-xs text-[#EAE6DE]/75">
            <span>Bespoke Media Walls · Custom Storage · Timber Wall Panelling</span>
            <a
              href="#introduction"
              aria-label="Scroll to introduction section"
              className="hidden sm:inline-flex items-center gap-2 hover:text-[#F7F5F0] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* C. Introduction Section */}
      <section id="introduction" className="py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                  Devine Timberworks · Rory Devine
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#242522]">
                  Craftsmanship That Makes a Difference.
                </h2>
                <div className="mt-6 space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#77736C]">
                  <p>
                    Based in Galway, Devine Timberworks focuses on creating practical, thoughtfully proportioned interior timberwork that elevates everyday rooms without clutter.
                  </p>
                  <p>
                    Every home has its own proportions, light and storage challenges. Rather than adapting off-the-shelf units, each media wall, fitted cabinet and timber wall treatment is planned around your room, built with care and installed cleanly for a lasting, seamless finish.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#242522]/10 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#242522] hover:text-[#76563F] transition-colors cursor-pointer"
                  >
                    <span>About Rory &amp; Our Approach</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-sm text-[#77736C] hover:text-[#242522] transition-colors tabular-nums"
                  >
                    Tel: {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.08} className="h-full">
                <div className="relative h-full min-h-[320px] lg:min-h-[440px] overflow-hidden rounded-xs bg-[#EAE6DE]">
                  <SafeImage
                    src="/src/assets/images/craft_workshop_detail_1796146427593.jpg"
                    alt="Fine timber joinery detail with hand-finished walnut and brass square on workbench"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* D. Services Overview */}
      <section className="py-20 lg:py-28 bg-[#EAE6DE]/60 border-t border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                  Core Craftsmanship
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#242522]">
                  Our Bespoke Services
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#242522] hover:text-[#76563F] transition-colors cursor-pointer self-start md:self-auto"
              >
                <span>View Full Service Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SERVICES_DATA.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.06}>
                <article className="group relative min-h-[480px] sm:min-h-[520px] flex flex-col justify-end overflow-hidden rounded-xs bg-[#242522] text-[#F7F5F0]">
                  <div className="absolute inset-0">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#242522]/95 via-[#242522]/75 to-[#242522]/25"
                    />
                  </div>

                  <div className="relative z-10 p-7 sm:p-8 flex flex-col justify-end">
                    <span className="text-xs font-medium tracking-[0.1em] uppercase text-[#D8C3A5] tabular-nums">
                      {service.number} — Service
                    </span>
                    <h3 className="mt-2 font-serif text-2xl sm:text-[28px] font-medium leading-tight text-[#F7F5F0]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.6] text-[#EAE6DE]/90">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-[#F7F5F0]/15 space-y-1.5 text-xs text-[#EAE6DE]/80">
                      {service.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <a
                        href={`/services#${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/services#${service.slug}`);
                        }}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#F7F5F0] hover:text-[#A68B69] transition-colors"
                      >
                        <span>Discover More</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. Featured Projects (Selected Work) */}
      <section className="py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                  Portfolio &amp; Design Studies
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#242522]">
                  Selected Work
                </h2>
                <p className="mt-3 text-[15px] sm:text-[16px] leading-relaxed text-[#77736C]">
                  A closer look at bespoke timberwork and interior transformations. Illustrative design studies below show typical layouts and finishes; live client installations are shared on Instagram and Facebook.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#242522] hover:text-[#76563F] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {featuredProjects.map((project, index) => {
              const colSpanClass =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                  ? 'md:col-span-5'
                  : index === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-7';
              const aspectClass =
                index === 0 || index === 3
                  ? 'aspect-[16/10]'
                  : 'aspect-[4/3]';

              return (
                <Reveal key={project.slug} delay={index * 0.05} className={colSpanClass}>
                  <article className="group flex flex-col h-full">
                    <a
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/work/${project.slug}`);
                      }}
                      className={`block overflow-hidden rounded-xs bg-[#EAE6DE] ${aspectClass}`}
                    >
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </a>

                    <div className="mt-4 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#77736C]">
                          <span>{project.category}</span>
                          {project.isIllustrativeConcept && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Illustrative Concept</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-medium text-[#242522]">
                          <a
                            href={`/work/${project.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/work/${project.slug}`);
                            }}
                            className="hover:text-[#76563F] transition-colors"
                          >
                            {project.title}
                          </a>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#77736C] max-w-xl">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4">
                        <a
                          href={`/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/work/${project.slug}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242522] hover:text-[#76563F] transition-colors"
                        >
                          <span>View Project</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Why Choose Devine Timberworks */}
      <section className="py-20 lg:py-28 bg-[#EAE6DE] border-y border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                Why Choose Devine Timberworks
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#242522]">
                Designed With Purpose. Built to Fit.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.05}>
                <div className="pt-6 border-t border-[#242522]/20">
                  <span className="text-xs font-medium tracking-[0.1em] text-[#76563F] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#242522]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#77736C]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. How the Process Works */}
      <section className="py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                From Idea to Installation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#242522]">
                How the Process Works
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="relative p-6 sm:p-7 bg-[#F7F5F0] border border-[#242522]/12 rounded-xs h-full flex flex-col">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#242522]/10">
                    <span className="font-serif text-3xl text-[#76563F] tabular-nums">
                      {item.step}
                    </span>
                    <span className="text-xs text-[#77736C] tracking-wide">
                      Step {idx + 1} of 4
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#242522]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#77736C]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. Social Media Showcase */}
      <section className="py-20 lg:py-28 bg-[#242522] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A68B69] mb-3">
                  @devinetimberworks
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight text-[#F7F5F0]">
                  Follow Our Work
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#EAE6DE]/80">
                  See recent bespoke media walls, custom storage installations and timber panelling updates directly on Instagram and Facebook.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#F7F5F0] text-[#242522] text-sm font-medium rounded-xs hover:bg-[#EAE6DE] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Follow on Instagram</span>
                </a>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#F7F5F0]/25 text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#F7F5F0]/10 transition-colors whitespace-nowrap"
                >
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_GALLERY_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-xs bg-[#242522] border border-[#F7F5F0]/10"
                >
                  <div className="aspect-square overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-3.5 py-3 flex items-center justify-between gap-2 text-xs text-[#EAE6DE]/80">
                    <span className="truncate">{item.caption}</span>
                    <span className="text-[#A68B69] shrink-0">View</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* I. Final Call To Action */}
      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}
