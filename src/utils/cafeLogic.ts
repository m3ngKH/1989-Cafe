import type { GalleryCategory, GalleryItem, MenuCategory, MenuItem } from '../data/cafeData';

export const KHR_PER_USD = 4000;

export function usdToKhr(usd: number, rate: number = KHR_PER_USD): number {
  const safeUsd = Number.isFinite(usd) && usd >= 0 ? usd : 0;
  return Math.round((safeUsd * rate) / 100) * 100;
}

export function formatUsd(amount: number): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return `$${safeAmount.toFixed(2)}`;
}

export function formatKhr(amount: number): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : 0;
  return `${safeAmount.toLocaleString('en-US')}៛`;
}

export function filterMenuItems(items: MenuItem[], category: MenuCategory): MenuItem[] {
  return items.filter((item) => item.category === category);
}

export function filterGalleryItems(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function stepLightboxIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  const normalized = ((current + delta) % total + total) % total;
  return normalized;
}

export interface InquiryInput {
  name: string;
  contact: string;
  partySize: string;
  preferredTime: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryInput, string>>;
}

export function validateInquiry(input: InquiryInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryInput, string>> = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please share your name so we can greet you properly.';
  }

  const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const looksLikePhone = /^[+\d\s()-]{7,}$/.test(contact);
  if (!looksLikeEmail && !looksLikePhone) {
    errors.contact = 'Enter a valid email address or phone number.';
  }

  if (message.length > 0 && message.length < 6) {
    errors.message = 'Please add a few more words to your note, or leave it blank.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface CafeOpenStatus {
  isOpen: boolean;
  labelEn: string;
  labelKm: string;
  localTimeText: string;
}

/** Daily hours in Siem Reap (Asia/Phnom_Penh, UTC+7): 7:00 AM – 7:00 PM. */
export const CAFE_OPEN_MINUTES = 7 * 60;
export const CAFE_CLOSE_MINUTES = 19 * 60;

export function getCafeOpenStatus(now: Date = new Date()): CafeOpenStatus {
  // Siem Reap uses Indochina Time (UTC+7) year-round with no DST.
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const cambodiaDate = new Date(utcMs + 7 * 3600000);
  const hour = cambodiaDate.getHours();
  const minute = cambodiaDate.getMinutes();
  const totalMinutes = hour * 60 + minute;

  const isOpen = totalMinutes >= CAFE_OPEN_MINUTES && totalMinutes < CAFE_CLOSE_MINUTES;

  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const paddedMin = String(minute).padStart(2, '0');
  const localTimeText = `${displayHour}:${paddedMin} ${suffix}`;

  return {
    isOpen,
    labelEn: isOpen ? 'Open Now · Until 7:00 PM' : 'Closed · Opens 7:00 AM',
    labelKm: isOpen ? 'កំពុងបើក · ដល់ ៧:០០ ល្ងាច' : 'បិទហើយ · បើកម៉ោង ៧:០០ ព្រឹក',
    localTimeText,
  };
}

export type OrderQuantities = Record<string, number>;

export interface OrderSummaryLine {
  item: MenuItem;
  quantity: number;
  lineUsd: number;
  lineKhr: number;
}

export interface OrderSummary {
  lines: OrderSummaryLine[];
  totalCount: number;
  totalUsd: number;
  totalKhr: number;
}

export function incrementOrderItem(order: OrderQuantities, itemId: string): OrderQuantities {
  const current = order[itemId] ?? 0;
  return { ...order, [itemId]: current + 1 };
}

export function decrementOrderItem(order: OrderQuantities, itemId: string): OrderQuantities {
  const current = order[itemId] ?? 0;
  if (current <= 1) {
    const next = { ...order };
    delete next[itemId];
    return next;
  }
  return { ...order, [itemId]: current - 1 };
}

export function getOrderSummary(items: MenuItem[], order: OrderQuantities): OrderSummary {
  const lines: OrderSummaryLine[] = [];
  let totalCount = 0;
  let totalUsd = 0;
  let totalKhr = 0;

  for (const item of items) {
    const quantity = order[item.id] ?? 0;
    if (quantity <= 0) continue;
    const unitKhr = item.priceKhr ?? usdToKhr(item.priceUsd);
    const lineUsd = item.priceUsd * quantity;
    const lineKhr = unitKhr * quantity;
    lines.push({ item, quantity, lineUsd, lineKhr });
    totalCount += quantity;
    totalUsd += lineUsd;
    totalKhr += lineKhr;
  }

  return { lines, totalCount, totalUsd, totalKhr };
}

export type DrinkTemp = 'iced' | 'hot';
export type DrinkSweetness = '0%' | '25%' | '50%' | '75%' | '100%';

