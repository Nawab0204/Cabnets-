import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && slides.length > 1) {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft' && slides.length > 1) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) {
    return null;
  }

  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.title}`}
      className="fixed inset-0 z-50 bg-[#242522]/95 text-[#F7F5F0] flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="font-serif text-xl sm:text-2xl text-[#F7F5F0] truncate">
            {current.title}
          </p>
          {current.subtitle && (
            <p className="text-xs sm:text-sm text-[#EAE6DE]/75 truncate">
              {current.subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen image viewer"
          className="inline-flex items-center justify-center w-11 h-11 rounded-xs bg-[#F7F5F0]/10 hover:bg-[#F7F5F0]/20 text-[#F7F5F0] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
            }
            aria-label="Previous image"
            className="absolute left-2 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xs bg-[#242522]/75 hover:bg-[#76563F] text-[#F7F5F0] border border-[#F7F5F0]/15 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-w-5xl max-h-full w-full h-full flex items-center justify-center">
          <SafeImage
            src={current.src}
            alt={current.alt}
            loading="eager"
            fallbackTitle={current.title}
            className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded-xs shadow-2xl"
          />
        </div>

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
            aria-label="Next image"
            className="absolute right-2 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xs bg-[#242522]/75 hover:bg-[#76563F] text-[#F7F5F0] border border-[#F7F5F0]/15 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Indicator */}
      <div
        className="flex items-center justify-between text-xs text-[#EAE6DE]/70"
        onClick={(e) => e.stopPropagation()}
      >
        <span>Use arrow keys or ESC to navigate</span>
        <span className="tabular-nums">
          {activeIndex + 1} / {slides.length}
        </span>
      </div>
    </div>
  );
}
