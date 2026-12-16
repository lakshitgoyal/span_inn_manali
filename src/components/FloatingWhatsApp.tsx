import { Phone, X } from 'lucide-react';
import { buildWhatsAppHref, CONTACT_INFO } from '../data/hotelData';
import { WhatsAppBrandIcon } from './BrandIcons';

interface FloatingWhatsAppProps {
  panelOpen: boolean;
  customMessage: string | null;
  onTogglePanel: () => void;
  onClosePanel: () => void;
}

export function FloatingWhatsApp({
  panelOpen,
  customMessage,
  onTogglePanel,
  onClosePanel,
}: FloatingWhatsAppProps) {
  const activeMessage = customMessage ?? CONTACT_INFO.whatsappDefaultMessage;
  const liveHref = buildWhatsAppHref(activeMessage);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {panelOpen && !liveHref && (
        <div
          role="dialog"
          aria-label="WhatsApp booking details"
          className="w-[min(calc(100vw-2rem),340px)] bg-white rounded-xl border border-slate-200 shadow-2xl p-4 sm:p-5 space-y-3.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1F7A4C] text-white shrink-0">
                <WhatsAppBrandIcon className="w-4 h-4" />
              </span>
              <div>
                <p className="font-serif text-sm font-semibold text-pine-950">
                  WhatsApp Reservations
                </p>
                <p className="text-xs text-slate-600 tabular-nums">{CONTACT_INFO.whatsappNumber}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClosePanel}
              aria-label="Close WhatsApp details"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-snow-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-lg bg-snow-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
            <p className="font-medium text-slate-900 mb-1">Pre-filled message:</p>
            <p>“{activeMessage}”</p>
          </div>

          <div className="space-y-1.5 pt-1">
            <p className="text-xs font-medium text-slate-700">Or call our reservations desk now:</p>
            <div className="flex flex-wrap gap-2 text-xs font-semibold tabular-nums">
              <a
                href={CONTACT_INFO.phonePrimaryHref}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-pine-900 text-white hover:bg-pine-800 transition-colors min-h-[38px]"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phonePrimary}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneSecondaryHref}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-pine-950 hover:bg-snow-100 transition-colors min-h-[38px]"
              >
                <Phone className="w-3.5 h-3.5 shrink-0 text-saffron-600" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneSecondary}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {liveHref ? (
        <a
          href={liveHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp to check availability at Span Inn & Suites Manali"
          className="inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#1F7A4C] hover:bg-[#18633D] text-white font-semibold text-sm shadow-lg ring-2 ring-white/80 transition-transform hover:scale-[1.03] active:scale-[0.99]"
        >
          <WhatsAppBrandIcon className="w-5 h-5 shrink-0" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={onTogglePanel}
          aria-expanded={panelOpen}
          aria-label="WhatsApp reservations for Span Inn & Suites Manali"
          className="inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#1F7A4C] hover:bg-[#18633D] text-white font-semibold text-sm shadow-lg ring-2 ring-white/80 transition-transform hover:scale-[1.03] active:scale-[0.99] cursor-pointer"
        >
          <WhatsAppBrandIcon className="w-5 h-5 shrink-0" />
          <span>WhatsApp</span>
        </button>
      )}
    </div>
  );
}
