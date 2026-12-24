import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Phone, Plus, Send, ShoppingBag, Trash2, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import {
  buildTelegramShareUrl,
  formatKhr,
  formatOrderMessage,
  formatUsd,
  isCustomizableDrink,
  type DrinkSweetness,
  type DrinkTemp,
  type OrderPreferences,
  type OrderSummary,
} from '../utils/cafeLogic';
import type { Language, Translations } from '../data/translations';

interface OrderTrayProps {
  summary: OrderSummary;
  prefs: OrderPreferences;
  lang: Language;
  t: Translations['order'];
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onToggleTemp: (itemId: string, temp: DrinkTemp) => void;
  onToggleSweetness: (itemId: string, sweetness: DrinkSweetness) => void;
  onClear: () => void;
  onAttachToNote: (messageText: string) => void;
}

export function OrderTray({
  summary,
  prefs,
  lang,
  t,
  onIncrement,
  onDecrement,
  onToggleTemp,
  onToggleSweetness,
  onClear,
  onAttachToNote,
}: OrderTrayProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [facebookCopied, setFacebookCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (summary.totalCount === 0 && !open) {
    return null;
  }

  const orderText = formatOrderMessage(summary, t.requestHeader, prefs, t.prefs);
  const pageUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const telegramUrl = buildTelegramShareUrl(orderText, pageUrl);
  const facebookUrl =
    CAFE_INFO.socials.find((s) => s.label === 'Facebook')?.href ?? 'https://www.facebook.com/';

  const handleCopy = async () => {
    if (!orderText) return;
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts; keep UI calm
    }
  };

  const handleFacebookClick = async () => {
    if (!orderText) return;
    try {
      await navigator.clipboard.writeText(orderText);
      setFacebookCopied(true);
      setTimeout(() => setFacebookCopied(false), 3200);
    } catch {
      // Clipboard unavailable; link still opens Facebook page
    }
  };

  const handleAttach = () => {
    if (!orderText) return;
    onAttachToNote(orderText);
    setOpen(false);
  };

  const itemNoun = summary.totalCount === 1 ? t.itemLabel : t.itemsLabel;

  return (
    <>
      {/* Subtle floating bottom-right tray button (only visible once an item is added) */}
      {summary.totalCount > 0 && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open order request tray (${summary.totalCount} ${itemNoun})`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 border border-[#B18A50] bg-[#3E151E] px-4 py-3 text-[#F7EFE0] shadow-[0_12px_30px_-8px_rgba(35,18,21,0.55)] transition-colors duration-200 hover:bg-[#581F2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50]"
        >
          <ShoppingBag className="h-4 w-4 text-[#DFC28C]" strokeWidth={1.8} />
          <span className={`text-sm font-medium tabular-nums ${lang === 'km' ? 'font-khmer' : ''}`}>
            {summary.totalCount} {itemNoun}
          </span>
          <span aria-hidden="true" className="h-4 w-px bg-[#B18A50]/50" />
          <span className="font-display text-sm font-semibold text-[#DFC28C] tabular-nums">
            {formatUsd(summary.totalUsd)}
          </span>
        </button>
      )}

      {/* Slide-up / side parchment drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1D0E10]/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-tray-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-[#B18A50]/65 bg-[#F2E6CE] text-[#38291F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#A68B70]/45 bg-[#3E151E] px-6 py-5 text-[#F7EFE0]">
              <div>
                <h2
                  id="order-tray-title"
                  className={`text-xl font-semibold ${lang === 'km' ? 'font-khmer' : 'font-display'}`}
                >
                  {t.drawerTitle}
                </h2>
                <p
                  className={`mt-1 text-xs leading-relaxed text-[#DFC28C]/90 ${
                    lang === 'km' ? 'font-khmer' : ''
                  }`}
                >
                  {t.drawerSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#B18A50]/60 text-[#F2E6CE] transition-colors hover:bg-[#B18A50] hover:text-[#38291F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Line items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {summary.lines.length === 0 ? (
                <p
                  className={`py-12 text-center text-sm italic text-[#777653] ${
                    lang === 'km' ? 'font-khmer not-italic' : ''
                  }`}
                >
                  {t.empty}
                </p>
              ) : (
                <ul className="divide-y divide-[#A68B70]/35">
                  {summary.lines.map((line) => {
                    const customizable = isCustomizableDrink(line.item);
                    const itemPref = prefs[line.item.id];
                    const tempOptions: DrinkTemp[] = ['iced', 'hot'];
                    const sweetOptions: DrinkSweetness[] = ['0%', '25%', '50%', '75%', '100%'];
                    return (
                      <li key={line.item.id} className="py-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <p className="font-display text-base font-semibold text-[#38291F] truncate">
                              {line.item.name}
                            </p>
                            {line.item.khmerName && (
                              <p className="font-khmer text-xs text-[#581F2B]/80 truncate">
                                {line.item.khmerName}
                              </p>
                            )}
                            <p className="mt-1 text-xs text-[#777653] tabular-nums">
                              {formatUsd(line.lineUsd)} · {formatKhr(line.lineKhr)}
                            </p>
                          </div>

                          <div className="inline-flex items-center border border-[#A68B70]/65 bg-[#F7EFE0] shrink-0">
                            <button
                              type="button"
                              onClick={() => onDecrement(line.item.id)}
                              aria-label={`Remove one ${line.item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#581F2B] transition-colors hover:bg-[#581F2B] hover:text-[#F7EFE0]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrement(line.item.id)}
                              aria-label={`Add one ${line.item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#581F2B] transition-colors hover:bg-[#581F2B] hover:text-[#F7EFE0]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {customizable && (
                          <div className="mt-3 space-y-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {tempOptions.map((opt) => {
                                const active = itemPref?.temp === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => onToggleTemp(line.item.id, opt)}
                                    className={`border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
                                      lang === 'km' ? 'font-khmer' : ''
                                    } ${
                                      active
                                        ? 'border-[#581F2B] bg-[#581F2B] text-[#F7EFE0]'
                                        : 'border-[#A68B70]/60 bg-[#F7EFE0] text-[#38291F]/80 hover:border-[#581F2B] hover:text-[#581F2B]'
                                    }`}
                                  >
                                    {t.prefs[opt]}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.sweetnessLevel}>
                              <span
                                className={`mr-1 text-[11px] text-[#777653] ${
                                  lang === 'km' ? 'font-khmer' : ''
                                }`}
                              >
                                {t.sweetnessLevel}:
                              </span>
                              {sweetOptions.map((opt) => {
                                const active = itemPref?.sweetness === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => onToggleSweetness(line.item.id, opt)}
                                    className={`border px-2 py-1 text-[11px] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581F2B] ${
                                      active
                                        ? 'border-[#38291F] bg-[#38291F] text-[#F2E6CE]'
                                        : 'border-[#A68B70]/60 bg-[#F7EFE0] text-[#38291F]/80 hover:border-[#38291F] hover:text-[#38291F]'
                                    }`}
                                  >
                                    {t.prefs[opt]}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer totals & actions */}
            <div className="border-t border-[#A68B70]/55 bg-[#F7EFE0] px-6 py-5 space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <span
                  className={`text-xs tracking-[0.14em] text-[#777653] ${
                    lang === 'km' ? 'font-khmer tracking-normal text-sm' : ''
                  }`}
                >
                  {t.totalLabel}
                </span>
                <div className="text-right tabular-nums">
                  <span className="font-display text-2xl font-semibold text-[#581F2B]">
                    {formatUsd(summary.totalUsd)}
                  </span>
                  <span className="ml-2 text-xs text-[#777653]">
                    / {formatKhr(summary.totalKhr)}
                  </span>
                </div>
              </div>

              {/* Attach to Table Note button (commented out while Table Note is disabled)
              <button
                type="button"
                disabled={summary.lines.length === 0}
                onClick={handleAttach}
                className={`w-full border border-[#581F2B] bg-[#581F2B] px-5 py-3 text-sm font-semibold tracking-wide text-[#F7EFE0] transition-colors hover:bg-[#3E151E] disabled:opacity-45 ${
                  lang === 'km' ? 'font-khmer tracking-normal' : ''
                }`}
              >
                {t.attachToNote}
              </button>
              */}

              <a
                href={telegramUrl || '#menu'}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={summary.lines.length === 0}
                onClick={(e) => {
                  if (summary.lines.length === 0) e.preventDefault();
                }}
                className={`inline-flex w-full items-center justify-center gap-2 border border-[#581F2B] bg-[#581F2B] px-5 py-3 text-sm font-semibold tracking-wide text-[#F7EFE0] transition-colors hover:bg-[#3E151E] ${
                  summary.lines.length === 0 ? 'pointer-events-none opacity-45' : ''
                } ${lang === 'km' ? 'font-khmer tracking-normal' : ''}`}
              >
                <Send className="h-4 w-4" />
                {t.sendTelegram}
              </a>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={CAFE_INFO.phoneHref}
                  className={`inline-flex items-center justify-center gap-1.5 border border-[#A68B70] bg-[#F2E6CE] px-2.5 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                    lang === 'km' ? 'font-khmer' : ''
                  }`}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.callCafe}</span>
                </a>

                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleFacebookClick}
                  className={`inline-flex items-center justify-center gap-1.5 border border-[#A68B70] bg-[#F2E6CE] px-2.5 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] ${
                    summary.lines.length === 0 ? 'pointer-events-none opacity-45' : ''
                  } ${lang === 'km' ? 'font-khmer' : ''}`}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.messageFacebook}</span>
                </a>

                <button
                  type="button"
                  disabled={summary.lines.length === 0}
                  onClick={handleCopy}
                  className={`inline-flex items-center justify-center gap-1.5 border border-[#A68B70] bg-[#F2E6CE] px-2.5 py-2.5 text-xs font-semibold text-[#38291F] transition-colors hover:border-[#581F2B] hover:text-[#581F2B] disabled:opacity-45 ${
                    lang === 'km' ? 'font-khmer' : ''
                  }`}
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">{copied ? t.copied : t.copyOrder}</span>
                </button>
              </div>

              {facebookCopied && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-center text-xs text-[#4F613E] ${
                    lang === 'km' ? 'font-khmer' : 'italic'
                  }`}
                >
                  {t.copiedForFacebook}
                </p>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  disabled={summary.lines.length === 0}
                  onClick={() => {
                    onClear();
                    setOpen(false);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-2 py-1 text-xs font-medium text-[#777653] transition-colors hover:text-[#581F2B] disabled:opacity-45 ${
                    lang === 'km' ? 'font-khmer' : ''
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t.clear}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
