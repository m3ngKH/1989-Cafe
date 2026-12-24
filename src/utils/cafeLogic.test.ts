import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatKhr,
  formatUsd,
  usdToKhr,
  filterMenuItems,
  filterGalleryItems,
  stepLightboxIndex,
  validateInquiry,
  getCafeOpenStatus,
  incrementOrderItem,
  decrementOrderItem,
  getOrderSummary,
  formatOrderMessage,
  buildTelegramShareUrl,
  getBoardIndexForCategory,
  shouldShowBackToTop,
  isCustomizableDrink,
  toggleOrderTemp,
  toggleOrderSweetness,
  pruneOrderPreferences,
  buildNoteSummaryText,
} from './cafeLogic';
import { MENU_ITEMS, GALLERY_ITEMS } from '../data/cafeData';

test('currency conversion and formatting stay aligned with 1989 Cafe menu board', () => {
  assert.equal(formatUsd(1.75), '$1.75');
  assert.equal(formatUsd(2), '$2.00');
  assert.equal(formatUsd(-3), '$0.00');
  assert.equal(usdToKhr(1.75), 7000);
  assert.equal(usdToKhr(1.25), 5000);
  assert.equal(formatKhr(7000), '7,000៛');
  assert.equal(formatKhr(4000), '4,000៛');
});

test('filterMenuItems returns the exact five signature items and real poster categories', () => {
  const signatures = filterMenuItems(MENU_ITEMS, 'signatures');
  assert.equal(signatures.length, 5);
  assert.equal(signatures.some((item) => item.id === 'sig-homemade-bakery'), false);
  const coffee = filterMenuItems(MENU_ITEMS, 'coffee');
  assert.equal(coffee.length, 8);
  const morning = filterMenuItems(MENU_ITEMS, 'morning');
  assert.equal(morning.length, 7);
  const specials = filterMenuItems(MENU_ITEMS, 'specials');
  assert.equal(specials.length, 4);
});

test('filterGalleryItems returns full set for all and scoped subsets per category', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.equal(all.length, GALLERY_ITEMS.length);
  const interior = filterGalleryItems(GALLERY_ITEMS, 'interior');
  assert.ok(interior.length > 0 && interior.every((item) => item.category === 'interior'));
  const courtyard = filterGalleryItems(GALLERY_ITEMS, 'courtyard');
  assert.ok(courtyard.length > 0 && courtyard.every((item) => item.category === 'courtyard'));
  const heritage = filterGalleryItems(GALLERY_ITEMS, 'heritage');
  assert.ok(heritage.length > 0 && heritage.every((item) => item.category === 'heritage'));
});

test('stepLightboxIndex wraps smoothly in both directions and handles empty arrays', () => {
  assert.equal(stepLightboxIndex(0, -1, 5), 4);
  assert.equal(stepLightboxIndex(4, 1, 5), 0);
  assert.equal(stepLightboxIndex(2, 1, 5), 3);
  assert.equal(stepLightboxIndex(0, 1, 0), 0);
});

