import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollMotion';

interface HeaderProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'خدمات' },
  { href: '#portfolio', label: 'نمونه‌کارها' },
  { href: '#daxo-prompt', label: 'DAXO Prompt' },
  { href: '#about', label: 'درباره ما' },
  { href: '#contact', label: 'تماس' },
];

export default function Header({ onStartProject }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#070708]/95 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle scroll progress bar at bottom edge of header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-right bg-[#ff5c00]"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 md:h-20 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-display flex items-center gap-2.5 text-2xl font-black tracking-[0.14em] text-[#f5efe8] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          aria-label="DAXO Studio صفحه اصلی"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M3 4.5H11.5C16.75 4.5 21 7.86 21 12C21 16.14 16.75 19.5 11.5 19.5H3V4.5Z"
              stroke="#ff5c00"
              strokeWidth="2.4"
            />
            <path d="M8.5 8.5L15 12L8.5 15.5V8.5Z" fill="#ff5c00" />
          </svg>
          <span>DAXO</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 text-sm font-medium text-[#d9cfc4] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#f5efe8] ${
                item.label === 'DAXO Prompt' ? 'font-display tracking-wide' : ''
              }`}
              dir={item.label === 'DAXO Prompt' ? 'ltr' : undefined}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-right scale-x-0 bg-[#ff5c00] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden min-h-10 cursor-pointer items-center justify-center rounded-lg bg-[#ff5c00] px-5 py-2 text-sm font-bold text-[#070708] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#ff782b] active:scale-[0.98] md:inline-flex"
          >
            شروع همکاری
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-[#121216] text-[#f5efe8] transition-colors hover:border-[#ff5c00]/60 md:hidden"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-[#070708] px-6 py-8 md:hidden">
          <nav aria-label="منوی موبایل" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className={`flex min-h-14 items-center justify-between text-lg font-semibold text-[#f5efe8] transition-colors hover:text-[#ff5c00] ${
                  item.label === 'DAXO Prompt' ? 'font-display' : ''
                }`}
              >
                <span dir={item.label === 'DAXO Prompt' ? 'ltr' : undefined}>
                  {item.label}
                </span>
                <span className="text-xs text-[#9a9188]" aria-hidden="true">
                  ←
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-lg bg-[#ff5c00] px-6 py-3 text-base font-bold text-[#070708] transition-colors hover:bg-[#ff782b]"
            >
              شروع همکاری
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
