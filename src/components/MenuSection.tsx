import { useMemo, useState } from 'react';
import { Expand, Minus, Plus } from 'lucide-react';
import {
  MENU_ITEMS,
  MENU_TABS,
  ORIGINAL_MENU_BOARDS,
  type MenuCategory,
  type MenuItem,
  type OriginalMenuBoard,
} from '../data/cafeData';
import type { Language, Translations } from '../data/translations';
import {
  filterMenuItems,
  formatKhr,
  formatUsd,
  getBoardIndexForCategory,
  usdToKhr,
  type OrderQuantities,
} from '../utils/cafeLogic';
import { KhmerOrnament } from './KhmerOrnament';
import { VintageImage } from './VintageImage';

interface MenuSectionProps {
  onOpenBoard: (boards: OriginalMenuBoard[], index: number) => void;
  onOpenDrinks: (items: MenuItem[], index: number) => void;
  lang: Language;
  t: Translations['menu'];
  order: OrderQuantities;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

interface OrderControlProps {
  item: MenuItem;
  quantity: number;
  addLabel: string;
  lang: Language;
  compact?: boolean;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

function OrderControl({
  item,
  quantity,
  addLabel,
  lang,
  compact = false,
  onIncrement,
  onDecrement,
}: OrderControlProps) {
  if (quantity > 0) {
    return (
      <div className="inline-flex items-center border border-[#581F2B] bg-[#F7EFE0] shrink-0">
        <button
          type="button"
          onClick={() => onDecrement(item.id)}
          aria-label={`Remove one ${item.name}`}
          className={`inline-flex items-center justify-center text-[#581F2B] transition-colors hover:bg-[#581F2B] hover:text-[#F7EFE0] ${
            compact ? 'h-7 w-7' : 'h-8 w-8'
          }`}
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[1.75rem] text-center text-xs font-semibold text-[#38291F] tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onIncrement(item.id)}
          aria-label={`Add one more ${item.name}`}
          className={`inline-flex items-center justify-center text-[#581F2B] transition-colors hover:bg-[#581F2B] hover:text-[#F7EFE0] ${
            compact ? 'h-7 w-7' : 'h-8 w-8'
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onIncrement(item.id)}
      aria-label={`Add ${item.name} to order`}
      className={`inline-flex items-center gap-1.5 border border-[#A68B70]/75 px-3 py-1.5 text-xs font-medium text-[#581F2B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#581F2B] hover:bg-[#581F2B] hover:text-[#F7EFE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
        lang === 'km' ? 'font-khmer' : ''
      }`}
    >
      <Plus className="h-3 w-3" />
      {addLabel}
    </button>
  );
}

export function MenuSection({
  onOpenBoard,
  onOpenDrinks,
  lang,
  t,
  order,
  onIncrement,
  onDecrement,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('signatures');
  const [showRiel, setShowRiel] = useState(false);

  const visibleItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, activeCategory),
    [activeCategory]
  );

  const activeTabMeta = MENU_TABS.find((tab) => tab.id === activeCategory);
  const matchingBoardIndex = getBoardIndexForCategory(activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="paper-texture relative py-20 sm:py-28 lg:py-32 border-b border-[#A68B70]/35"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="reveal-section mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#777653] font-medium">
            <span className={lang === 'km' ? 'font-khmer tracking-normal' : ''}>{t.eyebrow}</span>
            <span className="mx-2.5 text-[#B18A50]" aria-hidden="true">
              ·
            </span>
            <span className="font-khmer text-[#581F2B]">បញ្ជីមុខម្ហូប &amp; ភេសជ្ជៈ</span>
          </p>
          <h2
            id="menu-heading"
            className={`mt-4 text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-tight text-[#581F2B] ${
              lang === 'km' ? 'font-khmer leading-[1.35]' : 'font-display'
            }`}
            style={{ textWrap: 'balance' }}
          >
            {t.heading}
          </h2>
          <KhmerOrnament tone="gold" className="my-6" />
          <p
            className={`mx-auto max-w-2xl text-base leading-relaxed text-[#38291F]/85 ${
              lang === 'km' ? 'font-khmer' : ''
            }`}
          >
            {t.intro}
          </p>
        </div>

        {/* Category tabs + USD/KHR currency toggle */}
        <div className="reveal-section mt-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 border-y border-[#A68B70]/45 py-3">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-1"
          >
            {MENU_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`menu-panel-${tab.id}`}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
                    lang === 'km' ? 'font-khmer tracking-normal' : ''
                  } ${
                    selected
                      ? 'bg-[#581F2B] text-[#F7EFE0] border border-[#581F2B]'
                      : 'text-[#38291F]/80 border border-transparent hover:border-[#A68B70]/60 hover:text-[#581F2B]'
                  }`}
                >
                  {t.tabs[tab.id]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center lg:justify-end gap-3">
            <span
              className={`text-xs tracking-[0.12em] text-[#777653] ${
                lang === 'km' ? 'font-khmer tracking-normal' : ''
              }`}
            >
              {t.currencyLabel}
            </span>
            <div className="inline-flex border border-[#A68B70]/60 bg-[#F2E6CE]/70">
              <button
                type="button"
                aria-pressed={!showRiel}
                onClick={() => setShowRiel(false)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  !showRiel
                    ? 'bg-[#38291F] text-[#F2E6CE]'
                    : 'text-[#38291F]/80 hover:text-[#581F2B]'
                }`}
              >
                USD
              </button>
              <button
                type="button"
                aria-pressed={showRiel}
                onClick={() => setShowRiel(true)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  showRiel
                    ? 'bg-[#38291F] text-[#F2E6CE]'
                    : 'text-[#38291F]/80 hover:text-[#581F2B]'
                }`}
              >
                USD &amp; ៛
              </button>
            </div>
          </div>
        </div>

        {/* Active menu panel */}
        <div
          id={`menu-panel-${activeCategory}`}
          role="tabpanel"
          aria-label={t.tabs[activeCategory]}
          className="mt-10"
        >
          {activeCategory === 'signatures' ? (
            <div className="flex flex-wrap justify-center gap-7 lg:gap-8">
              {visibleItems.map((item) => {
                const khr = item.priceKhr ?? usdToKhr(item.priceUsd);
                const qty = order[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="group flex w-full md:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.334rem)] flex-col bg-[#F2E6CE] border border-[#A68B70]/45 shadow-[0_8px_24px_-16px_rgba(56,41,31,0.35)] transition-colors duration-200 hover:border-[#B18A50]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#A68B70]/35 bg-[#E5D3B3]">
                      {item.image && (
                        <VintageImage
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          vintage={false}
                          className="h-full w-full object-cover group-hover:scale-[1.03]"
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-xs tracking-[0.16em] text-[#777653] tabular-nums">
                          No. {item.figureNumber}
                        </span>
                        <div className="text-right tabular-nums">
                          <span className="font-display text-xl font-semibold text-[#581F2B]">
                            {formatUsd(item.priceUsd)}
                          </span>
                          {showRiel && (
                            <span className="ml-2 text-xs text-[#777653]">
                              / {formatKhr(khr)}
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold text-[#38291F] leading-snug">
                        {item.name}
                      </h3>
                      {item.khmerName && (
                        <p className="mt-0.5 font-khmer text-xs text-[#581F2B]/80">
                          {item.khmerName}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#38291F]/82 flex-1">
                        {item.description}
                      </p>

                      <div className="mt-5 border-t border-[#A68B70]/30 pt-3 flex flex-col gap-2.5">
                        <span className="text-xs leading-relaxed text-[#777653]">{item.notes}</span>
                        <div className="flex items-center justify-between gap-3">
                          {item.servedNote ? (
                            <span className="text-[11px] italic text-[#A68B70]">
                              {item.servedNote}
                            </span>
                          ) : (
                            <span />
                          )}
                          <OrderControl
                            item={item}
                            quantity={qty}
                            addLabel={t.addToOrder}
                            lang={lang}
                            compact
                            onIncrement={onIncrement}
                            onDecrement={onDecrement}
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#F2E6CE] border border-[#A68B70]/55 p-6 sm:p-10 shadow-[0_10px_28px_-20px_rgba(56,41,31,0.38)]">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#581F2B]/25 pb-5">
                <div>
                  <h3
                    className={`text-2xl sm:text-3xl font-semibold text-[#581F2B] ${
                      lang === 'km' ? 'font-khmer' : 'font-display'
                    }`}
                  >
                    {t.tabs[activeCategory]}
                  </h3>
                  <p className="mt-1 font-khmer text-sm text-[#777653]">
                    {activeTabMeta?.khmerLabel}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <p
                    className={`text-xs text-[#38291F]/70 ${
                      lang === 'km' ? 'font-khmer' : 'italic'
                    }`}
                  >
                    {activeCategory === 'morning'
                      ? t.morningHoursNote
                      : activeCategory === 'coffee'
                        ? t.coffeeNote
                        : t.specialsNote}
                  </p>
                  {matchingBoardIndex !== null && (
                    <button
                      type="button"
                      onClick={() => onOpenBoard(ORIGINAL_MENU_BOARDS, matchingBoardIndex)}
                      className={`inline-flex items-center justify-center gap-1.5 border border-[#581F2B]/55 bg-[#F7EFE0] px-3 py-1.5 text-xs font-medium text-[#581F2B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#581F2B] hover:text-[#F7EFE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
                        lang === 'km' ? 'font-khmer' : ''
                      }`}
                    >
                      <Expand className="h-3.5 w-3.5" />
                      {t.viewOriginalBoard}
                    </button>
                  )}
                </div>
              </div>

              {activeCategory === 'coffee' ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {visibleItems.map((item, idx) => {
                    const khr = item.priceKhr ?? usdToKhr(item.priceUsd);
                    const qty = order[item.id] ?? 0;
                    return (
                      <article
                        key={item.id}
                        className="group flex flex-col bg-[#F7EFE0] border border-[#A68B70]/45 shadow-[0_8px_22px_-16px_rgba(56,41,31,0.35)] transition-colors duration-200 hover:border-[#B18A50]"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenDrinks(visibleItems, idx)}
                          aria-label={`${t.viewFullSize}: ${item.name}`}
                          className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#A68B70]/35 bg-[#E5D3B3] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#581F2B]"
                        >
                          {item.image && (
                            <VintageImage
                              src={item.image}
                              alt={item.imageAlt ?? item.name}
                              vintage={false}
                              className="h-full w-full object-cover group-hover:scale-[1.03]"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className="absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center border border-[#B18A50]/65 bg-[#3E151E]/85 text-[#F2E6CE] opacity-85 transition-all group-hover:opacity-100 group-hover:bg-[#B18A50] group-hover:text-[#38291F]"
                          >
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </button>

                        <div className="flex flex-1 flex-col p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs tracking-[0.14em] text-[#777653] tabular-nums">
                              No. {item.figureNumber}
                            </span>
                            <div className="text-right tabular-nums">
                              <span className="font-display text-lg font-semibold text-[#581F2B]">
                                {formatUsd(item.priceUsd)}
                              </span>
                              {showRiel && (
                                <span className="ml-1.5 text-[11px] text-[#777653]">
                                  / {formatKhr(khr)}
                                </span>
                              )}
                            </div>
                          </div>

                          <h4 className="mt-1.5 font-display text-lg font-semibold text-[#38291F] leading-snug">
                            {item.name}
                          </h4>
                          {item.khmerName && (
                            <p className="mt-0.5 font-khmer text-xs text-[#581F2B]/80">
                              {item.khmerName}
                            </p>
                          )}
                          <p className="mt-2 text-xs leading-relaxed text-[#38291F]/80 flex-1">
                            {item.description}
                          </p>
                          <div className="mt-3 flex flex-col gap-2 border-t border-[#A68B70]/30 pt-2.5">
                            <span className="text-[11px] leading-snug text-[#777653]">
                              {item.notes.split('·').slice(1).join('·').trim() || item.notes}
                            </span>
                            <div className="flex justify-end">
                              <OrderControl
                                item={item}
                                quantity={qty}
                                addLabel={t.addToOrder}
                                lang={lang}
                                compact
                                onIncrement={onIncrement}
                                onDecrement={onDecrement}
                              />
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                  {visibleItems.map((item) => {
                    const khr = item.priceKhr ?? usdToKhr(item.priceUsd);
                    const qty = order[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col border-b border-[#A68B70]/30 pb-5"
                      >
                        <div className="flex items-baseline gap-3">
                          <h4 className="font-display text-lg font-semibold text-[#38291F] shrink-0">
                            {item.name}
                          </h4>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-[#A68B70]/70 mb-1"
                          />
                          <div className="text-right tabular-nums shrink-0">
                            <span className="font-display text-lg font-semibold text-[#581F2B]">
                              {formatUsd(item.priceUsd)}
                            </span>
                            {showRiel && (
                              <span className="ml-2.5 text-xs font-normal text-[#777653]">
                                {formatKhr(khr)}
                              </span>
                            )}
                          </div>
                        </div>
                        {item.khmerName && (
                          <p className="mt-0.5 font-khmer text-xs text-[#581F2B]/80">
                            {item.khmerName}
                          </p>
                        )}
                        <p className="mt-2 text-sm leading-relaxed text-[#38291F]/80">
                          {item.description}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between gap-3">
                          <p className="text-xs leading-relaxed text-[#777653] min-w-0 flex-1">
                            {item.notes}
                          </p>
                          <OrderControl
                            item={item}
                            quantity={qty}
                            addLabel={t.addToOrder}
                            lang={lang}
                            compact
                            onIncrement={onIncrement}
                            onDecrement={onDecrement}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Original In-Café Menu Boards Archive */}
        <div className="reveal-section mt-16 border-t border-[#A68B70]/45 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p
                className={`text-xs tracking-[0.18em] text-[#777653] ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                }`}
              >
                {t.archiveEyebrow}
              </p>
              <h3
                className={`mt-1.5 text-2xl font-semibold text-[#38291F] ${
                  lang === 'km' ? 'font-khmer' : 'font-display'
                }`}
              >
                {t.archiveHeading}
              </h3>
            </div>
            <p className={`text-sm text-[#38291F]/70 ${lang === 'km' ? 'font-khmer' : 'italic'}`}>
              {t.archiveHint}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORIGINAL_MENU_BOARDS.map((board, index) => (
              <button
                key={board.id}
                type="button"
                onClick={() => onOpenBoard(ORIGINAL_MENU_BOARDS, index)}
                className="group text-left bg-[#F2E6CE] border border-[#A68B70]/50 p-3 transition-colors duration-200 hover:border-[#581F2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B]"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border border-[#A68B70]/30 ${
                    board.id === 'board-coffee' ? 'bg-[#E9DAC0]' : 'bg-[#38291F]/10'
                  }`}
                >
                  <VintageImage
                    src={board.image}
                    alt={board.alt}
                    vintage={false}
                    className={`h-full w-full ${
                      board.id === 'board-coffee' ? 'object-contain p-1.5' : 'object-cover'
                    } group-hover:scale-[1.03] transition-transform duration-500`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center bg-[#3E151E]/85 text-[#F2E6CE] border border-[#B18A50]/60 transition-colors group-hover:bg-[#B18A50] group-hover:text-[#38291F]"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
                <p className="mt-3 font-display text-base font-semibold text-[#38291F] group-hover:text-[#581F2B]">
                  {board.title}
                </p>
                <p className="mt-0.5 text-xs text-[#777653]">{board.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
