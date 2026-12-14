import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, PageId } from '../data/hotelData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-pine-950 whitespace-nowrap shrink-0 hover:text-pine-800 transition-colors"
        >
          Span Inn &amp; Suites
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-pine-950 font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-saffron-600'
                    : 'text-slate-600 hover:text-pine-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Call to Book Action with Phone Number + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Phone className="w-3.5 h-3.5 text-saffron-100 shrink-0" aria-hidden="true" />
            <span>Call to Book</span>
          </a>
          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden xl:inline-block text-xs font-medium text-slate-700 hover:text-pine-900 tabular-nums whitespace-nowrap shrink-0"
          >
            {CONTACT_INFO.phoneShort}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-snow-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                    isActive
                      ? 'bg-pine-50 text-pine-950 font-semibold'
                      : 'text-slate-700 hover:bg-snow-50 hover:text-pine-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-saffron-700">Current</span>
                  )}
                </a>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-1.5 px-3">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine-950 tabular-nums"
            >
              <Phone className="w-4 h-4 text-saffron-600 shrink-0" aria-hidden="true" />
              <span>Call to Book: {CONTACT_INFO.phoneDisplay}</span>
            </a>
            <p className="text-xs text-slate-500">{CONTACT_INFO.paymentNote}.</p>
          </div>
        </nav>
      )}
    </header>
  );
}
