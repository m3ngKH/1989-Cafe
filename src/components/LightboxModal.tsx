import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { stepLightboxIndex } from '../utils/cafeLogic';

export interface LightboxSlide {
  image: string;
  alt: string;
  title: string;
  caption: string;
  meta?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const slide = slides[activeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex(stepLightboxIndex(activeIndex, -1, slides.length));
      } else if (event.key === 'ArrowRight') {
        onChangeIndex(stepLightboxIndex(activeIndex, 1, slides.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onChangeIndex, onClose, slides.length]);

  if (!slide) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1013]/92 p-4 sm:p-8 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col bg-[#F2E6CE] border border-[#B18A50]/65 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#A68B70]/45 px-5 py-3.5 bg-[#F7EFE0]">
          <div className="min-w-0">
            <p className="text-xs tracking-[0.16em] text-[#777653] tabular-nums">
              {slide.meta ? `${slide.meta} · ` : ''}
              {activeIndex + 1} / {slides.length}
            </p>
            <h3 className="truncate font-display text-lg font-semibold text-[#581F2B]">
              {slide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#A68B70]/60 text-[#38291F] transition-colors hover:bg-[#581F2B] hover:text-[#F2E6CE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image frame */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#2A1B16] p-3 sm:p-5 overflow-hidden">
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-auto max-w-full object-contain border border-[#B18A50]/30"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous plate"
                onClick={() =>
                  onChangeIndex(stepLightboxIndex(activeIndex, -1, slides.length))
                }
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#B18A50]/70 bg-[#3E151E]/85 text-[#F2E6CE] transition-colors hover:bg-[#B18A50] hover:text-[#38291F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E6CE]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next plate"
                onClick={() =>
                  onChangeIndex(stepLightboxIndex(activeIndex, 1, slides.length))
                }
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#B18A50]/70 bg-[#3E151E]/85 text-[#F2E6CE] transition-colors hover:bg-[#B18A50] hover:text-[#38291F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E6CE]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption footer */}
        <div className="border-t border-[#A68B70]/45 bg-[#F7EFE0] px-5 py-3.5 text-sm italic text-[#38291F]/85 leading-relaxed">
          {slide.caption}
        </div>
      </div>
    </div>
  );
}
