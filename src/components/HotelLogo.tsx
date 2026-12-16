import { CLIENT_BRAND_ASSETS, CONTACT_INFO, hasConfiguredLogo } from '../data/hotelData';

interface HotelLogoProps {
  placement: 'header' | 'about' | 'footer';
}

export function HotelLogo({ placement }: HotelLogoProps) {
  const isConfigured = hasConfiguredLogo();

  if (!isConfigured) {
    return (
      <span className="font-serif text-lg font-semibold tracking-tight text-current">
        {CONTACT_INFO.brandFull}
      </span>
    );
  }

  if (placement === 'header') {
    return (
      <img
        src={CLIENT_BRAND_ASSETS.logoFile}
        alt={`${CONTACT_INFO.brandFull} logo`}
        className="h-12 sm:h-14 w-auto object-contain block"
      />
    );
  }

  if (placement === 'footer') {
    return (
      <img
        src={CLIENT_BRAND_ASSETS.logoFile}
        alt={`${CONTACT_INFO.brandFull} logo`}
        className="h-16 sm:h-20 w-auto object-contain block"
      />
    );
  }

  return (
    <div className="pb-5 border-b border-slate-200">
      <div className="inline-flex items-center justify-center rounded-xl bg-black px-3.5 py-2 border border-[#C8A152]/35 shadow-sm">
        <img
          src={CLIENT_BRAND_ASSETS.logoFile}
          alt={`${CONTACT_INFO.brandFull} logo`}
          className="h-16 sm:h-20 w-auto object-contain block"
        />
      </div>
    </div>
  );
}
