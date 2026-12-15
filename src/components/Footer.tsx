import { useState } from 'react';
import { Facebook, Globe, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, PageId } from '../data/hotelData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialPlaceholder = (network: string) => {
    setSocialNotice(
      `${network} link is a placeholder — official Span Inn & Suites by Alivaa profile URL will be added once confirmed.`
    );
  };

  return (
    <footer className="bg-pine-950 text-slate-200 border-t border-pine-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Hotel Identity */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-white tracking-wide">
              {CONTACT_INFO.brandFull}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Where comfort meets the charm of the mountains. 34 centrally heated and
              air-conditioned rooms and suites along the National Highway near Manali.
            </p>
            <p className="text-xs text-slate-400">
              [Hotel logo — placeholder, to be supplied by client]
            </p>
            <div className="pt-2">
              <p className="text-xs font-medium text-slate-400 mb-3">
                Follow us (placeholder social links)
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSocialPlaceholder('Instagram')}
                  aria-label="Instagram (placeholder link)"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialPlaceholder('Facebook')}
                  aria-label="Facebook (placeholder link)"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialPlaceholder('YouTube')}
                  aria-label="YouTube (placeholder link)"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <Youtube className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {socialNotice && (
                <p className="mt-3 text-xs text-saffron-100 bg-white/5 border border-white/10 rounded-lg px-3 py-2 leading-relaxed">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide">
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
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-base font-semibold text-white tracking-wide">
              Contact &amp; Phone Reservations
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-saffron-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-white tabular-nums">
                    <a
                      href={CONTACT_INFO.phonePrimaryHref}
                      className="hover:text-saffron-100 transition-colors"
                    >
                      {CONTACT_INFO.phonePrimary}
                    </a>
                    <span className="text-slate-500" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={CONTACT_INFO.phoneSecondaryHref}
                      className="hover:text-saffron-100 transition-colors"
                    >
                      {CONTACT_INFO.phoneSecondary}
                    </a>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{CONTACT_INFO.paymentNote}.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-saffron-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-saffron-500 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-saffron-500 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.websiteHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_INFO.websiteDisplay}
                </a>
              </li>
            </ul>
            <p className="text-xs text-slate-400 pt-1 tabular-nums">
              Standard check-in: {CONTACT_INFO.checkInTime} · Standard check-out:{' '}
              {CONTACT_INFO.checkOutTime}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; 2026 Span Inn &amp; Suites by Alivaa. All rights reserved.</p>
          <p>15 mile, Badagran Bihal, P.O. Katrain, Manali, Himachal Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
