import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { LightboxModal, type LightboxSlide } from '../components/LightboxModal';
import { SafeImage } from '../components/SafeImage';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { findProjectBySlug } from '../utils/portfolioFilter';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({ slug, onNavigate }: ProjectDetailPageProps) {
  const project = findProjectBySlug(PORTFOLIO_PROJECTS, slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="pt-28 pb-24 px-5 sm:px-8 max-w-4xl mx-auto text-center">
        <h1 className="font-serif text-4xl font-medium text-[#242522]">
          Project Not Found
        </h1>
        <p className="mt-4 text-base text-[#77736C]">
          The requested project or design study could not be found.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/work')}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Our Work</span>
        </button>
      </div>
    );
  }

  const allSlides: LightboxSlide[] = [
    {
      src: project.image,
      alt: project.imageAlt,
      title: project.title,
      subtitle: project.isIllustrativeConcept
        ? `${project.category} · Illustrative Design Concept`
        : project.category,
    },
    ...project.secondaryImages.map((img) => ({
      src: img.src,
      alt: img.alt,
      title: project.title,
      subtitle: img.caption,
    })),
  ];

  const enquiryTypeMap = {
    'Media Walls': 'Bespoke Media Wall',
    Storage: 'Custom Storage',
    'Wall Panelling': 'Timber Wall Panelling',
    'Other Timberwork': 'Other Carpentry / Joinery',
  } as const;

  return (
    <div className="pt-16 bg-[#F7F5F0]">
      <section className="py-12 lg:py-16 border-b border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', path: '/' },
              { label: 'Our Work', path: '/work' },
              { label: project.title },
            ]}
            onNavigate={onNavigate}
          />

          <div className="mt-6 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#76563F]">
              <span>{project.category}</span>
              {project.isIllustrativeConcept && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Illustrative Design Concept</span>
                </>
              )}
            </div>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[#242522]">
              {project.title}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.65] text-[#77736C]">
              {project.fullDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Media + Specs */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xs bg-[#EAE6DE]">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="Open fullscreen image"
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 bg-[#242522]/85 hover:bg-[#76563F] text-[#F7F5F0] text-xs font-medium rounded-xs transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
              <span>View Fullscreen</span>
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242522]">
                  Design Considerations
                </h2>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#77736C]">
                  {project.designConsiderations.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#76563F] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.secondaryImages.length > 0 && (
                <div className="pt-8 border-t border-[#242522]/10">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242522] mb-5">
                    Additional View
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {project.secondaryImages.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setLightboxIndex(i + 1)}
                        className="group text-left cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-xs bg-[#EAE6DE]">
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="mt-2 text-xs text-[#77736C]">{img.caption}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="p-7 sm:p-8 bg-[#EAE6DE] rounded-xs border border-[#242522]/10 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#242522]">
                    Materials &amp; Finishes
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#77736C]">
                    {project.materialsAndFinishes.map((mat) => (
                      <li
                        key={mat}
                        className="pb-2.5 border-b border-[#242522]/10 last:border-b-0 last:pb-0"
                      >
                        {mat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        `/contact?type=${encodeURIComponent(
                          enquiryTypeMap[project.category]
                        )}`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
                  >
                    <span>Enquire About a Similar Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#242522]/20 text-sm font-medium text-[#242522] rounded-xs hover:border-[#242522] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>All Projects</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        slides={allSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}
