import { ArrowRight, Compass, MapPin, Mountain, Phone, Users } from 'lucide-react';
import {
  CONTACT_INFO,
  IMAGES,
  PACKAGES_DATA,
  PageId,
  ROOM_TYPES_DATA,
  TESTIMONIALS,
} from '../data/hotelData';
import { CallToBookAction } from '../components/CallToBookAction';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const HIGHLIGHTS = [
  {
    icon: Mountain,
    title: 'Himalayan Views',
    description: 'Surrounded by deodar forests and breathtaking snow-capped peaks of the Kullu Valley.',
  },
  {
    icon: Compass,
    title: 'Adventure Access',
    description: 'Close to Dobhi, Kullu Valley, for paragliding and exhilarating Beas River rafting.',
  },
  {
    icon: Users,
    title: 'Family-Friendly Facilities',
    description: 'On-site gym, indoor table tennis, recreational spaces, and a dedicated children’s playground.',
  },
  {
    icon: MapPin,
    title: 'Highway-Side Convenience',
    description: 'Right on the Kullu–Manali National Highway, approximately 17 miles from Manali town.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Full-Width Hero Section */}
      <section className="relative min-h-[76vh] lg:min-h-[82vh] flex items-end bg-pine-950 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.hero}
            alt="Placeholder photo of Span Inn & Suites style mountain hotel nestled amidst snow-capped Himalayan peaks and deodar pine forests in the Kullu Valley"
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-pine-950/92 via-pine-950/50 to-pine-950/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-14 sm:pb-20">
          <div className="max-w-2xl space-y-5">
            <p className="text-sm font-medium text-saffron-100 tracking-wide">
              Kullu–Manali National Highway · Close to Dobhi, Kullu Valley
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-white">
              Span Inn &amp; Suites, Manali
            </h1>
            <p className="text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl">
              Warm mountain hospitality amidst the Himalayas—combining peaceful valley views,
              thoughtful family comfort, and effortless access to Dobhi’s paragliding and Beas River
              adventures.
            </p>
            <div className="pt-2 space-y-2.5">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call to Book</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-base sm:text-lg font-semibold text-white hover:text-saffron-100 transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  {CONTACT_INFO.phoneShort}
                </a>
              </div>
              <p className="text-xs sm:text-sm text-saffron-100/90">
                Bookings are made directly by phone · {CONTACT_INFO.paymentNote}.
              </p>
            </div>
            <p className="text-xs text-white/70 pt-1">
              [Representative Himalayan placeholder photography — official exterior hotel images to be supplied by client]
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Strip (Full-Width 4-Column Row) */}
      <section aria-label="Property highlights" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <div className="flex items-center gap-2.5 text-pine-900 mb-2">
                    <Icon className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                    <h2 className="font-serif text-base font-semibold text-slate-900">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Short Intro Drawn from About Us */}
      <section className="py-16 sm:py-24 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-saffron-700">
                Welcome to Span Inn &amp; Suites, Manali
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950 leading-tight">
                Comfort, convenience, and warm mountain hospitality
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Nestled amidst the breathtaking landscapes of the Himalayas, Span Inn &amp; Suites,
                Manali, is located approximately 17 miles from Manali town, right on the
                Kullu–Manali National Highway. Surrounded by mountain scenery, our thoughtfully
                designed rooms and welcoming atmosphere make every family holiday, romantic escape,
                group trip, or business visit feel at home.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Situated close to Dobhi—one of the popular adventure hubs of the Kullu Valley—we
                bring together the calm of the mountains, the thrill of paragliding and Beas River
                rafting, and on-site facilities crafted for every age group.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                >
                  <span>Read our full story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200">
                <SafeImage
                  src={IMAGES.clientGymWide}
                  alt="Span Inn & Suites Manali on-site gym with barbell bench press, weight racks, and treadmill"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Types & Packages Preview Strip */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Quick Links Showcase */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-saffron-700 mb-2">Plan your stay</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                  Explore rooms, packages, and the valley
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-sm">
                Discover upcoming room types, stay packages, real facility photos, and Kullu Valley
                adventures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Room Types Card */}
              <article className="group rounded-xl border border-slate-200 bg-snow-50 overflow-hidden flex flex-col">
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={IMAGES.deluxeRoom}
                    alt="Placeholder photo for Room Types at Span Inn & Suites Manali"
                    placeholderLabel="Photo placeholder"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {ROOM_TYPES_DATA.length} placeholder room types · ₹[price] per night (demo)
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-pine-950 mt-1">
                      Room Types
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Room Type A, B, and C (demo) — room categories to be confirmed by the client.
                      Call our front desk directly for current availability.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('rooms')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                    >
                      <span>View Room Types</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Packages Card */}
              <article className="group rounded-xl border border-slate-200 bg-snow-50 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-pine-800">
                    {PACKAGES_DATA.length} demo packages · ₹[price] (demo)
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-pine-950">Packages</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Preview our placeholder stay packages designed for mountain getaways in the
                    Kullu Valley.
                  </p>
                  <ul className="divide-y divide-slate-200 pt-2 text-sm">
                    {PACKAGES_DATA.map((pkg) => (
                      <li
                        key={pkg.id}
                        className="py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-slate-800">{pkg.name}</span>
                        <span className="text-xs font-semibold text-saffron-700 tabular-nums">
                          {pkg.priceLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('packages')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                  >
                    <span>Explore Packages</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Activities Card */}
              <article className="group rounded-xl border border-slate-200 bg-snow-50 overflow-hidden flex flex-col">
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={IMAGES.paragliding}
                    alt="Placeholder photo of paragliding above the Kullu Valley near Dobhi"
                    placeholderLabel="Photo placeholder"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Close to Dobhi · Beas River
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-pine-950 mt-1">
                      Activities &amp; Location
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Soar over the valley with paragliding near Dobhi, raft the Beas River, or take
                      scenic highway day trips to Manali and Kullu.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('activities')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                    >
                      <span>Explore Activities</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Facilities Card with Real Client Photo */}
              <article className="group rounded-xl border border-slate-200 bg-snow-50 overflow-hidden flex flex-col">
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={IMAGES.clientTableTennis}
                    alt="Span Inn & Suites Manali indoor Table Tennis Room with full-size blue table"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Gym · Table Tennis · Children’s Playground
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-pine-950 mt-1">
                      Facilities &amp; Gallery
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Stay active in our gym, enjoy indoor table tennis and recreational spaces, and
                      let children play safely outdoors.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('facilities')}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer"
                    >
                      <span>See Facilities</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('gallery')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-pine-900 transition-colors cursor-pointer"
                    >
                      <span>Photo Gallery</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Direct Call to Book Banner Card */}
              <article className="lg:col-span-2 rounded-xl bg-pine-900 text-white p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3 max-w-xl">
                  <p className="text-saffron-100 text-xs font-medium">
                    Direct Phone Reservations · No Online Booking Fees
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    Planning a Himalayan getaway to Manali?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    Bookings at Span Inn &amp; Suites, Manali, are arranged personally by phone so
                    our team can confirm your dates and answer every question.{' '}
                    <strong className="font-semibold text-saffron-100">
                      {CONTACT_INFO.paymentNote}.
                    </strong>
                  </p>
                </div>
                <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <CallToBookAction variant="saffron" showPaymentNote />
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-sm font-medium text-saffron-100 hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer self-start sm:self-center whitespace-nowrap shrink-0"
                  >
                    Or request a callback
                  </button>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Testimonials Section (Demo Placeholders) */}
      <section className="py-16 sm:py-24 bg-snow-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
            <div>
              <p className="text-sm font-medium text-saffron-700 mb-2">Guest Impressions</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                What travellers say
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              [Demo guest reviews — placeholders to be replaced with verified client testimonials]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-100">
                  <p className="font-serif text-base font-semibold text-pine-950">
                    {review.author}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {review.origin} · {review.stayType}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