test('validateInquiry accepts valid email or phone and flags missing/short fields', () => {
  const bad = validateInquiry({
    name: 'A',
    contact: 'abc',
    partySize: '2 Guests',
    preferredTime: 'Morning',
    message: 'hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.contact);
  assert.ok(bad.errors.message);

  const goodPhone = validateInquiry({
    name: 'Sokha Chan',
    contact: '+855 12 345 678',
    partySize: '4 Guests',
    preferredTime: 'Late Afternoon',
    message: 'A quiet table near the palm shutters, please.',
  });
  assert.equal(goodPhone.valid, true);
  assert.equal(Object.keys(goodPhone.errors).length, 0);

  const goodEmail = validateInquiry({
    name: 'Dara Pich',
    contact: 'dara@example.com',
    partySize: '2 Guests',
    preferredTime: 'Morning',
    message: '',
  });
  assert.equal(goodEmail.valid, true);
});

test('getCafeOpenStatus evaluates Siem Reap UTC+7 hours (7:00 AM to 7:00 PM)', () => {
  // 2026-12-24 00:00 UTC = 07:00 AM Siem Reap (Open)
  const openMorning = getCafeOpenStatus(new Date('2026-12-24T00:00:00Z'));
  assert.equal(openMorning.isOpen, true);
  assert.equal(openMorning.localTimeText, '7:00 AM');
  assert.equal(openMorning.labelEn, 'Open Now · Until 7:00 PM');

  // 2026-12-24 12:00 UTC = 7:00 PM Siem Reap (Closed exactly at closing)
  const closedEvening = getCafeOpenStatus(new Date('2026-12-24T12:00:00Z'));
  assert.equal(closedEvening.isOpen, false);
  assert.equal(closedEvening.localTimeText, '7:00 PM');
  assert.equal(closedEvening.labelEn, 'Closed · Opens 7:00 AM');

  // 2026-12-23 23:30 UTC = 6:30 AM Siem Reap (Closed before opening)
  const closedPreOpen = getCafeOpenStatus(new Date('2026-12-23T23:30:00Z'));
  assert.equal(closedPreOpen.isOpen, false);
  assert.equal(closedPreOpen.localTimeText, '6:30 AM');
  assert.equal(closedPreOpen.labelKm, 'បិទហើយ · បើកម៉ោង ៧:០០ ព្រឹក');
});

test('order tray helpers increment, decrement, summarize, and format message', () => {
  let order = incrementOrderItem({}, 'cof-espresso');
  order = incrementOrderItem(order, 'cof-espresso');
  order = incrementOrderItem(order, 'cof-matcha-latte');
  const summary = getOrderSummary(MENU_ITEMS, order);
  assert.equal(summary.totalCount, 3);
  assert.equal(summary.totalUsd, 3.75);
  assert.equal(summary.totalKhr, 15000);

  const msg = formatOrderMessage(summary, 'Order request for 1989 Cafe:');
  assert.ok(msg.includes('2× Espresso'));
  assert.ok(msg.includes('1× Matcha Latte'));
  assert.ok(msg.includes('$3.75'));

  order = decrementOrderItem(order, 'cof-matcha-latte');
  assert.equal(order['cof-matcha-latte'], undefined);
  assert.equal(getOrderSummary(MENU_ITEMS, order).totalCount, 2);
});

test('buildTelegramShareUrl creates a valid Telegram share link and ignores empty orders', () => {
  assert.equal(buildTelegramShareUrl('   '), '');
  const url = buildTelegramShareUrl('2x Espresso', 'https://example.com');
  assert.ok(url.startsWith('https://t.me/share/url?'));
  assert.ok(url.includes('url=https%3A%2F%2Fexample.com'));
  assert.ok(url.includes('text=2x+Espresso'));
});

test('getBoardIndexForCategory maps menu tabs to their matching original easel board', () => {
  assert.equal(getBoardIndexForCategory('signatures'), null);
  assert.equal(getBoardIndexForCategory('coffee'), 0);
  assert.equal(getBoardIndexForCategory('morning'), 1);
  assert.equal(getBoardIndexForCategory('specials'), 2);
});

test('drink preference helpers toggle, prune, and format into order message', () => {
  const latte = MENU_ITEMS.find((i) => i.id === 'sig-palm-sugar-latte')!;
  const dessert = MENU_ITEMS.find((i) => i.id === 'sig-khmer-desserts')!;
  const breakfast = MENU_ITEMS.find((i) => i.id === 'morn-pork-rice')!;

  assert.equal(isCustomizableDrink(latte), true);
  assert.equal(isCustomizableDrink(dessert), false);
  assert.equal(isCustomizableDrink(breakfast), false);

  let prefs = toggleOrderTemp({}, 'sig-palm-sugar-latte', 'iced');
  prefs = toggleOrderSweetness(prefs, 'sig-palm-sugar-latte', '50%');
  assert.deepEqual(prefs['sig-palm-sugar-latte'], { temp: 'iced', sweetness: '50%' });

  const order = { 'sig-palm-sugar-latte': 1, 'morn-pork-rice': 1 };
  const summary = getOrderSummary(MENU_ITEMS, order);
  const formatted = formatOrderMessage(summary, 'Order:', prefs);
  assert.ok(formatted.includes('1× Palm Sugar Latte [Iced · 50%]'));
  assert.ok(formatted.includes('1× Bai Sach Chrouk (Grilled Pork) ($2.00'));

  // Toggling same chip clears it
  prefs = toggleOrderTemp(prefs, 'sig-palm-sugar-latte', 'iced');
  assert.deepEqual(prefs['sig-palm-sugar-latte'], { sweetness: '50%' });

  // Switching percentage replaces previous value cleanly
  prefs = toggleOrderSweetness(prefs, 'sig-palm-sugar-latte', '0%');
  assert.deepEqual(prefs['sig-palm-sugar-latte'], { sweetness: '0%' });

  // Pruning drops items removed from order
  const pruned = pruneOrderPreferences(prefs, {});
  assert.deepEqual(pruned, {});
});

test('shouldShowBackToTop toggles cleanly past scroll threshold', () => {
  assert.equal(shouldShowBackToTop(0), false);
  assert.equal(shouldShowBackToTop(400), false);
  assert.equal(shouldShowBackToTop(401), true);
  assert.equal(shouldShowBackToTop(1200, 600), true);
  assert.equal(shouldShowBackToTop(Number.NaN), false);
});

test('buildNoteSummaryText formats guest note details cleanly', () => {
  const text = buildNoteSummaryText({
    name: 'Sokha Chan',
    contact: '+855 11 924 172',
    partySize: '2 Guests',
    preferredTime: 'Morning (7:00 AM – 10:30 AM)',
    message: 'Shaded table please',
  });
  assert.ok(text.includes('Sokha Chan'));
  assert.ok(text.includes('2 Guests'));
  assert.ok(text.includes('Shaded table please'));
});

