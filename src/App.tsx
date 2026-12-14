/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NAV_ITEMS, PAGE_SEO, PageId } from './data/hotelData';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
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
  const [selectedRoomForEnquiry, setSelectedRoomForEnquiry] = useState<string>('');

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
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnquireRoom = useCallback(
    (roomName: string) => {
      setSelectedRoomForEnquiry(roomName);
      navigateTo('contact');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-snow-50 text-slate-800">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-pine-900 focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === 'rooms' && <RoomsPage onEnquireRoom={handleEnquireRoom} />}
        {currentPage === 'activities' && <ActivitiesPage onNavigate={navigateTo} />}
        {currentPage === 'facilities' && <FacilitiesPage onNavigate={navigateTo} />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'contact' && (
          <ContactPage initialRoomPreference={selectedRoomForEnquiry} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
