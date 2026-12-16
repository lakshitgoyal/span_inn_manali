import { useState } from 'react';
import { ArrowRight, CalendarCheck2, Check, Maximize2 } from 'lucide-react';
import {
  CONTACT_INFO,
  PageId,
  RACK_RATE_PERIODS,
  ROOM_CATEGORIES,
} from '../data/hotelData';
import { DirectBookingActions } from '../components/DirectBookingActions';
import { SafeImage } from '../components/SafeImage';
import { GalleryFilter } from './GalleryPage';
import { AvailabilityDraft } from './HomePage';

interface RoomsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenGallery: (category: GalleryFilter) => void;
  onOpenBookingEnquiry: (draft?: AvailabilityDraft) => void;
  onOpenWhatsAppPanel: (message?: string) => void;
}

function mapRoomIdToRequirement(
  roomId: string
): AvailabilityDraft['roomRequirement'] {
  if (roomId === 'deluxe-room') return 'Deluxe';
  if (roomId === 'premier-room') return 'Premier';
  if (roomId === 'junior-family-suite') return 'Junior Family Suite';
  if (roomId === 'executive-family-suite') return 'Executive Family Suite';
  return 'Not sure';
}

export function RoomsPage({
  onNavigate,
  onOpenGallery,
  onOpenBookingEnquiry,
  onOpenWhatsAppPanel,
}: RoomsPageProps) {
  const [activePhotoIndexByRoom, setActivePhotoIndexByRoom] = useState<Record<string, number>>({});

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="text-sm font-medium text-saffron-100 mb-3">
              34 Centrally Heated &amp; Air-Conditioned Accommodations
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
              Rooms &amp; Suites
            </h1>
            <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
              Comprising 30 Deluxe &amp; Premier Rooms and 4 spacious Family Suites in the Kullu
              Manali Valley. All bookings are completed by phone or WhatsApp—
              {CONTACT_INFO.paymentNote.toLowerCase()}.
            </p>
          </div>

          <div className="pt-1">
            <DirectBookingActions
              variant="saffron"
              onOpenWhatsAppPanel={onOpenWhatsAppPanel}
              onCheckAvailability={() => onOpenBookingEnquiry()}
            />
          </div>
        </div>
      </section>

      {/* Four Room Category Cards */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p className="text-sm text-slate-600 max-w-2xl">
              All four room and suite categories feature official property photographs. Select any
              thumbnail beneath a room to preview additional angles, lounge areas, and en-suite
              washrooms.
            </p>
            <button
              type="button"
              onClick={() => onOpenBookingEnquiry()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto min-h-[44px]"
            >
              <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Check Availability &amp; Best Direct Rates</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ROOM_CATEGORIES.map((room) => {
              const photos = room.photos ?? [];
              const activeIdx = activePhotoIndexByRoom[room.id] ?? 0;
              const activePhoto = photos[activeIdx];
              const displaySrc = activePhoto ? activePhoto.src : room.image;
              const displayAlt = activePhoto ? activePhoto.alt : room.imageAlt;
              const isContainFit = activePhoto?.fit === 'contain';
              const mappedRequirement = mapRoomIdToRequirement(room.id);

              return (
                <article
                  key={room.id}
                  id={room.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  <div
                    className={`aspect-[16/10] overflow-hidden ${
                      isContainFit ? 'bg-pine-950' : 'bg-snow-100'
                    }`}
                  >
                    <SafeImage
                      src={displaySrc}
                      alt={displayAlt}
                      className={`w-full h-full ${
                        isContainFit ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>

                  {photos.length > 1 && (
                    <div
                      className="px-4 py-3 bg-snow-50 border-b border-slate-200 flex items-center gap-2.5 overflow-x-auto"
                      role="group"
                      aria-label={`Select photo for ${room.name}`}
                    >
                      {photos.map((photo, idx) => {
                        const isSelected = idx === activeIdx;
                        return (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() =>
                              setActivePhotoIndexByRoom((prev) => ({
                                ...prev,
                                [room.id]: idx,
                              }))
                            }
                            aria-pressed={isSelected}
                            className={`flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-lg border text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-white border-pine-900 text-pine-950 shadow-xs'
                                : 'bg-white/70 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="w-10 h-7 rounded object-cover shrink-0"
                            />
                            <span className="whitespace-nowrap">{photo.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                    <div className="space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-pine-800">
                          <span className="inline-flex items-center gap-1">
                            <Maximize2 className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                            <span>{room.size}</span>
                          </span>
                          {room.inventoryNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-600">{room.inventoryNote}</span>
                            </>
                          )}
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950 mt-1.5">
                          {room.name}
                        </h2>
                        <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm tabular-nums">
                          <span className="font-semibold text-saffron-700">
                            Season: {room.seasonRate}
                          </span>
                          <span className="text-slate-600">
                            Off-Season: <strong className="text-slate-900">{room.offSeasonRate}</strong>
                          </span>
                          <span className="text-xs text-slate-500">GST extra</span>
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        {room.summary}
                      </p>

                      <div className="pt-3 border-t border-slate-100">
                        <h3 className="text-xs font-semibold text-slate-900 mb-2.5">Key Features</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                          {room.features.map((feature) => (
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
                    </div>

                    <div className="pt-5 border-t border-slate-100 space-y-4">
                      <DirectBookingActions
                        variant="pine"
                        compact
                        showPaymentNote
                        whatsappMessage={`Hello, I'd like to check availability for the ${room.name} at Span Inn & Suites Manali.`}
                        onOpenWhatsAppPanel={onOpenWhatsAppPanel}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenBookingEnquiry({ roomRequirement: mappedRequirement })
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-700 hover:text-saffron-800 transition-colors cursor-pointer"
                        >
                          <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                          <span>Enquire for {room.name}</span>
                        </button>

                        {room.galleryCategory && (
                          <button
                            type="button"
                            onClick={() => onOpenGallery(room.galleryCategory!)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span>View {room.name} Photos</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Price List (Rack Rate) Table */}
          <section
            aria-labelledby="rack-rate-heading"
            className="bg-white rounded-xl border border-slate-200 overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-saffron-700 mb-1">
                  Official Tariff · Span Inn &amp; Suites by Alivaa
                </p>
                <h2
                  id="rack-rate-heading"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950"
                >
                  Price List (Rack Rate)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenBookingEnquiry()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto min-h-[42px]"
              >
                <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Check Availability &amp; Best Direct Rates</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-snow-50 border-b border-slate-200 text-xs sm:text-sm font-semibold text-slate-800">
                    <th className="py-4 px-6 sm:px-8">Room Type</th>
                    <th className="py-4 px-6 sm:px-8">{RACK_RATE_PERIODS.seasonLabel}</th>
                    <th className="py-4 px-6 sm:px-8">{RACK_RATE_PERIODS.offSeasonLabel}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                  {ROOM_CATEGORIES.map((room) => (
                    <tr key={room.id} className="hover:bg-snow-50/70 transition-colors">
                      <td className="py-4 px-6 sm:px-8 font-serif font-semibold text-pine-950">
                        {room.name}
                      </td>
                      <td className="py-4 px-6 sm:px-8 font-semibold text-slate-900 tabular-nums">
                        {room.seasonRate}
                      </td>
                      <td className="py-4 px-6 sm:px-8 font-semibold text-slate-900 tabular-nums">
                        {room.offSeasonRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 sm:px-8 py-4 bg-snow-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm">
              <p className="font-semibold text-slate-800">{RACK_RATE_PERIODS.taxNote}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('policies')}
                  className="font-medium text-pine-900 hover:text-saffron-700 underline-offset-4 hover:underline cursor-pointer"
                >
                  View Cancellation &amp; Stay Policies
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="font-medium text-pine-900 hover:text-saffron-700 underline-offset-4 hover:underline cursor-pointer"
                >
                  Explore Couple Packages
                </button>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
