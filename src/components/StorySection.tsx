import { CAFE_INFO, STORY_CHAPTERS } from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import { KhmerOrnament } from './KhmerOrnament';
import { VintageImage } from './VintageImage';

interface StorySectionProps {
  lang: Language;
  t: Translations['story'];
}

export function StorySection({ lang, t }: StorySectionProps) {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="paper-texture-soft relative py-20 sm:py-28 lg:py-32 border-b border-[#A68B70]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Section header styled like an archival chapter title page */}
        <div className="reveal-section mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#777653] font-medium">
            <span className={lang === 'km' ? 'font-khmer tracking-normal' : ''}>{t.eyebrow}</span>
            <span className="mx-2.5 text-[#B18A50]" aria-hidden="true">
              ·
            </span>
            <span className="font-khmer text-[#581F2B]">រឿងរ៉ាវរបស់យើង</span>
          </p>
          <h2
            id="story-heading"
            className={`mt-4 text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-tight text-[#581F2B] ${
              lang === 'km' ? 'font-khmer leading-[1.35]' : 'font-display'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {t.heading}
          </h2>
          <KhmerOrnament tone="gold" className="my-6" />
          <p
            className={`mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#38291F]/85 ${
              lang === 'km' ? 'font-khmer' : ''
            }`}
          >
            {t.intro}
          </p>
        </div>

        {/* Memory-book chapter spreads */}
        <div className="mt-16 sm:mt-20 space-y-20 lg:space-y-24">
          {STORY_CHAPTERS.map((chapter, idx) => {
            const imageFirstOnDesktop = idx % 2 === 1;
            return (
              <article
                key={chapter.index}
                className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                {/* Archival photograph plate */}
                <figure
                  className={`lg:col-span-7 flex flex-col bg-[#F7EFE0] p-3 sm:p-4 border border-[#A68B70]/45 shadow-[0_10px_30px_-18px_rgba(56,41,31,0.38)] ${
                    imageFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative overflow-hidden aspect-[4/3] w-full bg-[#38291F]/10 border border-[#A68B70]/30">
                    <VintageImage
                      src={chapter.image}
                      alt={chapter.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#A68B70]/25 pt-2.5 text-xs italic text-[#38291F]/75">
                    <span>{chapter.caption}</span>
                    <span className="font-khmer not-italic text-[#581F2B] shrink-0">
                      {chapter.khmerNumeral}
                    </span>
                  </figcaption>
                </figure>

                {/* Narrative memory column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    imageFirstOnDesktop ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-[#777653] tabular-nums">
                    <span className="font-display text-base font-semibold text-[#B18A50]">
                      {chapter.index}.
                    </span>
                    <span>Chapter {chapter.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#38291F] leading-snug">
                    {chapter.title}
                  </h3>

                  <div className="my-5 h-px w-16 bg-[#B18A50]/70" aria-hidden="true" />

                  <p
                    className={`text-base leading-[1.85] text-[#38291F]/88 ${
                      idx === 0 ? 'story-dropcap' : ''
                    }`}
                  >
                    {chapter.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet archival ledger row */}
        <div className="reveal-section mt-20 grid grid-cols-2 lg:grid-cols-4 border-y border-[#A68B70]/50 py-7 gap-y-6 gap-x-8 text-center">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#581F2B] tabular-nums">
              1989
            </p>
            <p className={`mt-1 text-xs tracking-[0.14em] text-[#777653] ${lang === 'km' ? 'font-khmer tracking-normal' : ''}`}>
              {t.heritageEra}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#581F2B]">
              Siem Reap
            </p>
            <p className={`mt-1 text-xs tracking-[0.14em] text-[#777653] ${lang === 'km' ? 'font-khmer tracking-normal' : ''}`}>
              {t.cambodianRoots}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#581F2B] tabular-nums">
              7:00 AM
            </p>
            <p className={`mt-1 text-xs tracking-[0.14em] text-[#777653] ${lang === 'km' ? 'font-khmer tracking-normal' : ''}`}>
              {t.firstPour}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#581F2B] tabular-nums">
              $1.00 – $2.25
            </p>
            <p className={`mt-1 text-xs tracking-[0.14em] text-[#777653] ${lang === 'km' ? 'font-khmer tracking-normal' : ''}`}>
              {t.honestPricing}
            </p>
          </div>
        </div>

        <p className="mt-5 text-center text-xs italic text-[#38291F]/65">
          {CAFE_INFO.exchangeRateNote}
        </p>
      </div>
    </section>
  );
}
