/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { FestiveOfferBar } from './components/FestiveOfferBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NAV_ITEMS, PAGE_SEO, PageId } from './data/hotelData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DiningPage } from './pages/DiningPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryFilter, GalleryPage } from './pages/GalleryPage';
import { AvailabilityDraft, HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { RoomsPage } from './pages/RoomsPage';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((item) => item.id));

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() as PageId;
  return VALID_PAGES.has(hash) ? hash : 'home';
}

function setMetaTag(selector: string, attribute: 'content', value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [bookingDraft, setBookingDraft] = useState<AvailabilityDraft | null>(null);
  const [galleryCategory, setGalleryCategory] = useState<GalleryFilter>('All');
  const [whatsAppPanelOpen, setWhatsAppPanelOpen] = useState(false);
  const [whatsAppCustomMessage, setWhatsAppCustomMessage] = useState<string | null>(null);
  const [enquiryFocusTick, setEnquiryFocusTick] = useState(0);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update per-page SEO title, meta description, and Open Graph tags
  useEffect(() => {
    const seo = PAGE_SEO[currentPage];
    document.title = seo.title;
    setMetaTag('meta[name="description"]', 'content', seo.description);
    setMetaTag('meta[property="og:title"]', 'content', seo.ogTitle);
    setMetaTag('meta[property="og:description"]', 'content', seo.ogDescription);
    setMetaTag('meta[name="twitter:title"]', 'content', seo.ogTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', seo.ogDescription);
  }, [currentPage]);

  const navigateTo = useCallback((page: PageId) => {
    if (page === 'gallery') {
      setGalleryCategory('All');
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGallery = useCallback((category: GalleryFilter) => {
    setGalleryCategory(category);
    setCurrentPage('gallery');
    if (window.location.hash !== '#gallery') {
      window.history.pushState(null, '', '#gallery');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBookingEnquiry = useCallback((draft?: AvailabilityDraft) => {
    if (draft) {
      setBookingDraft({ ...draft });
    }
    setCurrentPage('contact');
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
    setEnquiryFocusTick((prev) => prev + 1);
  }, []);

  const handleOpenWhatsAppPanel = useCallback((message?: string) => {
    setWhatsAppCustomMessage(message ?? null);
    setWhatsAppPanelOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-snow-50 text-slate-800">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-pine-900 focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <FestiveOfferBar />

      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
          />
        )}
        {currentPage === 'rooms' && (
          <RoomsPage
            onNavigate={navigateTo}
            onOpenGallery={handleOpenGallery}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
          />
        )}
        {currentPage === 'packages' && (
          <PackagesPage
            onNavigate={navigateTo}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
          />
        )}
        {currentPage === 'dining' && (
          <DiningPage
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
          />
        )}
        {currentPage === 'facilities' && (
          <FacilitiesPage
            onOpenGallery={handleOpenGallery}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
          />
        )}
        {currentPage === 'gallery' && <GalleryPage initialCategory={galleryCategory} />}
        {currentPage === 'policies' && (
          <PoliciesPage
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
            onOpenBookingEnquiry={handleOpenBookingEnquiry}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialDraft={bookingDraft}
            onOpenWhatsAppPanel={handleOpenWhatsAppPanel}
            enquiryFocusTick={enquiryFocusTick}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <FloatingWhatsApp
        panelOpen={whatsAppPanelOpen}
        customMessage={whatsAppCustomMessage}
        onTogglePanel={() => {
          setWhatsAppCustomMessage(null);
          setWhatsAppPanelOpen((prev) => !prev);
        }}
        onClosePanel={() => setWhatsAppPanelOpen(false)}
      />
    </div>
  );
}
