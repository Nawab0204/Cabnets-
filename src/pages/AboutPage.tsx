import { ArrowRight, Phone } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { BUSINESS_INFO } from '../data/siteData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-16 bg-[#F7F5F0]">
      {/* Page Header */}
      <section className="py-14 lg:py-20 border-b border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[{ label: 'Home', path: '/' }, { label: 'About' }]}
            onNavigate={onNavigate}
          />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-3">
              About Devine Timberworks
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-tight text-[#242522]">
              Craftsmanship, Creativity and a Personal Approach.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#77736C]">
              Devine Timberworks is owned and operated by Rory Devine in Galway, specialising in the design and installation of bespoke media walls, custom storage units and decorative timber wall panelling.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <Reveal className="h-full">
                <div className="h-full min-h-[340px] lg:min-h-[480px] overflow-hidden rounded-xs bg-[#EAE6DE]">
                  <SafeImage
                    src="/src/assets/images/craft_workshop_detail_1796146427593.jpg"
                    alt="Handcrafted walnut joinery detail with traditional woodworking square"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal delay={0.06}>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#242522]">
                  Thoughtful Joinery Built Around How You Live
                </h2>
                <div className="mt-5 space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#77736C]">
                  <p>
                    Good interior timberwork should never feel forced into a room. Whether designing a feature media wall around your living room layout, building fitted alcove storage or introducing warmth through vertical wall panelling, the priority is always balance between everyday practicality and clean visual detail.
                  </p>
                  <p>
                    Working directly with Rory means your project is discussed openly from the very first conversation. Every space in Galway and the surrounding areas brings different wall tolerances, natural light and functional requirements—and bespoke design allows every millimetre to work to your advantage.
                  </p>
                  <p>
                    From discussing initial ideas and assessing the room through to careful scribing and finishing during installation, each project receives patient, personal attention.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#242522]/10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#242522] text-[#F7F5F0] text-sm font-medium rounded-xs hover:bg-[#76563F] transition-colors cursor-pointer"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#242522]/20 text-sm font-medium text-[#242522] rounded-xs hover:border-[#242522] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#76563F]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Focus Pillars */}
      <section className="py-16 lg:py-24 bg-[#EAE6DE]/60 border-t border-[#242522]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <Reveal>
              <div className="pt-5 border-t border-[#242522]/20">
                <h3 className="font-serif text-2xl font-medium text-[#242522]">
                  Bespoke Proportions
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#77736C]">
                  Each installation is tailored to your room&apos;s exact width, ceiling height and architectural features so cabinetry and panelling look part of the home.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="pt-5 border-t border-[#242522]/20">
                <h3 className="font-serif text-2xl font-medium text-[#242522]">
                  Function &amp; Character
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#77736C]">
                  Clean cable management, practical closed storage and natural timber textures work together to keep living spaces calm, organised and inviting.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="pt-5 border-t border-[#242522]/20">
                <h3 className="font-serif text-2xl font-medium text-[#242522]">
                  Galway-Based Service
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#77736C]">
                  Serving homeowners across Galway and surrounding areas with clear communication, honest advice and meticulous on-site fitting.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCtaSection onNavigate={onNavigate} />
    </div>
  );
}
