import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { shouldShowBackToTop } from '../utils/cafeLogic';

interface BackToTopButtonProps {
  label: string;
}

export function BackToTopButton({ label }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(shouldShowBackToTop(window.scrollY));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 left-5 z-40 inline-flex h-11 w-11 items-center justify-center border border-[#B18A50] bg-[#3E151E]/95 text-[#DFC28C] shadow-[0_12px_30px_-8px_rgba(35,18,21,0.55)] backdrop-blur-[2px] transition-all duration-300 hover:bg-[#581F2B] hover:text-[#F7EFE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A50] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2} />
    </button>
  );
}
