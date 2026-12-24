import { CAFE_ASSETS, CAFE_INFO } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import { KhmerOrnament } from './KhmerOrnament';

interface FooterProps {
  lang: Language;
  navT: Translations['nav'];
  t: Translations['footer'];
}

export function Footer({ lang, navT, t }: FooterProps) {
  const footerLinks = [
    { label: navT.home, href: '#home' },
    { label: navT.menu, href: '#menu' },
    { label: navT.story, href: '#story' },
    { label: navT.gallery, href: '#gallery' },
    { label: navT.contact, href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#581F2B] text-[#DFC28C] border-t border-[#B18A50]/55">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 text-center">
        {/* Centered scalloped logo crest */}
        <div className="flex flex-col items-center">
          <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#B18A50] bg-[#F2E6CE] shadow-sm">
            <img
              src={CAFE_ASSETS.logo}
              alt="1989 Cafe logo crest"
              className="h-full w-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </span>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-wide text-[#F2E6CE]">
            {CAFE_INFO.name}
          </h2>
          <p className="mt-1 font-khmer text-sm text-[#DFC28C]">{CAFE_INFO.khmerName}</p>
        </div>

        <KhmerOrnament tone="gold" className="my-8" />

        <p
          className={`mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#F2E6CE]/85 ${
            lang === 'km' ? 'font-khmer' : 'italic'
          }`}
        >
          {t.quote}
        </p>

        {/* Navigation links */}
        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm tracking-wide"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[#DFC28C] hover:text-[#F7EFE0] transition-colors underline-offset-4 hover:underline ${
                lang === 'km' ? 'font-khmer tracking-normal' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Quiet bottom line */}
        <div className="mt-12 border-t border-[#B18A50]/30 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DFC28C]/80">
          <p>
            © 2027 {CAFE_INFO.name} · {CAFE_INFO.province}
          </p>
          <p className="tabular-nums">{CAFE_INFO.hoursWeekday}</p>
        </div>
      </div>
    </footer>
  );
}
