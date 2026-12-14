import { ArrowRight, Check, Coffee, Dumbbell, Trees } from 'lucide-react';
import { GENERAL_AMENITIES, IMAGES, PageId } from '../data/hotelData';
import { SafeImage } from '../components/SafeImage';

interface FacilitiesPageProps {
  onNavigate: (page: PageId) => void;
}

const SIGNATURE_FACILITIES = [
  {
    id: 'gym',
    icon: Dumbbell,
    title: 'On-Site Gym',
    subtitle: 'Active wellness in the Himalayas',
    description:
      'Keep up with your fitness routine during your mountain holiday. Our on-site gym offers a welcoming, well-ventilated space for morning cardio, stretching, or strength sessions before heading out into the Kullu Valley.',
  },
  {
    id: 'recreation',
    icon: Coffee,
    title: 'Recreational Spaces',
    subtitle: 'Unwind with family and friends',
    description:
      'Designed for relaxed evenings after a day of sightseeing or rafting, our recreational spaces invite guests to gather over warm drinks, quiet reading, board games, and unhurried conversation.',
  },
  {
    id: 'playground',
    icon: Trees,
    title: 'Children’s Playground',
    subtitle: 'Dedicated outdoor fun for little ones',
    description:
      'Families travelling with children can enjoy peace of mind with our dedicated playground facilities—giving younger guests room to play outdoors amidst fresh Himalayan air while parents relax nearby.',
  },
];

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Designed for Every Age Group · Span Inn &amp; Suites, Manali
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Facilities &amp; Amenities
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Whether you prefer an active workout, outdoor fun with your little ones, or simply
            unwinding after a day in the mountains, there is something for everyone.
          </p>
        </div>
      </section>

      {/* Core Featured Facilities (Gym, Recreational Spaces, Children's Playground) */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              {SIGNATURE_FACILITIES.map((facility) => {
                const Icon = facility.icon;
                return (
                  <article
                    key={facility.id}
                    className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex items-start gap-5"
                  >
                    <div className="w-12 h-12 rounded-lg bg-pine-50 border border-pine-100 flex items-center justify-center shrink-0 text-pine-900">
                      <Icon className="w-6 h-6 text-saffron-600" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-pine-800">{facility.subtitle}</p>
                      <h2 className="font-serif text-2xl font-semibold text-pine-950">
                        {facility.title}
                      </h2>
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 min-h-[280px] rounded-xl overflow-hidden border border-slate-200">
                <SafeImage
                  src={IMAGES.recreation}
                  alt="Placeholder photo of mountain hotel fitness area and sunlit family recreation lounge"
                  placeholderLabel="Placeholder photo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-pine-900 text-white rounded-xl p-6 sm:p-7 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-white">
                  Planning a family stay?
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Let us know if you are travelling with young children or require extra bedding—our
                  team is happy to prepare your rooms ahead of arrival.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-100 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Speak with our front desk</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* General Amenities List (Clearly Marked as Placeholders) */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-saffron-700 mb-2">Everyday Comforts</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                General Amenities
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              [Demo amenity list — placeholder items to be confirmed and updated by the client]
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GENERAL_AMENITIES.map((amenity) => (
              <div
                key={amenity.name}
                className="rounded-xl border border-slate-200 bg-snow-50 p-5 space-y-2"
              >
                <div className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-pine-700 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-base font-semibold text-pine-950">
                    {amenity.name}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-6">{amenity.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
