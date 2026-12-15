import { Calendar, Check, Info } from 'lucide-react';
import { CONTACT_INFO, OFFERS_PACKAGES, PageId } from '../data/hotelData';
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
            Special Offers · Span Inn &amp; Suites by Alivaa
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Packages &amp; Offers
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Curated couple getaways for New Year celebrations and off-season mountain escapes.
            Reserve directly by phone—{CONTACT_INFO.paymentNote.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Two Official Package Cards */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {OFFERS_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-7"
              >
                <div className="space-y-6">
                  {/* Header & Price */}
                  <div className="space-y-2 pb-5 border-b border-slate-200">
                    <p className="text-xs font-medium text-pine-800">{pkg.categoryLabel}</p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                      {pkg.title}
                    </h2>
                    <p className="text-2xl font-semibold text-saffron-700 tabular-nums pt-1">
                      {pkg.price}
                    </p>
                    <p className="inline-flex items-center gap-2 text-sm text-slate-600 pt-0.5">
                      <Calendar className="w-4 h-4 text-pine-700 shrink-0" aria-hidden="true" />
                      <span>{pkg.duration}</span>
                    </p>
                  </div>

                  {/* Inclusions */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">Package Inclusions</h3>
                    <ul className="space-y-2.5">
                      {pkg.inclusions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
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

                  {/* Optional Day-by-Day Itinerary */}
                  {pkg.itinerary && (
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <h3 className="text-sm font-semibold text-slate-900">Itinerary</h3>
                      <dl className="space-y-2.5 text-sm">
                        {pkg.itinerary.map((step) => (
                          <div key={step.day} className="flex items-start gap-3">
                            <dt className="font-semibold text-pine-900 w-16 shrink-0 tabular-nums">
                              {step.day}
                            </dt>
                            <dd className="text-slate-600 leading-relaxed">{step.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {/* Optional Package Terms */}
                  {pkg.terms && (
                    <div className="pt-4 border-t border-slate-100 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <Info className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                        <span>Package Terms</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pkg.terms.join(' ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Call to Book Footer */}
                <div className="pt-5 border-t border-slate-200">
                  <CallToBookAction variant="pine" showBothNumbers showPaymentNote />
                </div>
              </article>
            ))}
          </div>

          {/* Direct Booking & Policy Notice */}
          <div className="rounded-xl bg-pine-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-serif text-2xl font-semibold text-white">
                Direct Phone Reservations
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                This website does not take online payments. Call us directly to confirm availability
                for your chosen dates—<strong className="text-saffron-100">{CONTACT_INFO.paymentNote}.</strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('policies')}
                className="px-4 py-2.5 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                Read Cancellation Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 text-sm font-medium text-pine-950 bg-white hover:bg-snow-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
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
