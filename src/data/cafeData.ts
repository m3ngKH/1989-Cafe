export type MenuCategory = 'signatures' | 'coffee' | 'morning' | 'specials';

export type GalleryCategory = 'all' | 'interior' | 'courtyard' | 'heritage';

export interface MenuItem {
  id: string;
  figureNumber: string;
  name: string;
  khmerName?: string;
  category: MenuCategory;
  description: string;
  notes: string;
  priceUsd: number;
  priceKhr?: number;
  image?: string;
  imageAlt?: string;
  servedNote?: string;
}

export interface GalleryItem {
  id: string;
  figureNumber: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: string;
  span: 'wide' | 'tall' | 'standard';
  yearTag: string;
}

export interface StoryChapter {
  index: string;
  khmerNumeral: string;
  year: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  caption: string;
}

export interface OriginalMenuBoard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const CAFE_ASSETS = {
  logo: '/assets/aistudio/photo_1_2026-12-23_21-10-12_432cc3fd.jpg',
  hero: '/assets/aistudio/photo_3_2026-12-23_21-10-12_c5d518d1.jpg',
  atmosphere: '/assets/aistudio/photo_4_2026-12-23_21-10-12_ee71b9b0.jpg',
  storefront: '/assets/aistudio/photo_14_2026-12-23_21-10-12_69d574bf.jpg',
  wallSign: '/assets/aistudio/photo_10_2026-12-23_21-10-12_ca2febd1.jpg',
  barWide: '/assets/aistudio/photo_16_2026-12-23_21-10-12_84469caf.jpg',
  barDirect: '/assets/aistudio/photo_5_2026-12-23_21-10-12_31175c79.jpg',
  doorwayKrama: '/assets/aistudio/photo_6_2026-12-23_21-10-12_f6107abf.jpg',
  awningFront: '/assets/aistudio/photo_9_2026-12-23_21-10-12_607832c4.jpg',
  courtyardGolden: '/assets/aistudio/photo_8_2026-12-23_21-10-12_e07cc017.jpg',
  courtyardDriftwood: '/assets/aistudio/photo_7_2026-12-23_21-10-12_b5ddc2da.jpg',
  courtyardMidday: '/assets/aistudio/photo_18_2026-12-23_21-10-12_0dd03cec.jpg',
  courtyardStreet: '/assets/aistudio/photo_17_2026-12-23_21-10-12_6133a64c.jpg',
  patioShaded: '/assets/aistudio/photo_15_2026-12-23_21-10-12_6b10f62d.jpg',
  menuPosterCoffee: '/assets/aistudio/photo_11_2026-12-23_21-10-12_c374ab67.jpg',
  menuBoardSpecials: '/assets/aistudio/Gemini_Generated_Image_65296ad081684476_a57fe650.jpeg',
  menuBoardMorning: '/assets/aistudio/Gemini_Generated_Image_2efb928b6ff42555_0e7a9412.jpeg',
  drinkEspresso: '/assets/aistudio/1-espresso-HD_1daeaaaf.png',
  drinkAmericano: '/assets/aistudio/2-americano-HD_0d36394c.png',
  drinkCafeLatte: '/assets/aistudio/3-cafe-latte-HD_eec544b7.png',
  drinkCappuccino: '/assets/aistudio/4-cappuccino-HD_e9f40580.png',
  drinkIcedCoffee: '/assets/aistudio/5-iced-coffee-HD_20dbcefe.png',
  drinkMatchaLatte: '/assets/aistudio/6-matcha-latte-HD_0435d481.png',
  drinkChocolate: '/assets/aistudio/7-chocolate-HD_c6d0429e.png',
  drinkStrawberryMilk: '/assets/aistudio/8-strawberry-milk-HD_9e2248de.png',
  sigCambodianIcedCoffee: '/assets/aistudio/9-cambodian-iced-coffee_f417cc3b.png',
  sigTraditionalKhmerTea: '/assets/aistudio/10-traditional-khmer-tea_efdd58b8.png',
  sigIcedMilkCoffee: '/assets/aistudio/11-iced-milk-coffee_c5717236.png',
  sigPalmSugarLatte: '/assets/aistudio/12-palm-sugar-latte_35d9562e.png',
  sigKhmerDessert: '/assets/aistudio/13-khmer-traditional-dessert-v2_27200f2f.png',
} as const;

