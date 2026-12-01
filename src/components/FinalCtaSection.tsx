import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { Reveal } from './Reveal';

interface FinalCtaSectionProps {
  onNavigate: (path: string) => void;
}

export function FinalCtaSection({ onNavigate }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#EAE6DE] border-t border-[#242522]/10 py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#76563F] mb-4">
            Galway & Surrounding Areas
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-tight text-[#242522] max-w-2xl mx-auto">
            Have a Project in Mind?
          </h2>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-[#77736C] max-w-2xl mx-auto">
            Whether you&apos;re planning a bespoke media wall, custom storage or a new timber feature for your home, get in touch to discuss your ideas.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#242522] text-[#F7F5F0] text-sm font-medium tracking-[0.02em] rounded-xs hover:bg-[#76563F] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#242522]/25 bg-transparent text-[#242522] text-sm font-medium tracking-[0.02em] rounded-xs hover:border-[#242522] hover:bg-[#F7F5F0]/60 transition-colors duration-200 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#76563F]" aria-hidden="true" />
              <span>Call Rory: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
