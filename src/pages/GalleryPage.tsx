import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/hotelData';
import { SafeImage } from '../components/SafeImage';

export type GalleryFilter = 'All' | GalleryItem['category'];

const FILTER_OPTIONS: GalleryFilter[] = [
  'All',
  'Exterior',
  'Reception & Lobby',
  'Dining',
  'Deluxe Room',
  'Premier Room',
  'Junior Family Suite',
  'Executive Family Suite',
  'Gym & Recreation',
  'Rooms',
  'Facilities',
  'Activities',
];

interface GalleryPageProps {
  initialCategory?: GalleryFilter;
}

export function GalleryPage({ initialCategory = 'All' }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setLightboxIndex(null);
  }, [initialCategory]);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : activeCategory === 'Rooms'
        ? GALLERY_ITEMS.filter(
            (item) =>
              item.category === 'Rooms' ||
              item.category === 'Deluxe Room' ||
              item.category === 'Premier Room' ||
              item.category === 'Junior Family Suite' ||
              item.category === 'Executive Family Suite'
          )
        : activeCategory === 'Facilities'
          ? GALLERY_ITEMS.filter(
              (item) =>
                item.category === 'Facilities' ||
                item.category === 'Gym & Recreation' ||
                item.category === 'Reception & Lobby' ||
                item.category === 'Dining'
            )
          : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Inside &amp; Around Span Inn &amp; Suites by Alivaa
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Photo Gallery
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Browse real property photographs of our hotel exterior, Reception &amp; Lobby, The Gazal
            Restaurant, all four room and family suite categories, and Gym &amp; Recreation spaces.
          </p>
        </div>
      </section>

      {/* Filter & Responsive Grid */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <p className="text-sm text-slate-600 max-w-2xl">
              Official property photographs are organised under{' '}
              <strong className="font-semibold text-slate-900">Exterior</strong>,{' '}
              <strong className="font-semibold text-slate-900">Reception &amp; Lobby</strong>,{' '}
              <strong className="font-semibold text-slate-900">Dining</strong>,{' '}
              <strong className="font-semibold text-slate-900">Deluxe Room</strong>,{' '}
              <strong className="font-semibold text-slate-900">Premier Room</strong>,{' '}
              <strong className="font-semibold text-slate-900">Junior Family Suite</strong>,{' '}
              <strong className="font-semibold text-slate-900">Executive Family Suite</strong>, and{' '}
              <strong className="font-semibold text-slate-900">Gym &amp; Recreation</strong>. Select
              any image to open the full-size lightbox.
            </p>

            <div
              role="group"
              aria-label="Filter gallery by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-snow-100 rounded-lg self-start xl:self-auto"
            >
              {FILTER_OPTIONS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === category
                      ? 'bg-white text-pine-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open larger view of ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-offset-[-2px]"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    placeholderLabel={item.isClientPhoto ? undefined : 'Placeholder'}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950/60 text-white opacity-90 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="p-5 flex-1 flex flex-col justify-between gap-1.5">
                  <div>
                    <p className="text-xs font-medium text-pine-800">
                      {item.isClientPhoto
                        ? `${item.category} · Client photo`
                        : `${item.category} · Placeholder`}
                    </p>
                    <h2 className="font-serif text-lg font-semibold text-pine-950 mt-1">
                      {item.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-pine-950 rounded-xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <p className="font-serif text-base sm:text-lg font-semibold truncate">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-slate-300 tabular-nums">
                  {lightboxIndex + 1} of {visibleItems.length} ·{' '}
                  {activePhoto.isClientPhoto
                    ? `${activePhoto.category} · Client photo`
                    : `${activePhoto.category} · Placeholder`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-pine-950 text-sm text-slate-200 border-t border-white/10">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