export interface OrderItemPreference {
  temp?: DrinkTemp;
  sweetness?: DrinkSweetness;
}

export type OrderPreferences = Record<string, OrderItemPreference>;

export interface PreferenceLabels {
  iced: string;
  hot: string;
  '0%': string;
  '25%': string;
  '50%': string;
  '75%': string;
  '100%': string;
}

const DEFAULT_PREF_LABELS: PreferenceLabels = {
  iced: 'Iced',
  hot: 'Hot',
  '0%': '0%',
  '25%': '25%',
  '50%': '50%',
  '75%': '75%',
  '100%': '100%',
};

export function isCustomizableDrink(item: MenuItem): boolean {
  if (item.category === 'coffee' || item.category === 'specials') {
    return true;
  }
  return item.category === 'signatures' && item.id !== 'sig-khmer-desserts';
}

export function toggleOrderTemp(
  prefs: OrderPreferences,
  itemId: string,
  temp: DrinkTemp
): OrderPreferences {
  const current = prefs[itemId] ?? {};
  const nextTemp = current.temp === temp ? undefined : temp;
  const updated: OrderItemPreference = { ...current, temp: nextTemp };
  if (!updated.temp) delete updated.temp;
  if (!updated.sweetness) delete updated.sweetness;
  const next = { ...prefs };
  if (Object.keys(updated).length === 0) {
    delete next[itemId];
  } else {
    next[itemId] = updated;
  }
  return next;
}

export function toggleOrderSweetness(
  prefs: OrderPreferences,
  itemId: string,
  sweetness: DrinkSweetness
): OrderPreferences {
  const current = prefs[itemId] ?? {};
  const nextSweetness = current.sweetness === sweetness ? undefined : sweetness;
  const updated: OrderItemPreference = { ...current, sweetness: nextSweetness };
  if (!updated.temp) delete updated.temp;
  if (!updated.sweetness) delete updated.sweetness;
  const next = { ...prefs };
  if (Object.keys(updated).length === 0) {
    delete next[itemId];
  } else {
    next[itemId] = updated;
  }
  return next;
}

export function pruneOrderPreferences(
  prefs: OrderPreferences,
  order: OrderQuantities
): OrderPreferences {
  const next: OrderPreferences = {};
  for (const [itemId, pref] of Object.entries(prefs)) {
    if ((order[itemId] ?? 0) > 0 && (pref.temp || pref.sweetness)) {
      next[itemId] = pref;
    }
  }
  return next;
}

export function formatOrderMessage(
  summary: OrderSummary,
  header: string,
  prefs?: OrderPreferences,
  prefLabels: PreferenceLabels = DEFAULT_PREF_LABELS
): string {
  if (summary.lines.length === 0) return '';
  const body = summary.lines
    .map((line) => {
      const pref = prefs?.[line.item.id];
      const tags: string[] = [];
      if (pref?.temp && prefLabels[pref.temp]) tags.push(prefLabels[pref.temp]);
      if (pref?.sweetness && prefLabels[pref.sweetness]) tags.push(prefLabels[pref.sweetness]);
      const tagText = tags.length > 0 ? ` [${tags.join(' · ')}]` : '';
      return `• ${line.quantity}× ${line.item.name}${tagText} (${formatUsd(line.lineUsd)} / ${formatKhr(line.lineKhr)})`;
    })
    .join('\n');
  return `${header}\n${body}\nTotal: ${formatUsd(summary.totalUsd)} (${formatKhr(summary.totalKhr)})`;
}

export function buildTelegramShareUrl(orderText: string, pageUrl: string = ''): string {
  const text = orderText.trim();
  if (!text) return '';
  const params = new URLSearchParams();
  if (pageUrl.trim()) {
    params.set('url', pageUrl.trim());
  }
  params.set('text', text);
  return `https://t.me/share/url?${params.toString()}`;
}

export function getBoardIndexForCategory(category: MenuCategory): number | null {
  switch (category) {
    case 'coffee':
      return 0;
    case 'morning':
      return 1;
    case 'specials':
      return 2;
    default:
      return null;
  }
}

export function shouldShowBackToTop(scrollY: number, threshold: number = 400): boolean {
  return Number.isFinite(scrollY) && scrollY > threshold;
}

export function buildNoteSummaryText(note: InquiryInput): string {
  const parts = [
    '1989 Cafe — Table Note',
    `Name: ${note.name}`,
    `Contact: ${note.contact}`,
    `Table Size: ${note.partySize}`,
    `Preferred Time: ${note.preferredTime}`,
  ];
  if (note.message.trim()) {
    parts.push(`Note:\n${note.message.trim()}`);
  }
  return parts.join('\n');
}

