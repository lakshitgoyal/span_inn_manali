import { CLIENT_BRAND_ASSETS, SOCIAL_ACCOUNTS } from '../data/hotelData';

interface InstagramQrCodeProps {
  theme?: 'dark' | 'light';
}

const INSTAGRAM_URL =
  SOCIAL_ACCOUNTS.find((account) => account.id === 'instagram')?.url ??
  'https://www.instagram.com/spaninnmanali/';

export function InstagramQrCode({ theme = 'dark' }: InstagramQrCodeProps) {
  const captionColor = theme === 'dark' ? 'text-slate-300' : 'text-slate-600';

  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow Span Inn & Suites Manali on Instagram (@spaninnmanali)"
      className="hidden md:flex flex-col items-center gap-2 shrink-0 group focus:outline-none"
    >
      <div className="w-[128px] h-[128px] rounded-xl overflow-hidden border border-white/20 bg-white shadow-md transition-transform group-hover:scale-[1.03]">
        <img
          src={CLIENT_BRAND_ASSETS.instagramQrFile}
          alt="Instagram QR code for @spaninnmanali — Span Inn & Suites by Alivaa"
          width={128}
          height={128}
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <span className={`text-xs text-center leading-snug max-w-[140px] ${captionColor}`}>
        Scan to follow us on Instagram.
      </span>
    </a>
  );
}
