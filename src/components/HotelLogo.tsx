import { CLIENT_BRAND_ASSETS, CONTACT_INFO, hasConfiguredLogo } from '../data/hotelData';

interface HotelLogoProps {
  placement: 'header' | 'about';
}

export function HotelLogo({ placement }: HotelLogoProps) {
  const isConfigured = hasConfiguredLogo();

  if (placement === 'header') {
    return (
      <span className="inline-flex items-center gap-2.5">
        {isConfigured ? (
          <img
            src={CLIENT_BRAND_ASSETS.logoFile}
            alt={`${CONTACT_INFO.brandFull} logo`}
            className="h-9 w-auto object-contain shrink-0"
          />
        ) : (
          <span
            aria-label={`${CONTACT_INFO.brandFull} ${CLIENT_BRAND_ASSETS.logoFile}`}
            title={CLIENT_BRAND_ASSETS.logoFile}
            className="inline-flex items-center justify-center px-2 h-8 rounded-md border border-pine-200 bg-pine-50 text-[11px] font-medium text-pine-900 whitespace-nowrap shrink-0"
          >
            {CLIENT_BRAND_ASSETS.logoFile}
          </span>
        )}
        <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-pine-950 whitespace-nowrap">
          {CONTACT_INFO.brandShort}
        </span>
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4 pb-5 border-b border-slate-200">
      {isConfigured ? (
        <img
          src={CLIENT_BRAND_ASSETS.logoFile}
          alt={`${CONTACT_INFO.brandFull} logo`}
          className="h-14 w-auto object-contain shrink-0"
        />
      ) : (
        <div
          aria-label={`${CONTACT_INFO.brandFull} ${CLIENT_BRAND_ASSETS.logoFile}`}
          className="inline-flex items-center justify-center px-3.5 h-12 rounded-lg border border-pine-200 bg-pine-50 text-xs font-medium text-pine-900 shrink-0"
        >
          {CLIENT_BRAND_ASSETS.logoFile}
        </div>
      )}
      <div>
        <p className="font-serif text-lg font-semibold text-pine-950 leading-snug">
          {CONTACT_INFO.brandFull}
        </p>
        <p className="text-xs text-slate-600">National Highway · Katrain, Manali</p>
      </div>
    </div>
  );
}
