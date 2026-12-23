import { Phone, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/hotelData';

export function FestiveOfferBar() {
  return (
    <div
      role="region"
      aria-label="Festive season discount offer"
      className="bg-gradient-to-r from-[#C89B3C] via-[#EBD08A] to-[#C89B3C] text-black border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center">
        <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 text-[13px] sm:text-sm font-medium leading-tight">
          <Sparkles className="w-4 h-4 shrink-0 text-black" aria-hidden="true" />
          <span>
            Festive Season Offer:{' '}
            <strong className="font-bold tracking-tight uppercase text-[13px] sm:text-[15px]">
              Up to 25% Discount
            </strong>{' '}
            <span className="hidden sm:inline">on your stay</span>
          </span>
        </div>

        <a
          href={CONTACT_INFO.phonePrimaryHref}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-[#E5C272] hover:bg-neutral-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
      </div>
    </div>
  );
}