export const CAFE_INFO = {
  name: '1989 Cafe',
  khmerName: 'កាហ្វេ ១៩៨៩',
  tagline: 'A Taste of Cambodia, Since Another Time.',
  subtitle: 'Step into the charm of 1989, where every cup tells a story.',
  province: 'Siem Reap Province, Cambodia',
  addressLine1: 'Angkor Tree Street, Sangkat Sla Kram',
  addressLine2: 'Siem Reap 17251, Cambodia',
  phone: '+855 (0) 11 924 172',
  phoneHref: 'tel:+85511924172',
  email: 'hello@1989cafekh.com',
  hoursWeekday: 'Daily · 7:00 AM – 7:00 PM',
  hoursKitchen: 'Morning Kitchen · 7:00 AM – 7:00 PM',
  mapsUrl: 'https://maps.app.goo.gl/G8xVbTcfEUA5Lhf5A',
  exchangeRateNote: 'Prices displayed in USD · Local menu also honored in Riel (4,000៛ = $1.00).',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596709132629' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Telegram', href: 'https://t.me/' },
  ],
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    khmerNumeral: '១',
    year: '1989',
    title: 'An Echo of Quiet Mornings',
    body: 'Before glass towers rose along the riverbanks, mornings in Siem Reap began slowly beneath warm plaster eaves. Louvered wooden shutters swung open to catch the breeze, a cloth-sock filter steeped dark Mondulkiri beans, and neighbors lingered over news, rice dishes, and second cups of jasmine tea.',
    image: CAFE_ASSETS.storefront,
    alt: 'Front facade of 1989 Cafe with warm cream plaster, folding wooden shutters, and palm garden',
    caption: 'Plate 01 — The ochre street facade and open folding shutters overlooking our palm terrace.',
  },
  {
    index: '02',
    khmerNumeral: '២',
    year: 'Craft',
    title: 'Hand-Hewn Timber & Patterned Tile',
    body: 'Our room honors the texture of late-1980s Cambodian shophouses: deep burgundy walls brushed with antique gold, hand-sliced timber rounds lining the counter, woven rattan lanterns swaying softly overhead, and classic geometric floor tiles patterned with heritage motifs.',
    image: CAFE_ASSETS.doorwayKrama,
    alt: 'Doorway view of 1989 Cafe showing woven Khmer krama rug, antique landline phone, wooden benches, and patterned tiles',
    caption: 'Plate 02 — Morning light crossing the woven krama mat and vintage telephone desk inside the doorway.',
  },
  {
    index: '03',
    khmerNumeral: '៣',
    year: 'Gathering',
    title: 'A Memory Book Open Every Day',
    body: 'We kept the old landline telephone on the table, the vintage beige desktop computer by the entrance, and painted canvases of stilt villages and Angkor silhouettes on the wall—reminders that a café is best when time slows down enough for a real conversation.',
    image: CAFE_ASSETS.wallSign,
    alt: 'Close-up of the scalloped 1989 Cafe crest and brushed gold script lettering on the deep burgundy wall',
    caption: 'Plate 03 — The scalloped 1989 Cafe crest painted in warm antique gold above our log-slice counter.',
  },
];

export const MENU_TABS: Array<{ id: MenuCategory; label: string; khmerLabel: string }> = [
  { id: 'signatures', label: 'House Signatures', khmerLabel: 'មុខពិសេស' },
  { id: 'coffee', label: 'Coffee & Non-Coffee', khmerLabel: 'កាហ្វេ & ភេសជ្ជៈ' },
  { id: 'morning', label: 'Morning Kitchen', khmerLabel: 'អាហារពេលព្រឹក' },
  { id: 'specials', label: 'Special Drinks', khmerLabel: 'ភេសជ្ជៈពិសេស' },
];

