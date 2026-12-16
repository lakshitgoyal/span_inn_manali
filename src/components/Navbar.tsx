import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { buildWhatsAppHref, CONTACT_INFO, NAV_ITEMS, PageId } from '../data/hotelData';
import { WhatsAppBrandIcon } from './BrandIcons';
import { HotelLogo } from './HotelLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenWhatsAppPanel: (message?: string) => void;
}

export function Navbar({ currentPage, onNavigate, onOpenWhatsAppPanel }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappHref = buildWhatsAppHref();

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Hotel Logo & Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="shrink-0 hover:opacity-90 transition-opacity"
        >
          <HotelLogo placement="header" />
        </a>

        {/* Zone 2: Clean single-line 9-link navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[13px] 2xl:text-sm font-medium"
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

        {/* Zone 3: Call Now & WhatsApp + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CONTACT_INFO.phonePrimaryHref}
            title={`Call ${CONTACT_INFO.phonePrimary} / ${CONTACT_INFO.phoneSecondary}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Phone className="w-3.5 h-3.5 text-saffron-100 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
            <span className="hidden 2xl:inline text-saffron-100 tabular-nums border-l border-white/20 pl-1.5">
              {CONTACT_INFO.phonePrimary}
            </span>
          </a>

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <WhatsAppBrandIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenWhatsAppPanel()}
              aria-label="WhatsApp reservations"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-[13px] font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              <WhatsAppBrandIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-snow-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 shadow-lg max-h-[82vh] overflow-y-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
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
          <div className="mt-4 pt-4 border-t border-slate-200 space-y-3 px-3">
            <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-pine-950 tabular-nums">
              <a
                href={CONTACT_INFO.phonePrimaryHref}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-pine-900 text-white"
              >
                <Phone className="w-4 h-4 text-saffron-100 shrink-0" aria-hidden="true" />
                <span>Call Now: {CONTACT_INFO.phonePrimary}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneSecondaryHref}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-pine-950"
              >
                <Phone className="w-4 h-4 text-saffron-600 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneSecondary}</span>
              </a>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1F7A4C] text-white"
                >
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenWhatsAppPanel();
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1F7A4C] text-white cursor-pointer"
                >
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Completed by phone or WhatsApp · {CONTACT_INFO.paymentNote}.
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
