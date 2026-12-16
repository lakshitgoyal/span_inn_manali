import { Mail, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppHref,
  CONTACT_INFO,
  isConfiguredUrl,
  NAV_ITEMS,
  PageId,
  SOCIAL_ACCOUNTS,
} from '../data/hotelData';
import {
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
  YouTubeBrandIcon,
} from './BrandIcons';
import { HotelLogo } from './HotelLogo';
import { InstagramQrCode } from './InstagramQrCode';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

function renderSocialIcon(id: (typeof SOCIAL_ACCOUNTS)[number]['id']) {
  if (id === 'instagram') return <InstagramBrandIcon className="w-4 h-4 shrink-0" />;
  if (id === 'facebook') return <FacebookBrandIcon className="w-4 h-4 shrink-0" />;
  return <YouTubeBrandIcon className="w-4 h-4 shrink-0" />;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black text-stone-300 border-t border-[#C8A152]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Hotel Logo & Follow Us */}
          <div className="lg:col-span-5 space-y-4">
            <HotelLogo placement="footer" />
            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              Where comfort meets the charm of the mountains. 34 centrally heated and
              air-conditioned rooms and suites along the National Highway near Manali.
            </p>

            <div className="pt-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5C272]">
                Follow Us
              </h3>
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <ul className="space-y-2.5 text-xs text-stone-300">
                  {SOCIAL_ACCOUNTS.map((account) => {
                    const isLive = isConfiguredUrl(account.url);
                    return (
                      <li key={account.id}>
                        <a
                          href={isLive ? account.url : `#${account.id}`}
                          target={isLive ? '_blank' : undefined}
                          rel={isLive ? 'noopener noreferrer' : undefined}
                          onClick={(e) => {
                            if (!isLive) {
                              e.preventDefault();
                            }
                          }}
                          aria-label={`Follow Span Inn & Suites by Alivaa on ${account.name}`}
                          className="inline-flex items-center gap-2.5 text-stone-200 hover:text-[#E5C272] transition-colors"
                        >
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#C8A152]/30 bg-white/5 text-[#E5C272] shrink-0">
                            {renderSocialIcon(account.id)}
                          </span>
                          <span className="font-medium text-white">{account.name}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <InstagramQrCode theme="dark" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E5C272] tracking-wide">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-stone-300 hover:text-[#E5C272] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#E5C272] tracking-wide">
              Contact &amp; Direct Reservations
            </h3>
            <ul className="space-y-3.5 text-sm text-stone-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-white tabular-nums">
                    <a
                      href={CONTACT_INFO.phonePrimaryHref}
                      className="hover:text-[#E5C272] transition-colors"
                    >
                      {CONTACT_INFO.phonePrimary}
                    </a>
                    <span className="text-stone-500" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={CONTACT_INFO.phoneSecondaryHref}
                      className="hover:text-[#E5C272] transition-colors"
                    >
                      {CONTACT_INFO.phoneSecondary}
                    </a>
                  </div>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Phone &amp; WhatsApp bookings · {CONTACT_INFO.paymentNote}.
                  </p>
                </div>
              </li>
              {(() => {
                const whatsappHref = buildWhatsAppHref();
                return whatsappHref ? (
                  <li className="flex items-start gap-3">
                    <WhatsAppBrandIcon className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-[#4ADE80] transition-colors tabular-nums"
                    >
                      WhatsApp: {CONTACT_INFO.whatsappNumber}
                    </a>
                  </li>
                ) : null;
              })()}
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#E5C272] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
            <p className="text-xs text-stone-400 pt-1 tabular-nums">
              Standard check-in: {CONTACT_INFO.checkInTime} · Standard check-out:{' '}
              {CONTACT_INFO.checkOutTime}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-400">
          <p>&copy; 2026 Span Inn &amp; Suites by Alivaa. All rights reserved.</p>
          <p>15 mile, Badagran Bihal, P.O. Katrain, Manali, Himachal Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
