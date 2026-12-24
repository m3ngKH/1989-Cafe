import { useMemo, useState } from 'react';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import { filterGalleryItems } from '../utils/cafeLogic';
import { KhmerOrnament } from './KhmerOrnament';
import { VintageImage } from './VintageImage';

interface GallerySectionProps {
  onSelectPhoto: (items: GalleryItem[], index: number) => void;
  lang: Language;
  t: Translations['gallery'];
}

export function GallerySection({ onSelectPhoto, lang, t }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');

  const items = useMemo(() => filterGalleryItems(GALLERY_ITEMS, filter), [filter]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="paper-texture relative py-20 sm:py-28 lg:py-32 border-b border-[#A68B70]/35"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading + editorial filter bar */}
        <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#A68B70]/45 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#777653] font-medium">
              <span className={lang === 'km' ? 'font-khmer tracking-normal' : ''}>{t.eyebrow}</span>
              <span className="mx-2.5 text-[#B18A50]" aria-hidden="true">
                ·
              </span>
              <span className="font-khmer text-[#581F2B]">រូបភាពអនុស្សាវរីយ៍</span>
            </p>
            <h2
              id="gallery-heading"
              className={`mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#581F2B] ${
                lang === 'km' ? 'font-khmer leading-[1.35]' : 'font-display'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {t.heading}
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed text-[#38291F]/80 ${
                lang === 'km' ? 'font-khmer' : ''
              }`}
            >
              {t.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photographs"
            className="flex flex-wrap items-center gap-1.5 shrink-0"
          >
            {GALLERY_FILTERS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
                    lang === 'km' ? 'font-khmer tracking-normal' : ''
                  } ${
                    selected
                      ? 'bg-[#581F2B] text-[#F7EFE0] border border-[#581F2B]'
                      : 'border border-[#A68B70]/50 text-[#38291F]/80 hover:border-[#581F2B] hover:text-[#581F2B]'
                  }`}
                >
                  {t.filters[tab.id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial magazine-style photo grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {items.map((item, idx) => {
            const isWide = filter === 'all' && item.span === 'wide';
            const colSpanClass =
              filter === 'all'
                ? isWide
                  ? 'lg:col-span-7'
                  : idx % 3 === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-4'
                : 'lg:col-span-4';

            // Keep balanced 12-column row widths across all 12 items when showing "All Plates"
            const allLayoutSpan =
              filter === 'all'
                ? [
                    'lg:col-span-7',
                    'lg:col-span-5',
                    'lg:col-span-4',
                    'lg:col-span-4',
                    'lg:col-span-4',
                    'lg:col-span-5',
                    'lg:col-span-7',
                    'lg:col-span-4',
                    'lg:col-span-4',
                    'lg:col-span-4',
                    'lg:col-span-7',
                    'lg:col-span-5',
                  ][idx] ?? colSpanClass
                : 'lg:col-span-4';

            const heightClass =
              filter === 'all'
                ? 'aspect-[4/3] lg:aspect-auto lg:h-[340px]'
                : 'aspect-[4/3]';

            const isPosterPrint = item.id === 'gal-12';

            return (
              <figure
                key={item.id}
                className={`group flex flex-col bg-[#F7EFE0] border border-[#A68B70]/45 p-3 shadow-[0_8px_24px_-18px_rgba(56,41,31,0.4)] transition-colors duration-200 hover:border-[#B18A50] ${allLayoutSpan}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(items, idx)}
                  aria-label={`View photograph: ${item.title}`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7EFE0]"
                >
                  <div
                    className={`relative w-full overflow-hidden border border-[#A68B70]/30 ${
                      isPosterPrint ? 'bg-[#E9DAC0]' : 'bg-[#38291F]/10'
                    } ${heightClass}`}
                  >
                    <VintageImage
                      src={item.image}
                      alt={item.alt}
                      vintage={!isPosterPrint}
                      className={`h-full w-full ${
                        isPosterPrint ? 'object-contain p-1.5' : 'object-cover'
                      } group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>
                  <figcaption className="mt-3.5 px-0.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#777653] tabular-nums">
                      <span>
                        {item.figureNumber}
                        <span className="mx-2 text-[#B18A50]" aria-hidden="true">
                          ·
                        </span>
                        {item.yearTag}
                      </span>
                      <span className={`text-[#581F2B] opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${lang === 'km' ? 'font-khmer' : ''}`}>
                        {t.openPlate}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#38291F] group-hover:text-[#581F2B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#38291F]/75">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        <KhmerOrnament tone="gold" className="mt-16 opacity-80" />
      </div>
    </section>
  );
}
