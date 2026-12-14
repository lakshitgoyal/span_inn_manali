import { Check, Phone } from 'lucide-react';
import { CONTACT_INFO, PACKAGES_DATA, PageId } from '../data/hotelData';
import { CallToBookAction } from '../components/CallToBookAction';

interface PackagesPageProps {
  onNavigate: (page: PageId) => void;
}

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Stay Packages · Span Inn &amp; Suites, Manali
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Packages
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Explore our upcoming mountain stay packages on the Kullu–Manali National Highway.
            Bookings are confirmed directly by phone—{CONTACT_INFO.paymentNote.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8 mb-10 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-slate-600 max-w-2xl">
              [Demo packages below are placeholders awaiting final names, inclusions, and tariffs
              from the client. To enquire or reserve, please call our front desk directly.]
            </p>
            <p className="text-xs font-medium text-pine-900 shrink-0">
              {CONTACT_INFO.paymentNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PACKAGES_DATA.map((pkg, index) => (
              <article
                key={pkg.id}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-pine-800">
                      0{index + 1}. Placeholder package · {pkg.durationPlaceholder}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-pine-950 mt-1.5">
                      {pkg.name}
                    </h2>
                    <p className="text-lg font-semibold text-saffron-700 mt-1.5 tabular-nums">
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {pkg.descriptionPlaceholder}
                  </p>

                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <h3 className="text-xs font-semibold text-slate-900">What is included</h3>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <Check
                            className="w-4 h-4 text-pine-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 space-y-2">
                  <CallToBookAction variant="pine" compact showPaymentNote />
                </div>
              </article>
            ))}
          </div>

          {/* Direct Phone Booking Guidance Banner */}
          <div className="mt-12 rounded-xl bg-pine-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-serif text-2xl font-semibold text-white">
                How bookings work at Span Inn &amp; Suites, Manali
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                We do not take online payments on this website. Simply call our reservations desk
                to confirm dates and package availability—our team will guide you personally.{' '}
                <strong className="font-semibold text-saffron-100">
                  {CONTACT_INFO.paymentNote}.
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call to Book</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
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
