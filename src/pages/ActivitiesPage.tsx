import { ArrowRight, Check, Compass, MapPin, Navigation } from 'lucide-react';
import { ACTIVITIES_DATA, PageId } from '../data/hotelData';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { SafeImage } from '../components/SafeImage';

interface ActivitiesPageProps {
  onNavigate: (page: PageId) => void;
}

export function ActivitiesPage({ onNavigate }: ActivitiesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Adventure &amp; Valley Access · Kullu–Manali National Highway
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            Activities &amp; Location
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Located approximately 17 miles from Manali town and close to Dobhi, Kullu Valley, Span
            Inn &amp; Suites puts mountain adventure and valley sightseeing right within reach.
          </p>
        </div>
      </section>

      {/* Strategic Location Strip (Only Provided Distances) */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="py-6 md:pr-6 flex items-start gap-3">
              <Navigation className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-semibold text-pine-950">
                  Approximately 17 miles from Manali town
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Peaceful mountain surroundings with smooth highway connectivity into Manali.
                </p>
              </div>
            </div>
            <div className="py-6 md:px-6 flex items-start gap-3">
              <Compass className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-semibold text-pine-950">
                  Close to Dobhi, Kullu Valley
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Easy access to Dobhi’s celebrated paragliding take-off and landing hub.
                </p>
              </div>
            </div>
            <div className="py-6 md:pl-6 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-semibold text-pine-950">
                  Right on the Kullu–Manali National Highway
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Effortless travel to and from Manali, Kullu, the Beas River, and nearby valley sights.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Experiences List */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-saffron-700 mb-2">Nearby Experiences</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
              From sky-high glides to riverside journeys
            </h2>
          </div>

          <div className="space-y-8">
            {ACTIVITIES_DATA.map((activity, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={activity.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-6 h-64 sm:h-80 lg:h-auto min-h-[280px] ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={activity.image}
                      alt={activity.imageAlt}
                      placeholderLabel="Placeholder photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-4 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-xs font-medium text-pine-800">{activity.locationNote}</p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                      {activity.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {activity.summary}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {activity.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <Check
                            className="w-4 h-4 text-saffron-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Embedded Map Placeholder Section */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-saffron-700 mb-2">Getting Here</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                Our Kullu–Manali highway location
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                Situated directly along the Kullu–Manali National Highway, close to Dobhi, Kullu
                Valley, and approximately 17 miles from Manali town.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto min-h-[42px]"
            >
              <span>Ask About Local Travel</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <MapPlaceholder />
        </div>
      </section>
    </div>
  );
}
