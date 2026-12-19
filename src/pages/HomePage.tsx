import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Phone,
  Thermometer,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import {
  buildWhatsAppHref,
  CONTACT_INFO,
  DINING_VENUES,
  HERO_SLIDES,
  IMAGES,
  OFFERS_PACKAGES,
  PageId,
  ROOM_CATEGORIES,
} from '../data/hotelData';
import { WhatsAppBrandIcon } from '../components/BrandIcons';
import { SafeImage } from '../components/SafeImage';

export interface AvailabilityDraft {
  checkIn?: string;
  checkOut?: string;
  adults?: string;
  roomRequirement?: 'Deluxe' | 'Premier' | 'Junior Family Suite' | 'Executive Family Suite' | 'Not sure';
  specialRequests?: string;
}

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookingEnquiry: (draft?: AvailabilityDraft) => void;
  onOpenWhatsAppPanel: (message?: string) => void;
}

export function HomePage({
  onNavigate,
  onOpenBookingEnquiry,
  onOpenWhatsAppPanel,
}: HomePageProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const whatsappHref = buildWhatsAppHref();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div>
      {/* Full-Width Bright Hero Banner — Images Only with Arrows & Sequence Dots */}
      <section
        aria-label="Featured property photography"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative bg-pine-950 overflow-hidden"
      >
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[70vh] lg:min-h-[78vh] w-full overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== slideIndex}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Soft ambient fill for wider screens behind the crisp uncropped photo */}
              <img
                src={slide.src}
                alt=""
                aria-hidden="true"
                className="hidden md:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-55 brightness-110 saturate-125 pointer-events-none"
              />
              <SafeImage
                src={slide.src}
                alt={slide.alt}
                priority={idx === 0}
                className="relative z-[1] w-full h-full object-contain brightness-[1.08] contrast-[1.07] saturate-[1.18]"
              />
            </div>
          ))}

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/30 backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/30 backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Sequence Indicator Dots Below Banner */}
        <div
          className="flex items-center justify-center gap-2 py-3 bg-pine-950 border-b border-white/10"
          role="tablist"
          aria-label="Choose slide"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              aria-label={`View slide ${idx + 1} of ${HERO_SLIDES.length}`}
              onClick={() => setSlideIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? 'w-7 bg-[#D4AF5A]'
                  : 'w-2 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Compact Property Heading Strip Below Banner */}
      <section className="bg-pine-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#E5C272] tracking-wide">
              Span Inn &amp; Suites · National Highway, Manali
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white mt-1">
              Find Your Stay.
            </h1>
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            Where comfort meets the charm of the mountains. 34 centrally heated and
            air-conditioned rooms and suites approximately 11 km from the heart of Manali.
          </p>
        </div>
      </section>

      {/* Check Availability Bar */}
      <section aria-labelledby="check-availability-heading" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              <div>
                <label
                  htmlFor="home-checkin"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                  <span>Check-in Date</span>
                </label>
                <input
                  id="home-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-snow-50 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="home-checkout"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                  <span>Check-out Date</span>
                </label>
                <input
                  id="home-checkout"
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-snow-50 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="home-guests"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                  <span>Adults</span>
                </label>
                <input
                  id="home-guests"
                  type="number"
                  min={1}
                  max={30}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-snow-50 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                id="check-availability-heading"
                type="button"
                onClick={() => onOpenBookingEnquiry({ checkIn, checkOut, adults: guests })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Check Availability</span>
              </button>

              <a
                href={CONTACT_INFO.phonePrimaryHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-saffron-100 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenWhatsAppPanel()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
            <p>
              Standard check-in: {CONTACT_INFO.checkInTime} · Standard check-out:{' '}
              {CONTACT_INFO.checkOutTime} · Bookings completed by phone or WhatsApp —{' '}
              {CONTACT_INFO.paymentNote}.
            </p>
            <p className="font-medium text-pine-900">
              Call:{' '}
              <a href={CONTACT_INFO.phonePrimaryHref} className="hover:underline">
                {CONTACT_INFO.phonePrimary}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Four Room Category Preview Tiles */}
      <section className="py-16 sm:py-24 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-saffron-700 mb-2">
                34 Well-Appointed Accommodations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                Rooms &amp; Family Suites
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>View full room details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOM_CATEGORIES.map((room) => (
              <article
                key={room.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('rooms')}
                  className="aspect-[3/2] w-full overflow-hidden bg-slate-100 text-left cursor-pointer"
                >
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-pine-800">
                      <Maximize2 className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                      <span>{room.size}</span>
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-pine-950">{room.name}</h3>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onNavigate('rooms')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={CONTACT_INFO.phonePrimaryHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Highlight + Year-Round Comfort */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-saffron-700">
                About Span Inn &amp; Suites
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950 leading-tight">
                Where Comfort Meets the Charm of the Mountains
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Situated at an elevation of approximately 4,800 feet along the National Highway,
                Span Inn &amp; Suites offers a peaceful mountain retreat approximately
                11 km from the heart of Manali—a comfortable 15–20-minute drive.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                <div className="flex items-start gap-2.5">
                  <Thermometer
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Year-Round Comfort</p>
                    <p className="text-slate-600">Centrally heated and air-conditioned property.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <UtensilsCrossed
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Three Dining Spaces</p>
                    <p className="text-slate-600">The Gazal Restaurant, The Bar &amp; Roof Top Cafe.</p>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                >
                  <span>Read our full About Us story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="aspect-[3/2] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={IMAGES.clientReception}
                  alt="Span Inn & Suites reception desk with warm timber panelling, backlit counter, and elevator access"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="aspect-[3/2] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={IMAGES.clientLobbyLounge}
                  alt="Span Inn & Suites bright lobby lounge with contemporary seating, framed artwork, and marble flooring"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages & Dining Highlights */}
      <section className="py-16 sm:py-24 bg-snow-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Packages Highlight */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-saffron-700">Packages &amp; Offers</p>
                <h2 className="font-serif text-3xl font-semibold text-pine-950">
                  Couple Getaways &amp; Seasonal Offers
                </h2>
                <div className="divide-y divide-slate-200 pt-1">
                  {OFFERS_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="py-4 first:pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-medium text-pine-800">{pkg.categoryLabel}</p>
                        <h3 className="font-serif text-lg font-semibold text-pine-950">
                          {pkg.title}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">{pkg.duration}</p>
                      </div>
                      <a
                        href={CONTACT_INFO.phonePrimaryHref}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                >
                  <span>View full package inclusions &amp; itineraries</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Dining Highlight */}
            <div className="lg:col-span-5 bg-pine-900 text-white rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-sm font-medium text-saffron-100">Culinary Spaces</p>
                <h2 className="font-serif text-3xl font-semibold text-white">Dining at Span Inn</h2>
                <ul className="space-y-3.5 text-sm text-slate-200">
                  {DINING_VENUES.map((venue) => (
                    <li key={venue.id} className="pb-3.5 border-b border-white/10 last:border-b-0 last:pb-0">
                      <p className="font-serif text-base font-semibold text-white">{venue.name}</p>
                      <p className="text-slate-300 mt-0.5 leading-relaxed">{venue.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('dining')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-100 hover:text-white transition-colors cursor-pointer"
                >
                  <span>Explore Dining</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
