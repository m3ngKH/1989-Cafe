import { CAFE_ASSETS } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import { KhmerOrnament } from './KhmerOrnament';
import { VintageImage } from './VintageImage';

interface AtmosphereSectionProps {
  lang: Language;
  t: Translations['atmosphere'];
}

export function AtmosphereSection({ lang, t }: AtmosphereSectionProps) {
  return (
    <section
      aria-label="Atmosphere of 1989 Cafe"
      className="relative flex min-h-[520px] sm:min-h-[600px] lg:min-h-[660px] w-full items-center justify-center overflow-hidden bg-[#2E181B]"
    >
      <VintageImage
        src={CAFE_ASSETS.atmosphere}
        alt="Inside 1989 Cafe showing warm rattan pendant lamps, Cambodian stilt village painting, dark wooden shutters, and patterned floor tiles"
        vintage={false}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured contrast scrim ensuring quote legibility across all screen sizes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#241114]/88 via-[#32191C]/62 to-[#241114]/80"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-28 mix-blend-soft-light"
      />

      {/* Inner hairline border echoing vintage print frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 sm:inset-8 border border-[#F2E6CE]/25"
      />

      <div className="reveal-section relative z-10 mx-auto max-w-4xl px-6 py-20 text-center">
        <KhmerOrnament tone="gold" className="mb-8" />

        <blockquote
          className={`font-medium text-[#F7EFE0] leading-[1.35] tracking-[0.005em] ${
            lang === 'km' ? 'font-khmer leading-[1.55]' : 'font-display italic'
          }`}
          style={{
            fontSize: 'clamp(1.65rem, 3.6vw, 2.95rem)',
            textWrap: 'balance',
          }}
        >
          {t.quote}
        </blockquote>

        <p className="mt-8 text-xs sm:text-sm tracking-[0.22em] text-[#DFC28C]">
          1989 Cafe
          <span className="mx-3 text-[#B18A50]" aria-hidden="true">
            ·
          </span>
          <span className="font-khmer tracking-normal">ស្រលាញ់ ខេត្តសៀមរាប</span>
        </p>

        <KhmerOrnament tone="gold" className="mt-8" />
      </div>
    </section>
  );
}
