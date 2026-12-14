import { ArrowRight, Compass, MapPin, Mountain, Users } from 'lucide-react';
import {
  ABOUT_US_HEADING,
  ABOUT_US_PARAGRAPHS,
  IMAGES,
  PageId,
} from '../data/hotelData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Our Story · Kullu–Manali National Highway
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            {ABOUT_US_HEADING}
          </h1>
        </div>
      </section>

      {/* Full Verbatim About Us Content + Alpine Imagery */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Main Verbatim Text Column — Unedited Client Copy */}
            <article className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-7 sm:p-10 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                {ABOUT_US_HEADING}
              </h2>
              <div className="space-y-5 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                {ABOUT_US_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>Enquire About a Stay</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('rooms')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 hover:bg-snow-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>View Rooms &amp; Suites</span>
                </button>
              </div>
            </article>

            {/* Visual & At-a-Glance Column */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200">
                <SafeImage
                  src={IMAGES.hero}
                  alt="Placeholder photo of mountain hotel nestled in the Himalayan pine valley near Manali"
                  placeholderLabel="Placeholder photo"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
                <h3 className="font-serif text-xl font-semibold text-pine-950">
                  At a Glance
                </h3>
                <dl className="divide-y divide-slate-100 text-sm">
                  <div className="py-3.5 first:pt-0 flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">Highway Setting</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Right on the Kullu–Manali National Highway, approximately 17 miles from
                        Manali town.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Compass className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">Adventure Hub</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Close to Dobhi, Kullu Valley, with convenient access to paragliding and
                        Beas River rafting.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Users className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">For Every Traveller</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Gym, recreational spaces, and dedicated children’s playground for families,
                        couples, friends, and business guests.
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 last:pb-0 flex items-start gap-3">
                    <Mountain className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-slate-900">Hospitality Philosophy</dt>
                      <dd className="text-slate-600 mt-0.5">
                        Centred around comfort, attentive service, and genuine Himalayan warmth.
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
