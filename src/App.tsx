import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { AtmosphereSection } from './components/AtmosphereSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OrderTray } from './components/OrderTray';
import { BackToTopButton } from './components/BackToTopButton';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import {
  MENU_ITEMS,
  type GalleryItem,
  type MenuItem,
  type OriginalMenuBoard,
} from './data/cafeData';
import { TRANSLATIONS, type Language } from './data/translations';
import {
  decrementOrderItem,
  formatKhr,
  formatUsd,
  getCafeOpenStatus,
  getOrderSummary,
  incrementOrderItem,
  pruneOrderPreferences,
  toggleOrderSweetness,
  toggleOrderTemp,
  usdToKhr,
  type DrinkSweetness,
  type DrinkTemp,
  type OrderPreferences,
  type OrderQuantities,
} from './utils/cafeLogic';

const SECTION_IDS = ['home', 'menu', 'story', 'gallery', 'contact'] as const;
const LANG_KEY = '1989cafe_lang';
const ORDER_KEY = '1989cafe_order';
const ORDER_PREFS_KEY = '1989cafe_order_prefs';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'km' ? 'km' : 'en';
    } catch {
      return 'en';
    }
  });
  const [order, setOrder] = useState<OrderQuantities>(() => {
    try {
      const saved = localStorage.getItem(ORDER_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as OrderQuantities;
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [orderPrefs, setOrderPrefs] = useState<OrderPreferences>(() => {
    try {
      const saved = localStorage.getItem(ORDER_PREFS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as OrderPreferences;
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return {};
  });
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [openStatus, setOpenStatus] = useState(() => getCafeOpenStatus());
  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number;
  } | null>(null);

  const t = TRANSLATIONS[lang];

  // Persist language choice and update html lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Persist order request items and drink preferences locally
  useEffect(() => {
    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      localStorage.setItem(ORDER_PREFS_KEY, JSON.stringify(orderPrefs));
    } catch {
      // Ignore storage errors
    }
  }, [order, orderPrefs]);

  // Keep Siem Reap open/closed status fresh every minute
  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getCafeOpenStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  // Track which primary section is active based on viewport scroll position
  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  // Subtle fade-in reveal as sections enter the viewport
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-section'));
    if (elements.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    elements.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const orderSummary = useMemo(() => getOrderSummary(MENU_ITEMS, order), [order]);

  const handleIncrement = useCallback((itemId: string) => {
    setOrder((prev) => incrementOrderItem(prev, itemId));
  }, []);

  const handleDecrement = useCallback((itemId: string) => {
    setOrder((prev) => {
      const next = decrementOrderItem(prev, itemId);
      setOrderPrefs((prevPrefs) => pruneOrderPreferences(prevPrefs, next));
      return next;
    });
  }, []);

  const handleToggleTemp = useCallback((itemId: string, temp: DrinkTemp) => {
    setOrderPrefs((prev) => toggleOrderTemp(prev, itemId, temp));
  }, []);

  const handleToggleSweetness = useCallback((itemId: string, sweetness: DrinkSweetness) => {
    setOrderPrefs((prev) => toggleOrderSweetness(prev, itemId, sweetness));
  }, []);

  const handleClearOrder = useCallback(() => {
    setOrder({});
    setOrderPrefs({});
  }, []);

  const handleAttachOrderToNote = useCallback((messageText: string) => {
    setPrefilledMessage(messageText);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleConsumedPrefill = useCallback(() => {
    setPrefilledMessage('');
  }, []);

  const handleOpenGallery = useCallback((items: GalleryItem[], index: number) => {
    setLightboxState({
      slides: items.map((item) => ({
        image: item.image,
        alt: item.alt,
        title: item.title,
        caption: item.caption,
        meta: `${item.figureNumber} · ${item.yearTag}`,
      })),
      index,
    });
  }, []);

  const handleOpenBoards = useCallback((boards: OriginalMenuBoard[], index: number) => {
    setLightboxState({
      slides: boards.map((board) => ({
        image: board.image,
        alt: board.alt,
        title: board.title,
        caption: board.subtitle,
        meta: 'Original Menu Archive',
      })),
      index,
    });
  }, []);

  const handleOpenDrinks = useCallback((items: MenuItem[], index: number) => {
    const withImages = items.filter((item) => Boolean(item.image));
    const clickedItem = items[index];
    const resolvedIndex = Math.max(
      0,
      withImages.findIndex((item) => item.id === clickedItem?.id)
    );
    setLightboxState({
      slides: withImages.map((item) => {
        const khr = item.priceKhr ?? usdToKhr(item.priceUsd);
        return {
          image: item.image!,
          alt: item.imageAlt ?? item.name,
          title: item.name,
          caption: item.description,
          meta: `${formatUsd(item.priceUsd)} / ${formatKhr(khr)}`,
        };
      }),
      index: resolvedIndex,
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2E6CE] text-[#38291F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#581F2B] focus:text-[#F2E6CE] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar activeSection={activeSection} lang={lang} t={t.nav} onChangeLang={setLang} />

      <main id="main-content">
        <Hero lang={lang} t={t.hero} openStatus={openStatus} />
        <MenuSection
          onOpenBoard={handleOpenBoards}
          onOpenDrinks={handleOpenDrinks}
          lang={lang}
          t={t.menu}
          order={order}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
        <StorySection lang={lang} t={t.story} />
        <AtmosphereSection lang={lang} t={t.atmosphere} />
        <GallerySection onSelectPhoto={handleOpenGallery} lang={lang} t={t.gallery} />
        <ContactSection
          lang={lang}
          t={t.contact}
          openStatus={openStatus}
          prefilledMessage={prefilledMessage}
          onConsumedPrefill={handleConsumedPrefill}
        />
      </main>

      <Footer lang={lang} navT={t.nav} t={t.footer} />

      <BackToTopButton label={t.footer.backToTop} />

      <OrderTray
        summary={orderSummary}
        prefs={orderPrefs}
        lang={lang}
        t={t.order}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onToggleTemp={handleToggleTemp}
        onToggleSweetness={handleToggleSweetness}
        onClear={handleClearOrder}
        onAttachToNote={handleAttachOrderToNote}
      />

      {lightboxState && (
        <LightboxModal
          slides={lightboxState.slides}
          activeIndex={lightboxState.index}
          onChangeIndex={(nextIndex) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
