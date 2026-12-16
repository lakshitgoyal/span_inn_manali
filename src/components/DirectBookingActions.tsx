import { CalendarCheck2, Phone } from 'lucide-react';
import { buildWhatsAppHref, CONTACT_INFO } from '../data/hotelData';
import { WhatsAppBrandIcon } from './BrandIcons';

interface DirectBookingActionsProps {
  variant?: 'pine' | 'saffron' | 'light';
  compact?: boolean;
  showPaymentNote?: boolean;
  whatsappMessage?: string;
  onOpenWhatsAppPanel?: (message: string) => void;
  onCheckAvailability?: () => void;
  checkAvailabilityLabel?: string;
}

export function DirectBookingActions({
  variant = 'pine',
  compact = false,
  showPaymentNote = false,
  whatsappMessage,
  onOpenWhatsAppPanel,
  onCheckAvailability,
  checkAvailabilityLabel = 'Check Availability & Best Direct Rates',
}: DirectBookingActionsProps) {
  const message = whatsappMessage ?? CONTACT_INFO.whatsappDefaultMessage;
  const whatsappHref = buildWhatsAppHref(message);

  const callButtonStyles =
    variant === 'saffron'
      ? 'bg-saffron-600 hover:bg-saffron-700 text-white'
      : variant === 'light'
        ? 'bg-white hover:bg-snow-100 text-pine-950'
        : 'bg-pine-900 hover:bg-pine-800 text-white';

  const whatsappButtonStyles =
    variant === 'saffron' || variant === 'light'
      ? 'bg-[#1F7A4C] hover:bg-[#18633D] text-white'
      : 'bg-[#1F7A4C] hover:bg-[#18633D] text-white';

  const secondaryLinkStyles =
    variant === 'saffron' || variant === 'light'
      ? 'text-white/95 hover:text-saffron-100'
      : 'text-pine-900 hover:text-saffron-700';

  const noteTextStyles =
    variant === 'saffron' || variant === 'light' ? 'text-white/80' : 'text-slate-500';

  const sizeClass = compact ? 'px-3.5 py-2 text-xs sm:text-sm' : 'px-4 py-2.5 text-sm';

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        {onCheckAvailability && (
          <button
            type="button"
            onClick={onCheckAvailability}
            className={`inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${sizeClass} ${
              variant === 'pine'
                ? 'bg-saffron-600 hover:bg-saffron-700 text-white'
                : 'bg-white hover:bg-snow-100 text-pine-950'
            }`}
          >
            <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{checkAvailabilityLabel}</span>
          </button>
        )}

        <a
          href={CONTACT_INFO.phonePrimaryHref}
          className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${sizeClass} ${callButtonStyles}`}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${sizeClass} ${whatsappButtonStyles}`}
          >
            <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpenWhatsAppPanel?.(message)}
            className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${sizeClass} ${whatsappButtonStyles}`}
          >
            <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tabular-nums">
        <a
          href={CONTACT_INFO.phonePrimaryHref}
          className={`underline-offset-2 hover:underline transition-colors ${secondaryLinkStyles}`}
        >
          {CONTACT_INFO.phonePrimary}
        </a>
        <span aria-hidden="true" className={noteTextStyles}>
          ·
        </span>
        <a
          href={CONTACT_INFO.phoneSecondaryHref}
          className={`underline-offset-2 hover:underline transition-colors ${secondaryLinkStyles}`}
        >
          {CONTACT_INFO.phoneSecondary}
        </a>
      </div>

      {showPaymentNote && (
        <p className={`text-xs ${noteTextStyles}`}>
          Bookings are completed by phone or WhatsApp · {CONTACT_INFO.paymentNote}.
        </p>
      )}
    </div>
  );
}
