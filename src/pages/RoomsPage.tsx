import { useState } from 'react';
import { ArrowRight, BedDouble, Check, Eye, Users } from 'lucide-react';
import { CONTACT_INFO, ROOMS_DATA } from '../data/hotelData';
import { SafeImage } from '../components/SafeImage';

interface RoomsPageProps {
  onEnquireRoom: (roomName: string) => void;
}

type RoomFilter = 'all' | 'couples' | 'families' | 'groups';

export function RoomsPage({ onEnquireRoom }: RoomsPageProps) {
  const [filter, setFilter] = useState<RoomFilter>('all');

  const filteredRooms =
    filter === 'all' ? ROOMS_DATA : ROOMS_DATA.filter((room) => room.category === filter);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Accommodation · Span Inn &amp; Suites, Manali
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Rooms &amp; Suites
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Thoughtfully designed accommodation and spacious mountain-view rooms where families,
            couples, friends, and business travellers can unwind in comfort.
          </p>
        </div>
      </section>

      {/* Main Rooms Catalogue */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Placeholder Policy Notice & Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <p className="text-sm text-slate-600 max-w-2xl">
              [Demo room types, photographs, and nightly tariffs are shown as placeholders — final
              room categories and seasonal rates will be confirmed by Span Inn &amp; Suites, Manali.]
            </p>

            <div
              role="group"
              aria-label="Filter rooms by guest type"
              className="inline-flex items-center gap-1 p-1 bg-snow-100 rounded-lg self-start lg:self-auto"
            >
              {[
                { id: 'all' as RoomFilter, label: 'All Rooms' },
                { id: 'couples' as RoomFilter, label: 'Couples' },
                { id: 'families' as RoomFilter, label: 'Families' },
                { id: 'groups' as RoomFilter, label: 'Groups' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-pine-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Room Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    placeholderLabel="Placeholder photo"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div className="space-y-4">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-pine-950">
                        {room.name}
                      </h2>
                      <p className="text-base font-semibold text-saffron-700 mt-1 tabular-nums">
                        {room.priceLabel}
                      </p>
                    </div>

                    {/* Clean Unboxed Specs Metadata */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600 py-3 border-y border-slate-100">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-pine-700 shrink-0" aria-hidden="true" />
                        <span>{room.capacity}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-pine-700 shrink-0" aria-hidden="true" />
                        <span>{room.bedding}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-pine-700 shrink-0" aria-hidden="true" />
                        <span>{room.view}</span>
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {room.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {room.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                        >
                          <Check
                            className="w-4 h-4 text-pine-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Taxes &amp; meal plans confirmed on enquiry
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireRoom(room.name)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Check-in / Check-out Information Strip */}
          <div className="mt-12 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-semibold text-pine-950">
                Stay Timings &amp; Group Bookings
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {CONTACT_INFO.checkInOutDisplay} · Looking for multiple rooms for a family reunion
                or corporate retreat? Send us your dates for tailored assistance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnquireRoom('Group / Multiple Rooms Enquiry')}
              className="px-5 py-2.5 text-sm font-medium text-pine-900 border border-pine-900/25 hover:bg-pine-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center min-h-[42px]"
            >
              Request Custom Stay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
