import { useState } from 'react';
import { Check, Coffee, Mountain, UtensilsCrossed, Wine } from 'lucide-react';
import { DINING_VENUES } from '../data/hotelData';
import { DirectBookingActions } from '../components/DirectBookingActions';
import { SafeImage } from '../components/SafeImage';

const VENUE_ICONS: Record<string, typeof UtensilsCrossed> = {
  'gazal-restaurant': UtensilsCrossed,
  'the-bar': Wine,
  'rooftop-cafe': Mountain,
};

interface DiningPageProps {
  onOpenWhatsAppPanel: (message?: string) => void;
  onOpenBookingEnquiry: () => void;
}

export function DiningPage({ onOpenWhatsAppPanel, onOpenBookingEnquiry }: DiningPageProps) {
  const [activePhotoByVenue, setActivePhotoByVenue] = useState<Record<string, number>>({});

  const featuredVenue = DINING_VENUES.find((venue) => venue.image);
  const editorialVenues = DINING_VENUES.filter((venue) => !venue.image);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Culinary Experiences · Span Inn &amp; Suites by Alivaa
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Dining
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Savour locally sourced multi-cuisine dining at The Gazal Restaurant, unwind over
            cocktails at The Bar, or enjoy snow-capped views from our Roof Top Cafe.
          </p>
        </div>
      </section>

      {/* Venues Showcase */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {featuredVenue && (() => {
            const Icon = VENUE_ICONS[featuredVenue.id] ?? Coffee;
            const photos = featuredVenue.photos ?? [];
            const activeIdx = activePhotoByVenue[featuredVenue.id] ?? 0;
            const activePhoto = photos[activeIdx];
            const displaySrc = activePhoto ? activePhoto.src : featuredVenue.image!;
            const displayAlt = activePhoto ? activePhoto.alt : featuredVenue.imageAlt ?? featuredVenue.name;

            return (
              <article className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col bg-snow-50">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={displaySrc}
                      alt={displayAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {photos.length > 1 && (
                    <div
                      className="px-4 py-3 bg-snow-50 border-t border-slate-200 flex items-center gap-2.5 overflow-x-auto"
                      role="group"
                      aria-label={`Select photo for ${featuredVenue.name}`}
                    >
                      {photos.map((photo, idx) => {
                        const isSelected = idx === activeIdx;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() =>
                              setActivePhotoByVenue((prev) => ({
                                ...prev,
                                [featuredVenue.id]: idx,
                              }))
                            }
                            aria-pressed={isSelected}
                            className={`flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-lg border text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-white border-pine-900 text-pine-950 shadow-xs'
                                : 'bg-white/70 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="w-11 h-8 rounded bg-slate-100 object-contain shrink-0"
                            />
                            <span className="whitespace-nowrap">{photo.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-2.5 text-pine-800">
                    <Icon className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                    <p className="text-xs font-medium">{featuredVenue.subtitle}</p>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                    {featuredVenue.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {featuredVenue.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {featuredVenue.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check
                          className="w-4 h-4 text-pine-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })()}

          {editorialVenues.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {editorialVenues.map((venue) => {
                const Icon = VENUE_ICONS[venue.id] ?? Coffee;
                return (
                  <article
                    key={venue.id}
                    className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5 text-pine-800">
                        <Icon className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                        <p className="text-xs font-medium">{venue.subtitle}</p>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                        {venue.name}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {venue.description}
                      </p>
                      <ul className="space-y-2 pt-2 border-t border-slate-100">
                        {venue.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                            <Check
                              className="w-4 h-4 text-pine-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* In-Room Dining & Table Reservations Call Banner */}
          <div className="rounded-xl bg-pine-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-serif text-2xl font-semibold text-white">
                In-Room Dining &amp; Special Celebrations
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                From relaxed in-room dining to exclusive rooftop candlelight dinners, speak with our
                team by phone or WhatsApp to arrange dietary preferences or special occasions.
              </p>
            </div>
            <DirectBookingActions
              variant="saffron"
              compact
              showPaymentNote
              onOpenWhatsAppPanel={onOpenWhatsAppPanel}
              onCheckAvailability={onOpenBookingEnquiry}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
