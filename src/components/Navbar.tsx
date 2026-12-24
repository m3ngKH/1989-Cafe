import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_ASSETS, CAFE_INFO } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';

interface NavbarProps {
  activeSection: string;
  lang: Language;
  t: Translations['nav'];
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ activeSection, lang, t, onChangeLang }: NavbarProps) {
  const navLinks = [
    { id: 'home', label: t.home, href: '#home' },
    { id: 'menu', label: t.menu, href: '#menu' },
    { id: 'story', label: t.story, href: '#story' },
    { id: 'gallery', label: t.gallery, href: '#gallery' },
    { id: 'contact', label: t.contact, href: '#contact' },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#3E151E]/95 backdrop-blur-sm border-b border-[#B18A50]/35 shadow-sm'
          : 'bg-gradient-to-b from-[#231215]/75 via-[#231215]/40 to-transparent border-b border-[#F2E6CE]/15'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 text-[#F2E6CE] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3E151E]"
        >
          <span className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center overflow-hidden rounded-full border border-[#B18A50]/70 bg-[#F2E6CE] shrink-0">
            <img
              src={CAFE_ASSETS.logo}
              alt="1989 Cafe crest"
              className="h-full w-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-['Times_New_Roman'] text-lg md:text-xl font-semibold tracking-wide text-[#F2E6CE]">
            {CAFE_INFO.name}
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm tracking-wide"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                } ${
                  isActive
                    ? 'text-[#E7C98F]'
                    : 'text-[#F2E6CE]/90 hover:text-[#E7C98F]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#B18A50] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language toggle, primary action & mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex border border-[#B18A50]/55 bg-[#2A1418]/70 text-xs"
          >
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1.5 font-medium whitespace-nowrap transition-colors ${
                lang === 'en'
                  ? 'bg-[#B18A50] text-[#38291F]'
                  : 'text-[#F2E6CE]/85 hover:text-[#E7C98F]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'km'}
              onClick={() => onChangeLang('km')}
              className={`px-2.5 py-1.5 font-khmer whitespace-nowrap transition-colors ${
                lang === 'km'
                  ? 'bg-[#B18A50] text-[#38291F]'
                  : 'text-[#F2E6CE]/85 hover:text-[#E7C98F]'
              }`}
            >
              ខ្មែរ
            </button>
          </div>

          <a
            href="#contact"
            className={`hidden md:inline-flex items-center justify-center border border-[#B18A50] bg-[#581F2B] px-5 py-2 text-sm font-medium tracking-wide text-[#F2E6CE] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#B18A50] hover:text-[#38291F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E6CE] ${
              lang === 'km' ? 'font-khmer tracking-normal' : ''
            }`}
          >
            {t.visitUs}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-[#B18A50]/50 text-[#F2E6CE] transition-colors hover:bg-[#581F2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#B18A50]/30 bg-[#3E151E] px-6 py-5"
        >
          <div className="flex flex-col divide-y divide-[#B18A50]/20">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between py-3.5 text-base tracking-wide text-[#F2E6CE] hover:text-[#C8A56B] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : 'font-display'
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="text-xs text-[#B18A50]" aria-hidden="true">
                    ·
                  </span>
                )}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className={`mt-5 flex w-full items-center justify-center border border-[#B18A50] bg-[#B18A50] px-5 py-3 text-sm font-semibold tracking-wide text-[#38291F] transition-colors hover:bg-[#C8A56B] ${
              lang === 'km' ? 'font-khmer tracking-normal' : ''
            }`}
          >
            {t.visitUs}
          </a>
        </nav>
      )}
    </header>
  );
}