export const MENU_ITEMS: MenuItem[] = [
  // House Signatures (5 featured items)
  {
    id: 'sig-cambodian-iced-coffee',
    figureNumber: '01',
    name: 'Cambodian Iced Coffee',
    khmerName: 'កាហ្វេទឹកកកខ្មែរ',
    category: 'signatures',
    description:
      'Dark-roasted Cambodian robusta slow-dripped in the traditional way and poured over cracked ice for a bold, cocoa-tinted finish.',
    notes: 'Dark roast · Slow drip · Chilled',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.sigCambodianIcedCoffee,
    imageAlt: 'Cambodian Iced Coffee in a clear 1989 Cafe cup over cracked ice against warm parchment background',
    servedNote: 'House classic since our first morning',
  },
  {
    id: 'sig-khmer-tea',
    figureNumber: '02',
    name: 'Traditional Khmer Tea',
    khmerName: 'តែខ្មែរបុរាណ',
    category: 'signatures',
    description:
      'Fragrant loose-leaf green and roasted jasmine tea steeped to golden clarity—served hot in ceramic cups or poured brisk over ice with lemon.',
    notes: 'Jasmine leaf · Honey or lemon · Hot or iced',
    priceUsd: 1.25,
    priceKhr: 5000,
    image: CAFE_ASSETS.sigTraditionalKhmerTea,
    imageAlt: 'Amber Traditional Khmer Tea over ice in a clear 1989 Cafe cup against warm parchment background',
    servedNote: 'Refilled warmly by the pot',
  },
  {
    id: 'sig-iced-milk-coffee',
    figureNumber: '03',
    name: 'Iced Milk Coffee',
    khmerName: 'កាហ្វេទឹកដោះគោទឹកកក',
    category: 'signatures',
    description:
      'Velvety sweetened condensed milk layered beneath robust espresso and tall ice—the unmistakable afternoon ritual of old town shophouses.',
    notes: 'Condensed milk · Bold robusta · Smooth',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.sigIcedMilkCoffee,
    imageAlt: 'Creamy Iced Milk Coffee in a clear 1989 Cafe cup against warm parchment background',
    servedNote: 'Adjust sweetness to your liking',
  },
  {
    id: 'sig-palm-sugar-latte',
    figureNumber: '04',
    name: 'Palm Sugar Latte',
    khmerName: 'ឡាតេស្ករត្នោត',
    category: 'signatures',
    description:
      'Double espresso softened with steamed milk and smoky caramel Kampong Speu palm sugar harvested from towering sugar palms.',
    notes: 'Palm sugar · Double espresso · Silky milk',
    priceUsd: 2.0,
    priceKhr: 8000,
    image: CAFE_ASSETS.sigPalmSugarLatte,
    imageAlt: 'Layered iced Palm Sugar Latte with caramel palm sugar base in a clear 1989 Cafe cup',
    servedNote: 'Inspired by Cambodian village harvests',
  },
  {
    id: 'sig-khmer-desserts',
    figureNumber: '05',
    name: 'Khmer Traditional Desserts',
    khmerName: 'បង្អែមខ្មែរបុរាណ',
    category: 'signatures',
    description:
      'Small daily batches of warm coconut-milk classics, sticky rice with ripe mango, and gently steamed banana and pandan cakes.',
    notes: 'Coconut cream · Pandan · Seasonal fruit',
    priceUsd: 2.25,
    priceKhr: 9000,
    image: CAFE_ASSETS.sigKhmerDessert,
    imageAlt: 'Traditional Khmer sticky rice dessert cut open showing sweet golden filling against warm parchment background',
    servedNote: 'Prepared fresh each afternoon',
  },

  // Real Coffee & Non-Coffee Poster Menu (converted from KHR at 4,000៛ = $1.00)
  {
    id: 'cof-espresso',
    figureNumber: '07',
    name: 'Espresso',
    khmerName: 'អេសប្រេសូ',
    category: 'coffee',
    description: 'Single-origin dark extraction served crisp over ice or steaming in a small porcelain cup.',
    notes: '4000៛ on house board · Strong · Clean finish',
    priceUsd: 1.0,
    priceKhr: 4000,
    image: CAFE_ASSETS.drinkEspresso,
    imageAlt: 'Iced dark Espresso served in a clear 1989 Cafe cup against warm parchment background',
  },
  {
    id: 'cof-americano',
    figureNumber: '08',
    name: 'Americano',
    khmerName: 'អាមេរិកាណូ',
    category: 'coffee',
    description: 'Bright roasted espresso lengthened with chilled filtered water for smooth, lingering warmth.',
    notes: '5000៛ on house board · Balanced · Aromatic',
    priceUsd: 1.25,
    priceKhr: 5000,
    image: CAFE_ASSETS.drinkAmericano,
    imageAlt: 'Iced Americano in a clear 1989 Cafe cup against warm parchment background',
  },
  {
    id: 'cof-cafe-latte',
    figureNumber: '09',
    name: 'Café Latte',
    khmerName: 'កាហ្វេឡាតេ',
    category: 'coffee',
    description: 'Rich espresso poured slowly over chilled fresh milk with delicate crema swirling on top.',
    notes: '7000៛ on house board · Creamy · Mellow',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkCafeLatte,
    imageAlt: 'Layered iced Café Latte in a clear 1989 Cafe cup against warm parchment background',
  },
  {
    id: 'cof-cappuccino',
    figureNumber: '10',
    name: 'Cappuccino',
    khmerName: 'កាពូឈីណូ',
    category: 'coffee',
    description: 'Espresso topped with velvety cold milk foam and a light dusting of roasted cocoa powder.',
    notes: '7000៛ on house board · Foamed milk · Cocoa dust',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkCappuccino,
    imageAlt: 'Iced Cappuccino topped with milk foam and cocoa dust in a 1989 Cafe cup',
  },
  {
    id: 'cof-iced-coffee',
    figureNumber: '11',
    name: 'Iced Coffee',
    khmerName: 'កាហ្វេទឹកកក',
    category: 'coffee',
    description: 'Our signature café-style iced coffee blended lightly sweet for warm Cambodian afternoons.',
    notes: '7000៛ on house board · Sweet · Classic',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkIcedCoffee,
    imageAlt: 'Creamy Iced Coffee in a clear 1989 Cafe cup against warm parchment background',
  },
  {
    id: 'cof-matcha-latte',
    figureNumber: '12',
    name: 'Matcha Latte',
    khmerName: 'ម៉ាត់ឆាឡាតេ',
    category: 'coffee',
    description: 'Whisked emerald green tea poured over cool creamy milk—earthly, gentle, and refreshing.',
    notes: '7000៛ on house board · Non-coffee · Chilled',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkMatchaLatte,
    imageAlt: 'Layered iced Matcha Latte in a clear 1989 Cafe cup against warm parchment background',
  },
  {
    id: 'cof-chocolate',
    figureNumber: '13',
    name: 'Iced Chocolate',
    khmerName: 'សូកូឡាទឹកកក',
    category: 'coffee',
    description: 'Deep bittersweet cocoa swirled with cold milk and ice for a nostalgic afternoon treat.',
    notes: '7000៛ on house board · Non-coffee · Rich cocoa',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkChocolate,
    imageAlt: 'Iced Chocolate swirled with cold milk in a clear 1989 Cafe cup',
  },
  {
    id: 'cof-strawberry-milk',
    figureNumber: '14',
    name: 'Strawberry Milk',
    khmerName: 'ទឹកដោះគោស្ត្របឺរី',
    category: 'coffee',
    description: 'House berry compote folded into silky cold milk—bright, rosy, and softly sweet.',
    notes: '7000៛ on house board · Non-coffee · Fruit milk',
    priceUsd: 1.75,
    priceKhr: 7000,
    image: CAFE_ASSETS.drinkStrawberryMilk,
    imageAlt: 'Iced Strawberry Milk swirled with berry compote in a clear 1989 Cafe cup',
  },

  // Real Khmer Morning Kitchen Board (from framed wooden easel menu photo)
  {
    id: 'morn-grilled-fish-rice',
    figureNumber: '15',
    name: 'Grilled Fish & Mixed Rice',
    khmerName: 'បាយត្រីអាំងចំរុះ',
    category: 'morning',
    description: 'Charcoal-grilled Cambodian river fish served alongside fragrant jasmine rice and pickled vegetables.',
    notes: 'House breakfast board · Savory · Fresh herbs',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-pork-rice',
    figureNumber: '16',
    name: 'Bai Sach Chrouk (Grilled Pork)',
    khmerName: 'បាយសាច់ជ្រូកអាំង',
    category: 'morning',
    description: 'Cambodia’s beloved morning dish: thin-sliced pork marinated with garlic and palm sugar, grilled over embers.',
    notes: 'House breakfast board · Morning favorite',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-beef-rice',
    figureNumber: '17',
    name: 'Grilled Beef & Rice',
    khmerName: 'បាយសាច់គោអាំង',
    category: 'morning',
    description: 'Tender lemongrass-kissed beef skewers served warm with steamed rice, cucumber, and clear broth.',
    notes: 'House breakfast board · Lemongrass · Broth',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-steamed-chicken',
    figureNumber: '18',
    name: 'Steamed Chicken Rice',
    khmerName: 'បាយមាន់ស្ងោរ',
    category: 'morning',
    description: 'Comforting poached chicken resting on aromatic rice with ginger-lime dipping sauce and warm soup.',
    notes: 'House breakfast board · Gentle · Aromatic',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-fried-chicken',
    figureNumber: '19',
    name: 'Fried Chicken Rice',
    khmerName: 'បាយមាន់ចៀន',
    category: 'morning',
    description: 'Golden crisp herb-marinated chicken paired with steamed jasmine rice and house pickled radish.',
    notes: 'House breakfast board · Crisp · Classic',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-kuy-teav',
    figureNumber: '20',
    name: 'Savory Noodle Soup',
    khmerName: 'គុយទាវជប៉ុន',
    category: 'morning',
    description: 'Slow-simmered morning broth poured over delicate noodles, finished with scallions, garlic oil, and lime.',
    notes: 'House breakfast board · Hot broth · Morning bowl',
    priceUsd: 2.0,
    priceKhr: 8000,
  },
  {
    id: 'morn-banh-kanh',
    figureNumber: '21',
    name: 'Banh Kanh Trei (Fish Noodle Soup)',
    khmerName: 'បាញ់កាញ់ត្រី',
    category: 'morning',
    description: 'Thick hand-cut rice noodles bathed in rich Cambodian fish broth topped with cracked pepper and fresh herbs.',
    notes: 'House breakfast board · Traditional · Peppery',
    priceUsd: 2.0,
    priceKhr: 8000,
  },

  // Real Special Drink Board (from counter easel photo)
  {
    id: 'spec-honey-tea',
    figureNumber: '22',
    name: 'Honey Lemon Tea',
    khmerName: 'តែទឹកឃ្មុំក្រូចឆ្មា',
    category: 'specials',
    description: 'Amber-brewed Cambodian tea brightened with golden wildflower honey and a fresh slice of yellow lemon.',
    notes: 'Special Drink Board · Citrus · Refreshing',
    priceUsd: 1.75,
    priceKhr: 7000,
  },
  {
    id: 'spec-coconut-green-tea',
    figureNumber: '23',
    name: 'Coconut Green Tea',
    khmerName: 'តែបៃតងដូង',
    category: 'specials',
    description: 'Layered green tea over silky coconut milk cream crowned with toasted shaved coconut ribbons.',
    notes: 'Special Drink Board · Coconut cream · Layered',
    priceUsd: 1.75,
    priceKhr: 7000,
  },
  {
    id: 'spec-passion-cream',
    figureNumber: '24',
    name: 'Passion Cream',
    khmerName: 'ផាសិនគ្រីម',
    category: 'specials',
    description: 'Tart Cambodian passionfruit swirled under whipped cream foam and fresh crunchy seeds.',
    notes: 'Special Drink Board · Tangy · Cream top',
    priceUsd: 1.75,
    priceKhr: 7000,
  },
  {
    id: 'spec-coconut-coffee',
    figureNumber: '25',
    name: 'Coconut Coffee',
    khmerName: 'កាហ្វេដូង',
    category: 'specials',
    description: 'Robust roasted coffee folded into sweet coconut cream and topped with crisp toasted coconut.',
    notes: 'Special Drink Board · Tropical · Smooth',
    priceUsd: 1.25,
    priceKhr: 5000,
  },
];

