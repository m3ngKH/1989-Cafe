import { CAFE_ASSETS, CAFE_INFO } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import type { CafeOpenStatus } from '../utils/cafeLogic';
import { KhmerOrnament } from './KhmerOrnament';
import { VintageImage } from './VintageImage';

interface HeroProps {
  lang: Language;
  t: Translations['hero'];
  openStatus: CafeOpenStatus;
}

export function Hero({ lang, t, openStatus }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Welcome to 1989 Cafe"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#261614]"
    >
      {/* Full-bleed authentic golden-hour interior photograph */}
      <VintageImage
        src={CAFE_ASSETS.hero}
        alt="Golden afternoon light pouring into 1989 Cafe across woven rattan lamps, timber tables, and open louvered doors"
        loading="eager"
        vintage={false}
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
      />

      {/* Warm vintage contrast scrims guaranteeing crisp text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#231215]/78 via-[#2A1718]/58 to-[#261417]/86"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,41,31,0.18)_0%,rgba(28,15,17,0.68)_100%)]"
      />

      {/* Analog film grain texture */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
      />

      {/* Fine antique gold framing border inside the viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 lg:inset-9 border border-[#F2E6CE]/20"
      />

      {/* Primary content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-28 sm:px-10 text-center">
        <p
          className="animate-heritage-in font-khmer text-sm sm:text-base tracking-widest text-[#DFC28C]"
          style={{ animationDelay: '60ms' }}
        >
          {CAFE_INFO.khmerName}
          <span className="mx-3 text-[#B18A50]" aria-hidden="true">
            ·
          </span>
          <span className="font-body text-xs sm:text-sm tracking-[0.18em] text-[#F2E6CE]/90">
            {CAFE_INFO.province}
          </span>
        </p>

        <KhmerOrnament tone="gold" className="my-5 sm:my-6 animate-heritage-in" />

        <h1
          className={`animate-heritage-in font-semibold text-[#F7EFE0] tracking-[-0.01em] ${
            lang === 'km' ? 'font-khmer leading-[1.42] py-1' : 'font-display leading-[1.12]'
          }`}
          style={{
            fontSize: 'clamp(2.25rem, 5.1vw, 4.35rem)',
            textWrap: 'balance',
            animationDelay: '160ms',
          }}
        >
          {t.headline}
        </h1>

        <p
          className={`animate-heritage-in mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-[1.2rem] leading-relaxed text-[#F2E6CE]/90 ${
            lang === 'km' ? 'font-khmer' : 'italic'
          }`}
          style={{ animationDelay: '260ms' }}
        >
          {t.subtitle}
        </p>

        <div
          className="animate-heritage-in mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '360ms' }}
        >
          <a
            href="#menu"
            className={`inline-flex min-w-[200px] items-center justify-center border border-[#B18A50] bg-[#581F2B] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#F7EFE0] transition-colors duration-200 hover:bg-[#B18A50] hover:text-[#38291F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E6CE] ${
              lang === 'km' ? 'font-khmer tracking-normal' : ''
            }`}
          >
            {t.exploreMenu}
          </a>
          <a
            href="#story"
            className={`inline-flex min-w-[200px] items-center justify-center border border-[#F2E6CE]/65 bg-[#2A1718]/35 px-7 py-3.5 text-sm font-medium tracking-wider text-[#F7EFE0] transition-colors duration-200 hover:border-[#C8A56B] hover:bg-[#F2E6CE]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50] ${
              lang === 'km' ? 'font-khmer tracking-normal' : ''
            }`}
          >
            {t.ourStory}
          </a>
        </div>

        <div
          className={`animate-heritage-in mt-14 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#F2E6CE]/82 tabular-nums ${
            lang === 'km' ? 'font-khmer tracking-normal' : 'tracking-wide'
          }`}
          style={{ animationDelay: '460ms' }}
        >
          <span
            className={`whitespace-nowrap ${
              openStatus.isOpen ? 'text-[#E7C98F] font-semibold' : 'text-[#F2E6CE]/70 font-medium'
            }`}
          >
            {lang === 'km' ? openStatus.labelKm : openStatus.labelEn}
          </span>
          <span className="hidden sm:inline text-[#B18A50]" aria-hidden="true">
            ·
          </span>
          <span className="whitespace-nowrap">{t.hoursLine}</span>
          <span className="hidden sm:inline text-[#B18A50]" aria-hidden="true">
            ·
          </span>
          <span className="whitespace-nowrap">{t.kitchenLine}</span>
          <span className="hidden sm:inline text-[#B18A50]" aria-hidden="true">
            ·
          </span>
          <span className="whitespace-nowrap">{t.craftLine}</span>
        </div>
      </div>
    </section>
  );
}
