export type Language = 'en' | 'km';

export interface Translations {
  nav: {
    home: string;
    menu: string;
    story: string;
    gallery: string;
    contact: string;
    visitUs: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    exploreMenu: string;
    ourStory: string;
    hoursLine: string;
    kitchenLine: string;
    craftLine: string;
  };
  menu: {
    eyebrow: string;
    heading: string;
    intro: string;
    currencyLabel: string;
    tabs: {
      signatures: string;
      coffee: string;
      morning: string;
      specials: string;
    };
    morningHoursNote: string;
    coffeeNote: string;
    specialsNote: string;
    addToOrder: string;
    viewFullSize: string;
    viewOriginalBoard: string;
    archiveEyebrow: string;
    archiveHeading: string;
    archiveHint: string;
  };
  order: {
    itemsLabel: string;
    itemLabel: string;
    drawerTitle: string;
    drawerSubtitle: string;
    totalLabel: string;
    attachToNote: string;
    sendTelegram: string;
    callCafe: string;
    messageFacebook: string;
    copiedForFacebook: string;
    copyOrder: string;
    copied: string;
    clear: string;
    close: string;
    empty: string;
    requestHeader: string;
    sweetnessLevel: string;
    prefs: {
      iced: string;
      hot: string;
      '0%': string;
      '25%': string;
      '50%': string;
      '75%': string;
      '100%': string;
    };
  };
  story: {
    eyebrow: string;
    heading: string;
    intro: string;
    heritageEra: string;
    cambodianRoots: string;
    firstPour: string;
    honestPricing: string;
  };
  atmosphere: {
    quote: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    intro: string;
    openPlate: string;
    filters: {
      all: string;
      interior: string;
      courtyard: string;
      heritage: string;
    };
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    addressTitle: string;
    hoursTitle: string;
    phoneTitle: string;
    followUs: string;
    openMaps: string;
    tableNoteEyebrow: string;
    tableNoteHeading: string;
    tableNoteIntro: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    partyLabel: string;
    timeLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    localHint: string;
    sendNote: string;
    thankYouPrefix: string;
    recordedCopy: string;
    copyNote: string;
    copied: string;
    callCafe: string;
    emailNote: string;
    openTelegram: string;
    sendAnother: string;
    lastSavedBadge: string;
    guestOptions: string[];
    timeOptions: string[];
  };
  footer: {
    quote: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      menu: 'Menu',
      story: 'Our Story',
      gallery: 'Gallery',
      contact: 'Contact',
      visitUs: 'Visit Us',
    },
    hero: {
      headline: 'A Taste of Cambodia, Since Another Time.',
      subtitle: 'Step into the charm of 1989, where every cup tells a story.',
      exploreMenu: 'Explore Our Menu',
      ourStory: 'Our Story',
      hoursLine: 'Open Daily, 7:00 AM – 7:00 PM',
      kitchenLine: 'Morning Kitchen All Day',
      craftLine: 'Local Coffee & Heritage Tea',
    },
    menu: {
      eyebrow: 'Signature Menu',
      heading: 'From Our Counter & Morning Kitchen',
      intro:
        'Every cup is brewed to order using Cambodian beans and fragrant local tea leaves, paired with traditional Khmer desserts and classic Siem Reap breakfast plates.',
      currencyLabel: 'Currency:',
      tabs: {
        signatures: 'House Signatures',
        coffee: 'Coffee & Non-Coffee',
        morning: 'Morning Kitchen',
        specials: 'Special Drinks',
      },
      morningHoursNote: 'Served daily from 7:00 AM until 7:00 PM',
      coffeeNote: 'Inspired by our vintage printed coffee menu (4,000៛ = $1.00)',
      specialsNote: 'House seasonal creations featured at our counter',
      addToOrder: 'Add to Order',
      viewFullSize: 'View full size',
      viewOriginalBoard: 'View Original Board',
      archiveEyebrow: 'Printed Archive',
      archiveHeading: 'Original 1989 Cafe Menu Boards',
      archiveHint: 'Select any board to view it full size.',
    },
    order: {
      itemsLabel: 'items',
      itemLabel: 'item',
      drawerTitle: 'Your Table / Pickup Request',
      drawerSubtitle: 'Send this order via Telegram, call the café, or copy it to paste on Facebook.',
      totalLabel: 'Estimated Total',
      attachToNote: 'Attach to Table Note',
      sendTelegram: 'Send on Telegram',
      callCafe: 'Call Café',
      messageFacebook: 'Facebook',
      copiedForFacebook: 'Order copied — paste it into your Facebook message.',
      copyOrder: 'Copy Order',
      copied: 'Copied',
      clear: 'Clear',
      close: 'Close',
      empty: 'No items selected yet.',
      requestHeader: 'Order request for 1989 Cafe:',
      sweetnessLevel: 'Sweetness Level',
      prefs: {
        iced: 'Iced',
        hot: 'Hot',
        '0%': '0%',
        '25%': '25%',
        '50%': '50%',
        '75%': '75%',
        '100%': '100%',
      },
    },
    story: {
      eyebrow: 'Our Story',
      heading: 'Pages from a Cambodian Memory Book',
      intro:
        'Rooted in the unhurried warmth of late-1980s Cambodia, 1989 Cafe preserves the sights, timber textures, and quiet hospitality of old town street cafés—reimagined beneath the palms of Siem Reap.',
      heritageEra: 'Heritage Era',
      cambodianRoots: 'Cambodian Roots',
      firstPour: 'First Pour Daily',
      honestPricing: 'Honest Local Pricing',
    },
    atmosphere: {
      quote: '“Some places are more than just cafés. They are memories that never fade.”',
    },
    gallery: {
      eyebrow: 'Photo Gallery',
      heading: 'A Window Into Our Room & Courtyard',
      intro:
        'Quiet corners, louvered timber shutters, hand-woven lamps, and late-afternoon shadows across the garden tiles of 1989 Cafe.',
      openPlate: 'Open plate',
      filters: {
        all: 'All Plates',
        interior: 'Café Interior',
        courtyard: 'Palm Courtyard',
        heritage: 'Heritage Details',
      },
    },
    contact: {
      eyebrow: 'Contact & Location',
      heading: 'Find Us Beneath the Palms in Siem Reap',
      intro:
        'Drop in for slow morning coffee, gather with old friends around the wooden benches, or call ahead if you would like us to save a shaded corner table.',
      addressTitle: 'Café Address',
      hoursTitle: 'Opening Hours',
      phoneTitle: 'Telephone & Mail',
      followUs: 'Follow Us:',
      openMaps: 'Open in Google Maps',
      tableNoteEyebrow: 'Table Note',
      tableNoteHeading: 'Hold a Table or Send Us a Note',
      tableNoteIntro:
        'Planning a quiet morning gathering, family coffee, or afternoon visit? Leave a short note and our hosts will prepare a wooden table under the shutters.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Sokha Chan',
      contactLabel: 'Phone or Email',
      contactPlaceholder: '+855 12 345 678 or email',
      partyLabel: 'Table Size',
      timeLabel: 'Preferred Time',
      messageLabel: 'Optional Note',
      messagePlaceholder:
        'A shaded courtyard bench, less sugar iced coffee, or anything we should know...',
      localHint: 'Saved locally on this device with one-tap call, email, or copy options.',
      sendNote: 'Save Table Note',
      thankYouPrefix: 'Thank you,',
      recordedCopy:
        'Your note has been saved on this device. Copy it, email us, or give the café a quick call to confirm your table.',
      copyNote: 'Copy Note',
      copied: 'Copied',
      callCafe: 'Call Café',
      emailNote: 'Email Note',
      openTelegram: 'Open Telegram',
      sendAnother: 'Write Another Note',
      lastSavedBadge: 'Saved on this device',
      guestOptions: ['1 Guest', '2 Guests', '3–4 Guests', '5–8 Guests'],
      timeOptions: [
        'Morning (7:00 AM – 10:30 AM)',
        'Midday (10:30 AM – 3:00 PM)',
        'Golden Hour (3:00 PM – 7:00 PM)',
      ],
    },
    footer: {
      quote:
        '“May every slow morning bring the scent of dark roasted coffee, cool breeze through wooden shutters, and good company that stays long after the cup is empty.”',
      backToTop: 'Back to top',
    },
  },
  km: {
    nav: {
      home: 'ទំព័រដើម',
      menu: 'ម៉ឺនុយ',
      story: 'រឿងរ៉ាវរបស់យើង',
      gallery: 'រូបភាព',
      contact: 'ទំនាក់ទំនង',
      visitUs: 'មកលេងហាង',
    },
    hero: {
      headline: 'រសជាតិកម្ពុជា ពីអតីតកាលដ៏កក់ក្តៅ',
      subtitle: 'ឈានជើងចូលទៅក្នុងបរិយាកាសឆ្នាំ ១៩៨៩ ដែលគ្រប់ពែងកាហ្វេសុទ្ធតែមានរឿងរ៉ាវ។',
      exploreMenu: 'មើលម៉ឺនុយរបស់យើង',
      ourStory: 'រឿងរ៉ាវរបស់យើង',
      hoursLine: 'បើករាល់ថ្ងៃ ៧:០០ ព្រឹក – ៧:០០ ល្ងាច',
      kitchenLine: 'អាហារពេលព្រឹកពេញមួយថ្ងៃ',
      craftLine: 'កាហ្វេខ្មែរ & តែបុរាណ',
    },
    menu: {
      eyebrow: 'ម៉ឺនុយពិសេស',
      heading: 'ពីបារកាហ្វេ & ផ្ទះបាយពេលព្រឹក',
      intro:
        'គ្រប់ពែងត្រូវបានឆុងថ្មីៗដោយគ្រាប់កាហ្វេកម្ពុជា និងស្លឹកតែក្រអូប រួមជាមួយបង្អែមខ្មែរបុរាណ និងម្ហូបអាហារពេលព្រឹកបែបសៀមរាប។',
      currencyLabel: 'រូបិយប័ណ្ណ៖',
      tabs: {
        signatures: 'មុខពិសេស',
        coffee: 'កាហ្វេ & ភេសជ្ជៈ',
        morning: 'អាហារពេលព្រឹក',
        specials: 'ភេសជ្ជៈពិសេស',
      },
      morningHoursNote: 'បម្រើរាល់ថ្ងៃ ចាប់ពីម៉ោង ៧:០០ ព្រឹក ដល់ ៧:០០ ល្ងាច',
      coffeeNote: 'យោងតាមផ្ទាំងម៉ឺនុយកាហ្វេបុរាណរបស់ហាង (4,000៛ = $1.00)',
      specialsNote: 'ភេសជ្ជៈពិសេសប្រចាំហាង',
      addToOrder: 'បន្ថែមក្នុងបញ្ជី',
      viewFullSize: 'មើលទំហំពេញ',
      viewOriginalBoard: 'មើលផ្ទាំងម៉ឺនុយដើម',
      archiveEyebrow: 'ផ្ទាំងម៉ឺនុយដើម',
      archiveHeading: 'ផ្ទាំងម៉ឺនុយ 1989 Cafe',
      archiveHint: 'ចុចលើផ្ទាំងណាមួយ ដើម្បីមើលទំហំពេញ។',
    },
    order: {
      itemsLabel: 'មុខ',
      itemLabel: 'មុខ',
      drawerTitle: 'បញ្ជីកុម្ម៉ង់ / កក់តុ',
      drawerSubtitle: 'ផ្ញើបញ្ជីនេះតាម Telegram ហៅទូរស័ព្ទមកហាង ឬចម្លងផ្ញើលើ Facebook។',
      totalLabel: 'តម្លៃសរុបប៉ាន់ស្មាន',
      attachToNote: 'ភ្ជាប់ទៅកំណត់ត្រាកក់តុ',
      sendTelegram: 'ផ្ញើតាម Telegram',
      callCafe: 'ហៅទូរស័ព្ទ',
      messageFacebook: 'Facebook',
      copiedForFacebook: 'បានចម្លងបញ្ជី — បិទភ្ជាប់ក្នុងសារ Facebook របស់អ្នក។',
      copyOrder: 'ចម្លងបញ្ជី',
      copied: 'បានចម្លង',
      clear: 'លុបទាំងអស់',
      close: 'បិទ',
      empty: 'មិនទាន់មានមុខភេសជ្ជៈ ឬម្ហូបនៅឡើយទេ។',
      requestHeader: 'បញ្ជីកុម្ម៉ង់នៅ 1989 Cafe៖',
      sweetnessLevel: 'កម្រិតផ្អែម',
      prefs: {
        iced: 'ទឹកកក',
        hot: 'ក្តៅ',
        '0%': '0%',
        '25%': '25%',
        '50%': '50%',
        '75%': '75%',
        '100%': '100%',
      },
    },
    story: {
      eyebrow: 'រឿងរ៉ាវរបស់យើង',
      heading: 'ទំព័រសៀវភៅអនុស្សាវរីយ៍កម្ពុជា',
      intro:
        'ដោយរក្សាបាននូវភាពកក់ក្តៅនៃទសវត្សរ៍ឆ្នាំ ១៩៨៩ 1989 Cafe ថែរក្សាសោភ័ណភាពឈើ ពន្លឺធម្មជាតិ និងបដិសណ្ឋារកិច្ចដ៏សាមញ្ញនៅខេត្តសៀមរាប។',
      heritageEra: 'សម័យអនុស្សាវរីយ៍',
      cambodianRoots: 'ឫសគល់កម្ពុជា',
      firstPour: 'បើកឆុងដំបូងរាល់ថ្ងៃ',
      honestPricing: 'តម្លៃសមរម្យក្នុងស្រុក',
    },
    atmosphere: {
      quote: '«កន្លែងខ្លះមិនត្រឹមតែជាហាងកាហ្វេប៉ុណ្ណោះទេ ប៉ុន្តែជាអនុស្សាវរីយ៍ដែលមិនចេះរសាយ។»',
    },
    gallery: {
      eyebrow: 'រូបភាពអនុស្សាវរីយ៍',
      heading: 'ជ្រុងស្ងប់ស្ងាត់ និងសួនត្នោតរបស់យើង',
      intro:
        'ជ្រុងអង្គុយដ៏កក់ក្តៅ បង្អួចឈើ ចង្កៀងផ្តៅ និងពន្លឺថ្ងៃពេលរសៀលនៅក្នុង 1989 Cafe។',
      openPlate: 'មើលរូបភាព',
      filters: {
        all: 'ទាំងអស់',
        interior: 'ផ្នែកខាងក្នុង',
        courtyard: 'សួនខាងក្រៅ',
        heritage: 'ព័ត៌មានលម្អិតបុរាណ',
      },
    },
    contact: {
      eyebrow: 'ទំនាក់ទំនង & ទីតាំង',
      heading: 'មកជួបគ្នានៅក្រោមដើមត្នោត ក្រុងសៀមរាប',
      intro:
        'អញ្ជើញមកពិសាកាហ្វេពេលព្រឹក ជួបជុំមិត្តភក្តិ ឬហៅទូរស័ព្ទមកមុនដើម្បីឲ្យពួកយើងរៀបចំតុទុកជូន។',
      addressTitle: 'អាសយដ្ឋានហាង',
      hoursTitle: 'ម៉ោងបើកទ្វារ',
      phoneTitle: 'ទូរស័ព្ទ & អ៊ីមែល',
      followUs: 'តាមដានពួកយើង៖',
      openMaps: 'បើកក្នុង Google Maps',
      tableNoteEyebrow: 'កំណត់ត្រាកក់តុ',
      tableNoteHeading: 'កក់តុ ឬផ្ញើសារមកកាន់យើង',
      tableNoteIntro:
        'ចង់ជួបជុំគ្រួសារ ឬអង្គុយពិសាកាហ្វេពេលព្រឹក? ទុកកំណត់ត្រាខ្លីមួយ ហើយក្រុមការងារយើងនឹងរៀបចំតុឈើជូន។',
      nameLabel: 'ឈ្មោះរបស់អ្នក',
      namePlaceholder: 'ឧ. សុខា ចាន់',
      contactLabel: 'លេខទូរស័ព្ទ ឬអ៊ីមែល',
      contactPlaceholder: '+855 12 345 678 ឬអ៊ីមែល',
      partyLabel: 'ចំនួនភ្ញៀវ',
      timeLabel: 'ម៉ោងដែលចង់មក',
      messageLabel: 'កំណត់ត្រាបន្ថែម',
      messagePlaceholder: 'តុម្លប់ខាងក្រៅ កាហ្វេផ្អែមតិច ឬសំណូមពរផ្សេងៗ...',
      localHint: 'រក្សាទុកក្នុងឧបករណ៍នេះ ជាមួយជម្រើសហៅទូរស័ព្ទ អ៊ីមែល ឬចម្លងសារ។',
      sendNote: 'រក្សាទុកកំណត់ត្រា',
      thankYouPrefix: 'សូមអរគុណ',
      recordedCopy:
        'កំណត់ត្រារបស់អ្នកត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។ អ្នកអាចចម្លង ផ្ញើអ៊ីមែល ឬហៅទូរស័ព្ទមកកាន់ហាងបាន។',
      copyNote: 'ចម្លងសារ',
      copied: 'បានចម្លង',
      callCafe: 'ហៅទូរស័ព្ទ',
      emailNote: 'ផ្ញើអ៊ីមែល',
      openTelegram: 'បើក Telegram',
      sendAnother: 'សរសេរកំណត់ត្រាថ្មី',
      lastSavedBadge: 'បានរក្សាទុក',
      guestOptions: ['1 Guest', '2 Guests', '3–4 Guests', '5–8 Guests'],
      timeOptions: [
        'Morning (7:00 AM – 10:30 AM)',
        'Midday (10:30 AM – 3:00 PM)',
        'Golden Hour (3:00 PM – 7:00 PM)',
      ],
    },
    footer: {
      quote:
        '«សូមឲ្យរាល់ព្រឹកដ៏ស្ងប់ស្ងាត់នាំមកនូវក្លិនកាហ្វេលីងឈ្ងុយ ខ្យល់ត្រជាក់ឆ្លងកាត់បង្អួចឈើ និងភាពកក់ក្តៅជាមួយមនុស្សជាទីស្រឡាញ់។»',
      backToTop: 'ត្រឡប់ទៅខាងលើ',
    },
  },
};