export const ORIGINAL_MENU_BOARDS: OriginalMenuBoard[] = [
  {
    id: 'board-coffee',
    title: 'Coffee & Non-Coffee Print',
    subtitle: 'Original 1989 Cafe vintage parchment menu (KHR prices)',
    image: CAFE_ASSETS.menuPosterCoffee,
    alt: 'Original vintage parchment menu poster for 1989 Cafe showing espresso, americano, latte, cappuccino, iced coffee, matcha, chocolate, and strawberry milk',
  },
  {
    id: 'board-morning',
    title: 'Morning Kitchen Board',
    subtitle: 'Daily Khmer rice plates & noodle soups at $2.00 each',
    image: CAFE_ASSETS.menuBoardMorning,
    alt: 'Framed wooden menu easel inside 1989 Cafe listing seven traditional Khmer breakfast dishes in Khmer script at 2.00 dollars each',
  },
  {
    id: 'board-specials',
    title: 'Seasonal Special Drinks',
    subtitle: 'Honey Tea, Coconut Green Tea, Passion Cream & Coconut Coffee',
    image: CAFE_ASSETS.menuBoardSpecials,
    alt: 'Framed counter easel showing 1989 Cafe special drinks with prices in USD',
  },
];

export const GALLERY_FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Plates' },
  { id: 'interior', label: 'Café Interior' },
  { id: 'courtyard', label: 'Palm Courtyard' },
  { id: 'heritage', label: 'Heritage Details' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    figureNumber: 'Fig. 01',
    title: 'Golden Hour Across the Main Room',
    caption: 'Low afternoon sunlight pours through folding wooden shutters, warming the woven rattan pendant lamps and live-edge timber tables.',
    category: 'interior',
    image: CAFE_ASSETS.hero,
    alt: 'Warm golden-hour view inside 1989 Cafe looking out toward the street and palm garden',
    span: 'wide',
    yearTag: 'Main Hall',
  },
  {
    id: 'gal-02',
    figureNumber: 'Fig. 02',
    title: 'The Log-Slice Counter & Baristas',
    caption: 'Our baristas welcome morning guests behind a curved counter clad in cross-cut local timber beneath the deep burgundy wall.',
    category: 'interior',
    image: CAFE_ASSETS.barWide,
    alt: 'Two baristas in 1989 Cafe aprons standing behind the wooden log-slice counter',
    span: 'standard',
    yearTag: 'Coffee Bar',
  },
  {
    id: 'gal-03',
    figureNumber: 'Fig. 03',
    title: 'The Ochre Street Facade',
    caption: 'A quiet cream-ochre shophouse front opening wide to the lane, shaded by palms and a broad canvas umbrella.',
    category: 'courtyard',
    image: CAFE_ASSETS.storefront,
    alt: 'Exterior view of 1989 Cafe storefront with signage and palm trees under a blue sky',
    span: 'standard',
    yearTag: 'Exterior',
  },
  {
    id: 'gal-04',
    figureNumber: 'Fig. 04',
    title: 'Krama Rug & Vintage Telephone',
    caption: 'Step across the hand-woven krama mat beside the doorway where our classic landline rests quietly atop an afternoon magazine.',
    category: 'heritage',
    image: CAFE_ASSETS.doorwayKrama,
    alt: 'Open doorway view showing a woven krama rug, antique telephone on a round log table, and Khmer tile floor',
    span: 'tall',
    yearTag: '1989 Detail',
  },
  {
    id: 'gal-05',
    figureNumber: 'Fig. 05',
    title: 'Cambodian Village Paintings & Shutters',
    caption: 'Painted stilt houses along tranquil waters hang across from tall dark-wood louvered doors and geometric encaustic floor tiles.',
    category: 'interior',
    image: CAFE_ASSETS.atmosphere,
    alt: 'Interior seating room featuring Khmer river village artwork, carved wooden medallion, and woven lanterns',
    span: 'wide',
    yearTag: 'Dining Room',
  },
  {
    id: 'gal-06',
    figureNumber: 'Fig. 06',
    title: 'Palms & Louvered Shutters at Dusk',
    caption: 'Slender betel palms cast crisp diagonal shadows across grass-lined courtyard pavers as evening cools the garden.',
    category: 'courtyard',
    image: CAFE_ASSETS.courtyardGolden,
    alt: 'Palm garden beside dark louvered wooden shutters bathed in late afternoon sunlight',
    span: 'standard',
    yearTag: 'Garden',
  },
  {
    id: 'gal-07',
    figureNumber: 'Fig. 07',
    title: 'Burgundy & Gold Crest',
    caption: 'Our scalloped coffee-bean emblem and brushed gold script lettering anchor the back wall of the roastery bar.',
    category: 'heritage',
    image: CAFE_ASSETS.wallSign,
    alt: '1989 Cafe scalloped logo crest and gold lettering mounted on the burgundy wall',
    span: 'standard',
    yearTag: 'Identity',
  },
  {
    id: 'gal-08',
    figureNumber: 'Fig. 08',
    title: 'Shaded Timber Courtyard',
    caption: 'Raw-edge hardwood benches tuck beside reclaimed wooden shutter fencing beneath dappled shade from overhead branches.',
    category: 'courtyard',
    image: CAFE_ASSETS.patioShaded,
    alt: 'Outdoor courtyard seating with rustic live-edge wood benches and tables beneath tree shadows',
    span: 'standard',
    yearTag: 'Back Patio',
  },
  {
    id: 'gal-09',
    figureNumber: 'Fig. 09',
    title: 'Driftwood Sculpture & String Lights',
    caption: 'A naturally sculpted hardwood centerpiece anchors the stone-grid terrace as warm bulbs begin to glow against the sunset sky.',
    category: 'courtyard',
    image: CAFE_ASSETS.courtyardDriftwood,
    alt: 'Sculpted driftwood centerpiece in the palm-lined stone courtyard at late afternoon',
    span: 'standard',
    yearTag: 'Terrace',
  },
  {
    id: 'gal-10',
    figureNumber: 'Fig. 10',
    title: 'Under the White Awning',
    caption: 'Neighbors gather inside the open-air frame while the vintage beige desktop computer greets passersby like an old family study.',
    category: 'heritage',
    image: CAFE_ASSETS.awningFront,
    alt: 'View beneath the white cafe awning looking inside at guests seated with coffee and the vintage PC display',
    span: 'standard',
    yearTag: 'Street View',
  },
  {
    id: 'gal-11',
    figureNumber: 'Fig. 11',
    title: 'Evening Bar Counter',
    caption: 'Woven bamboo lamps illuminate the wood-grain counter lined with framed house notes and fresh tropical greenery.',
    category: 'interior',
    image: CAFE_ASSETS.barDirect,
    alt: 'Frontal view of the log-clad coffee counter with framed signs, vintage desk items, and rattan hanging lamps',
    span: 'wide',
    yearTag: 'Roastery Bar',
  },
  {
    id: 'gal-12',
    figureNumber: 'Fig. 12',
    title: 'Vintage Parchment Menu Print',
    caption: 'Our illustrated Coffee & Non-Coffee broadsheet drawn in classic engraving style with local Khmer riel prices.',
    category: 'heritage',
    image: CAFE_ASSETS.menuPosterCoffee,
    alt: 'Illustrated vintage parchment coffee and non-coffee menu poster for 1989 Cafe',
    span: 'standard',
    yearTag: 'Print Archive',
  },
];
