import { Users } from 'lucide-react';
import { CONTACT_INFO, PageId, ROOM_TYPES_DATA } from '../data/hotelData';
import { CallToBookAction } from '../components/CallToBookAction';
import { SafeImage } from '../components/SafeImage';

interface RoomsPageProps {
  onNavigate: (page: PageId) => void;
}

export function RoomsPage({ onNavigate }: RoomsPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Accommodation · Span Inn &amp; Suites, Manali
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Room Types
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Thoughtfully designed accommodation and spacious rooms surrounded by Himalayan scenery.
            All bookings are confirmed directly over the phone—{CONTACT_INFO.paymentNote.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Main Flexible Room Types Grid */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Placeholder Notice */}
          <div className="pb-8 mb-10 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-sm text-slate-600 max-w-2xl">
              [Room types are not yet confirmed by the client. The three demo cards below use
              placeholder titles, photos, capacities, and nightly tariffs and can be added to or
              adjusted easily once final details are confirmed.]
            </p>
            <p className="text-xs font-medium text-pine-900 shrink-0">
              {CONTACT_INFO.paymentNote}
            </p>
          </div>

          {/* Flexible Responsive Grid (adapts smoothly to any number of confirmed room cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROOM_TYPES_DATA.map((room) => (
              <article
                key={room.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    placeholderLabel="Photo placeholder"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3.5">
                    <div>
                      <p className="text-xs font-medium text-pine-800">{room.statusLabel}</p>
                      <h2 className="font-serif text-2xl font-semibold text-pine-950 mt-1">
                        {room.name}
                      </h2>
                      <p className="text-base font-semibold text-saffron-700 mt-1 tabular-nums">
                        {room.priceLabel}
                      </p>
                    </div>

                    <div className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 py-2.5 border-y border-slate-100">
                      <Users className="w-4 h-4 text-pine-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{room.capacityPlaceholder}</span>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {room.descriptionPlaceholder}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <CallToBookAction variant="pine" compact showPaymentNote />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Check-in / Check-out & Callback Strip */}
          <div className="mt-12 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-pine-950">
                Stay Timings &amp; Phone Reservations
              </h2>
              <p className="text-sm text-slate-600">
                {CONTACT_INFO.checkInOutDisplay} · {CONTACT_INFO.paymentNote}. Prefer us to ring
                you back? Leave your details on our callback form.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('packages')}
                className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 hover:bg-snow-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                View Packages
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-pine-900/25 hover:bg-pine-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                Request a Callback
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
