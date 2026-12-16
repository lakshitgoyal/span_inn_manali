import { Building2, ExternalLink, MapPin, Mountain, Thermometer } from 'lucide-react';
import { ABOUT_US_CONTENT, CONTACT_INFO, IMAGES, PageId } from '../data/hotelData';
import { DirectBookingActions } from '../components/DirectBookingActions';
import { HotelLogo } from '../components/HotelLogo';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenWhatsAppPanel: (message?: string) => void;
  onOpenBookingEnquiry: () => void;
}

export function AboutPage({
  onNavigate,
  onOpenWhatsAppPanel,
  onOpenBookingEnquiry,
}: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            {ABOUT_US_CONTENT.subtitle}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            {ABOUT_US_CONTENT.title}
          </h1>
        </div>
      </section>

      {/* Exact Verbatim About Us Content + At a Glance Column */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Verbatim Text Column — Unedited Client Copy */}
            <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-10 space-y-6">
              <HotelLogo placement="about" />

              <header className="space-y-1.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                  {ABOUT_US_CONTENT.title}
                </h2>
                <p className="font-serif text-lg text-saffron-700 font-medium">
                  {ABOUT_US_CONTENT.subtitle}
                </p>
              </header>

              <div className="space-y-5 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                {ABOUT_US_CONTENT.introParagraphs.map((paragraph, index) => (
                  <p key={`intro-${index}`}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2 space-y-4 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine-950">
                  {ABOUT_US_CONTENT.locationHeading}
                </h3>
                {ABOUT_US_CONTENT.locationParagraphs.map((paragraph, index) => (
                  <p key={`loc-${index}`}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2 space-y-4 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine-950">
                  {ABOUT_US_CONTENT.designHeading}
                </h3>
                {ABOUT_US_CONTENT.designParagraphs.map((paragraph, index) => (
                  <p key={`design-${index}`}>{paragraph}</p>
                ))}
                <p className="font-serif font-semibold text-pine-950 pt-1">
                  {ABOUT_US_CONTENT.closingLine}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <DirectBookingActions
                  variant="pine"
                  showPaymentNote
                  onOpenWhatsAppPanel={onOpenWhatsAppPanel}
                  onCheckAvailability={onOpenBookingEnquiry}
                />
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('rooms')}
                    className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 hover:bg-snow-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                  >
                    Explore Rooms &amp; Rates
                  </button>
                </div>
              </div>
            </article>

            {/* Visual & At-a-Glance Column */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="aspect-[3/2] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <SafeImage
                    src={IMAGES.clientExteriorDay}
                    alt="Span Inn & Suites by Alivaa front elevation with paved courtyard, garden lawn, and pine-forested Himalayan mountains behind"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="aspect-[3/2] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <SafeImage
                      src={IMAGES.clientExteriorNight}
                      alt="Illuminated twilight view of Span Inn & Suites by Alivaa stone facade and entrance lobby"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="aspect-[3/2] rounded-xl overflow-hidden border border-slate-200 bg-pine-950">
                    <SafeImage
                      src={IMAGES.clientExteriorDrone}
                      alt="Aerial drone view of Span Inn & Suites by Alivaa along the National Highway surrounded by Himalayan mountains"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
                <h3 className="font-serif text-xl font-semibold text-pine-950">
                  Property Overview
                </h3>
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="py-3.5 first:pt-0 flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">34 Accommodations</dt>
                      <dd className="text-slate-600 mt-0.5">
                        30 Deluxe &amp; Premier Rooms and 4 Family Suites.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Thermometer className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">All-Season Climate Control</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Centrally heated and air-conditioned throughout the property.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Mountain className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">Elevation</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Approximately 4,800 feet above sea level.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 last:pb-0 flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">Manali Access</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Approximately 11 km from the heart of Manali (15–20-minute drive, subject to
                        traffic and road conditions).
                      </dd>
                    </div>
                  </div>
                </dl>
                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={CONTACT_INFO.googleEarthHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors"
                  >
                    <span>Explore our mountain location in Google Earth (3D)</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
