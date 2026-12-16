import {
  ArrowUpDown,
  Bell,
  Car,
  Coffee,
  Compass,
  CupSoda,
  Mountain,
  PlugZap,
  Shirt,
  Sparkles,
  Tv,
  UtensilsCrossed,
  Wifi,
  Wine,
  Zap,
} from 'lucide-react';
import {
  FACILITIES_TILES,
  FacilityIconKey,
  IMAGES,
} from '../data/hotelData';
import { DirectBookingActions } from '../components/DirectBookingActions';
import { SafeImage } from '../components/SafeImage';
import { GalleryFilter } from './GalleryPage';

interface FacilitiesPageProps {
  onOpenGallery: (category: GalleryFilter) => void;
  onOpenWhatsAppPanel: (message?: string) => void;
  onOpenBookingEnquiry: () => void;
}

const FACILITY_ICONS: Record<FacilityIconKey, typeof Wifi> = {
  wifi: Wifi,
  parking: Car,
  evCharging: PlugZap,
  restaurant: UtensilsCrossed,
  bar: Wine,
  minibar: CupSoda,
  roomDining: Bell,
  housekeeping: Sparkles,
  tv: Tv,
  teaCoffee: Coffee,
  rooftop: Mountain,
  elevator: ArrowUpDown,
  laundry: Shirt,
  expressCheckin: Zap,
  travelDesk: Compass,
};

export function FacilitiesPage({
  onOpenGallery,
  onOpenWhatsAppPanel,
  onOpenBookingEnquiry,
}: FacilitiesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Year-Round Mountain Comfort · Centrally Heated &amp; Air-Conditioned
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Facilities &amp; Amenities
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Every modern convenience thoughtfully arranged for relaxing family holidays, group
            getaways, and romantic mountain stays at Span Inn &amp; Suites by Alivaa.
          </p>
        </div>
      </section>

      {/* 15 Official Facility Icon Tiles */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-saffron-700 mb-2">Hotel Amenities</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
              Everything you need for a comfortable stay
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            {FACILITIES_TILES.map((item) => {
              const Icon = FACILITY_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-pine-50 border border-pine-100 flex items-center justify-center text-pine-900">
                    <Icon className="w-5 h-5 text-saffron-600" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-pine-950 leading-snug">
                    {item.label}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reception & Lobby (Client Photos) */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-saffron-700 mb-2">
                Property Photographs · Arrival &amp; Guest Lounge
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                Reception &amp; Lobby
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenGallery('Reception & Lobby')}
              className="text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer self-start md:self-auto"
            >
              View Reception &amp; Lobby in Gallery
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="bg-snow-50 rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientReception}
                  alt="Span Inn & Suites by Alivaa reception desk with backlit onyx-effect counter, warm timber panelling, and elevator access"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  Front Desk &amp; Reception
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Warm pine-trimmed reception counter with express check-in and elevator access.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-snow-50 rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientLobbyLounge}
                  alt="Span Inn & Suites by Alivaa main lobby lounge with green armchairs and sofas, coffee tables, and framed artwork"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  Main Lobby &amp; Lounge Seating
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Bright, centrally heated lounge seating with contemporary artwork and marble floors.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-snow-50 rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientLobbyEntrance}
                  alt="Span Inn & Suites by Alivaa entrance lobby looking towards the glass main doors and lounge seating areas"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  Entrance Foyer &amp; Waiting Area
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Spacious arrival foyer welcoming travellers directly from the main portico.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Gym & Recreation (Client Photos) */}
      <section className="py-14 sm:py-20 bg-snow-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-saffron-700 mb-2">
                Property Photographs · On-Site Gym &amp; Table Tennis Room
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine-950">
                Gym &amp; Recreation
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenGallery('Gym & Recreation')}
              className="text-sm font-semibold text-pine-900 hover:text-saffron-700 transition-colors cursor-pointer self-start md:self-auto"
            >
              View Gym &amp; Recreation in Gallery
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientGymWide}
                  alt="Span Inn & Suites by Alivaa on-site gym with barbell bench press, weight racks, and treadmill"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  On-Site Gym — Strength Area
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Barbell bench press, free weight racks, and full mirrored wall.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientGymCardio}
                  alt="Span Inn & Suites by Alivaa gym cardio zone with treadmill and multi-station strength machine"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  On-Site Gym — Cardio &amp; Multi-Station
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Motorised treadmill, cross-trainer, and multi-station cable machine.
                </p>
              </figcaption>
            </figure>

            <figure className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.clientTableTennis}
                  alt="Span Inn & Suites by Alivaa dedicated indoor Table Tennis Room with full-size blue table"
                  className="w-full h-full object-contain"
                />
              </div>
              <figcaption className="p-4">
                <p className="font-serif text-base font-semibold text-pine-950">
                  Indoor Table Tennis Room
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Dedicated indoor games room with full-size Stag table tennis setup.
                </p>
              </figcaption>
            </figure>
          </div>

          <div className="rounded-xl bg-pine-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1 max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-white">
                Have a specific requirement for your stay?
              </h3>
              <p className="text-sm text-slate-200">
                Call or WhatsApp our reservations team to check room availability, travel desk
                services, or express check-in requests.
              </p>
            </div>
            <DirectBookingActions
              variant="saffron"
              compact
              showPaymentNote
              onOpenWhatsAppPanel={onOpenWhatsAppPanel}
              onCheckAvailability={onOpenBookingEnquiry}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
