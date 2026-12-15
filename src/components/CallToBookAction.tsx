import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/hotelData';

interface CallToBookActionProps {
  variant?: 'saffron' | 'pine' | 'light';
  showPaymentNote?: boolean;
  showBothNumbers?: boolean;
  compact?: boolean;
  label?: string;
}

export function CallToBookAction({
  variant = 'pine',
  showPaymentNote = false,
  showBothNumbers = false,
  compact = false,
  label = 'Call to Book',
}: CallToBookActionProps) {
  const buttonStyles =
    variant === 'saffron'
      ? 'bg-saffron-600 hover:bg-saffron-700 text-white'
      : variant === 'light'
        ? 'bg-white hover:bg-snow-100 text-pine-950'
        : 'bg-pine-900 hover:bg-pine-800 text-white';

  const phoneTextStyles =
    variant === 'light' || variant === 'saffron'
      ? 'text-white/95 hover:text-saffron-100'
      : 'text-slate-700 hover:text-pine-950';

  const noteTextStyles =
    variant === 'light' || variant === 'saffron' ? 'text-white/75' : 'text-slate-500';

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <a
          href={CONTACT_INFO.phonePrimaryHref}
          className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${
            compact ? 'px-4 py-2 text-sm' : 'px-5 py-2.5 text-sm sm:text-base'
          } ${buttonStyles}`}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium tabular-nums">
          <a href={CONTACT_INFO.phonePrimaryHref} className={`transition-colors ${phoneTextStyles}`}>
            {CONTACT_INFO.phonePrimary}
          </a>
          {showBothNumbers && (
            <>
              <span aria-hidden="true" className={noteTextStyles}>
                /
              </span>
              <a
                href={CONTACT_INFO.phoneSecondaryHref}
                className={`transition-colors ${phoneTextStyles}`}
              >
                {CONTACT_INFO.phoneSecondary}
              </a>
            </>
          )}
        </div>
      </div>
      {showPaymentNote && (
        <p className={`text-xs ${noteTextStyles}`}>{CONTACT_INFO.paymentNote}.</p>
      )}
    </div>
  );
}
