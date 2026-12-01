import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { LightboxModal, type LightboxSlide } from '../components/LightboxModal';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { BUSINESS_INFO } from '../data/siteData';
import {
  filterProjectsByCategory,
  getActivePortfolioCategories,
  type ProjectCategory,
} from '../utils/portfolioFilter';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const categories = getActivePortfolioCategories(PORTFOLIO_PROJECTS);
  const [selectedCategory, setSelectedCategory] = useState<'All Work' | ProjectCategory>('All Work');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = filterProjectsByCategory(PORTFOLIO_PROJECTS, selectedCategory);

  const slides: LightboxSlide[] = visibleProjects.map((project) => ({
    src: project.image,
    alt: project.imageAlt,
    title: project.title,
    subtitle: project.isIllustrativeConcept
      ? `${project.category} · Illustrative Design Concept`
      : project.category,
  }));

  return (
    <div className="pt-16 bg-[#F7F5F0]">
      {/* Header */}
      <section className="py-14 lg:py-20 border-b border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'Our Work' }]}
            onNavigate={onNavigate}
          />
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
                Portfolio &amp; Design Studies
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-tight text-[#242522]">
                Our Work
              </h1>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#77736C]">
                Browse illustrative concept studies across bespoke media walls, custom storage units and decorative wall panelling. To view Rory&apos;s latest live installation photography, visit{' '}
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#242522] underline underline-offset-4 decoration-[#76563F] hover:text-[#76563F]"
                >
                  Instagram
                </a>{' '}
                or{' '}
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#242522] underline underline-offset-4 decoration-[#76563F] hover:text-[#76563F]"
                >
                  Facebook
                </a>
                .
              </p>
            </div>

            {/* Category Filter Bar */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE6DE] rounded-xs self-start"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`px-4 py-2 text-xs font-medium tracking-wide rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#242522] text-[#F7F5F0]'
                        : 'text-[#242522]/75 hover:text-[#242522]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Portfolio Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {visibleProjects.map((project, idx) => {
              const isAll = selectedCategory === 'All Work';
              const colClass = !isAll
                ? 'md:col-span-6'
                : idx === 0
                ? 'md:col-span-7'
                : idx === 1
                ? 'md:col-span-5'
                : idx === 2
                ? 'md:col-span-5'
                : idx === 3
                ? 'md:col-span-7'
                : 'md:col-span-12';
              const mediaHeightClass =
                isAll && idx < 4
                  ? 'aspect-[4/3] md:aspect-auto md:h-[420px]'
                  : isAll && idx === 4
                  ? 'aspect-[4/3] md:aspect-[21/9]'
                  : 'aspect-[4/3]';

              return (
                <Reveal key={project.slug} delay={idx * 0.04} className={colClass}>
                  <article className="group flex flex-col h-full">
                    <div className={`relative overflow-hidden rounded-xs bg-[#EAE6DE] ${mediaHeightClass}`}>
                      <a
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/work/${project.slug}`);
                        }}
                        className="block w-full h-full"
                      >
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Open fullscreen view for ${project.title}`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 bg-[#242522]/85 hover:bg-[#76563F] text-[#F7F5F0] text-xs font-medium rounded-xs transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Expand</span>
                      </button>
                    </div>

                    <div className="mt-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#77736C]">
                          <span>{project.category}</span>
                          {project.isIllustrativeConcept && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Illustrative Design Concept</span>
                            </>
                          )}
                        </div>
                        <h2 className="mt-1.5 font-serif text-2xl sm:text-[26px] font-medium text-[#242522]">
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
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#77736C]">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#242522]/10 flex items-center justify-between">
                        <a
                          href={`/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/work/${project.slug}`);
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242522] hover:text-[#76563F] transition-colors"
                        >
                          <span>View Project Details</span>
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

      <LightboxModal
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}
