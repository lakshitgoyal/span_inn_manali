import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
} from 'lucide-react';
import { CONTACT_INFO, OFFERS_PACKAGES, ROOM_CATEGORIES } from '../data/hotelData';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { AvailabilityDraft } from './HomePage';

interface ContactPageProps {
  initialDraft?: AvailabilityDraft | null;
}

interface CallbackFormState {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  checkOut?: string;
  guests?: string;
}

export function ContactPage({ initialDraft }: ContactPageProps) {
  const [form, setForm] = useState<CallbackFormState>({
    name: '',
    email: '',
    phone: '',
    checkIn: initialDraft?.checkIn ?? '',
    checkOut: initialDraft?.checkOut ?? '',
    guests: initialDraft?.guests ?? '2',
    interest: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<CallbackFormState | null>(null);
  const [whatsappDemoVisible, setWhatsappDemoVisible] = useState(false);

  useEffect(() => {
    if (initialDraft) {
      setForm((prev) => ({
        ...prev,
        checkIn: initialDraft.checkIn || prev.checkIn,
        checkOut: initialDraft.checkOut || prev.checkOut,
        guests: initialDraft.guests || prev.guests,
      }));
    }
  }, [initialDraft]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number so we can call you back.';
    }
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after the check-in date.';
    }
    if (form.guests) {
      const guestCount = Number(form.guests);
      if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 30) {
        nextErrors.guests = 'Please enter between 1 and 30 guests.';
      }
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRequest({ ...form });
  };

  const buildMailtoHref = (data: CallbackFormState) => {
    const subject = encodeURIComponent(
      `Callback Request – Span Inn & Suites by Alivaa (${data.name})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        data.checkIn ? `Preferred Check-in: ${data.checkIn}` : null,
        data.checkOut ? `Preferred Check-out: ${data.checkOut}` : null,
        data.guests ? `Number of Guests: ${data.guests}` : null,
        data.interest ? `Room / Package Interest: ${data.interest}` : null,
        data.message ? `Message:\n${data.message}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Direct Phone Reservations · {CONTACT_INFO.brandFull}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Contact &amp; Call to Book
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Bookings are made by phone only—this website does not take online payments. Call either
            of our reservation lines below to confirm your dates.{' '}
            <strong className="font-semibold text-saffron-100">
              {CONTACT_INFO.paymentNote}.
            </strong>
          </p>
        </div>
      </section>

      {/* Main Contact Details + Request a Callback Form */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Phone Reservations & Address */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Both Call to Book Numbers */}
              <div className="bg-pine-900 text-white rounded-xl p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-medium text-saffron-100">Phone Reservations Only</p>
                  <h2 className="font-serif text-2xl font-semibold text-white mt-1">
                    Call to Book Your Stay
                  </h2>
                </div>

                <div className="space-y-3">
                  <a
                    href={CONTACT_INFO.phonePrimaryHref}
                    className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors min-h-[46px]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Call to Book</span>
                    </span>
                    <span className="font-semibold tabular-nums">{CONTACT_INFO.phonePrimary}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneSecondaryHref}
                    className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors min-h-[46px]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="w-4 h-4 text-saffron-100 shrink-0" aria-hidden="true" />
                      <span>Call to Book</span>
                    </span>
                    <span className="font-semibold tabular-nums">
                      {CONTACT_INFO.phoneSecondary}
                    </span>
                  </a>
                </div>

                <p className="text-xs font-medium text-saffron-100 pt-1">
                  {CONTACT_INFO.paymentNote}.
                </p>
              </div>

              {/* Property Details Card */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-2xl font-semibold text-pine-950">
                  Hotel Contact Details
                </h2>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-slate-900">Address</dt>
                      <dd className="text-slate-600 mt-1 leading-relaxed">
                        {CONTACT_INFO.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-slate-900">Telephone</dt>
                      <dd className="text-slate-600 mt-1 space-y-1 tabular-nums">
                        <div>
                          <a
                            href={CONTACT_INFO.phonePrimaryHref}
                            className="hover:text-pine-900 underline-offset-2 hover:underline"
                          >
                            {CONTACT_INFO.phonePrimary}
                          </a>
                        </div>
                        <div>
                          <a
                            href={CONTACT_INFO.phoneSecondaryHref}
                            className="hover:text-pine-900 underline-offset-2 hover:underline"
                          >
                            {CONTACT_INFO.phoneSecondary}
                          </a>
                        </div>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-slate-900">Email</dt>
                      <dd className="text-slate-600 mt-1 break-all">
                        <a
                          href={`mailto:${CONTACT_INFO.email}`}
                          className="hover:text-pine-900 underline-offset-2 hover:underline"
                        >
                          {CONTACT_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe
                      className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-slate-900">Website &amp; 3D Valley Map</dt>
                      <dd className="text-slate-600 mt-1 space-y-1.5">
                        <div>
                          <a
                            href={CONTACT_INFO.websiteHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-pine-900 underline-offset-2 hover:underline"
                          >
                            {CONTACT_INFO.websiteDisplay}
                          </a>
                        </div>
                        <div>
                          <a
                            href={CONTACT_INFO.googleEarthHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-pine-900 hover:text-saffron-700 underline-offset-2 hover:underline"
                          >
                            <span>Open Google Earth 3D Project</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-slate-900">Standard Timings</dt>
                      <dd className="text-slate-600 mt-1 tabular-nums">
                        Check-in: {CONTACT_INFO.checkInTime} · Check-out:{' '}
                        {CONTACT_INFO.checkOutTime}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* WhatsApp Placeholder Button */}
                <div className="pt-5 border-t border-slate-200 space-y-3">
                  <button
                    type="button"
                    onClick={() => setWhatsappDemoVisible((prev) => !prev)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-pine-950 border border-slate-300 bg-snow-50 hover:bg-snow-100 rounded-lg transition-colors cursor-pointer min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-pine-800" aria-hidden="true" />
                    <span>WhatsApp {CONTACT_INFO.whatsappPlaceholder}</span>
                  </button>
                  {whatsappDemoVisible && (
                    <div className="rounded-lg bg-pine-50 border border-pine-100 p-3.5 text-xs text-pine-950 leading-relaxed">
                      <strong>WhatsApp placeholder:</strong> Direct WhatsApp chat will be linked
                      once the hotel confirms its official WhatsApp number. Please call{' '}
                      {CONTACT_INFO.phonePrimary} or {CONTACT_INFO.phoneSecondary} to book directly.
                    </div>
                  )}
                </div>
              </div>
            </aside>

            {/* Optional Request a Callback Form */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-xs font-medium text-pine-800 mb-1">
                  Optional · Prefer us to ring you?
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                  Request a Callback
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Share your phone number and preferred travel dates, and our team will call you
                  back to confirm availability. {CONTACT_INFO.paymentNote}.
                </p>
              </div>

              {submittedRequest ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl bg-pine-50 border border-pine-100 p-6 sm:p-7 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-pine-800 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-pine-950">
                        Callback Request Prepared
                      </h3>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold">{submittedRequest.name}</span>.
                        Your callback request on{' '}
                        <span className="font-semibold tabular-nums">
                          {submittedRequest.phone}
                        </span>{' '}
                        has been formatted for{' '}
                        <span className="font-semibold">{CONTACT_INFO.email}</span>. You can also
                        call us directly on {CONTACT_INFO.phonePrimary} or{' '}
                        {CONTACT_INFO.phoneSecondary}—{CONTACT_INFO.paymentNote.toLowerCase()}.
                      </p>
                    </div>
                  </div>

                  {submittedRequest.interest && (
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">Selected interest:</span>{' '}
                      {submittedRequest.interest}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedRequest)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors min-h-[42px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRequest(null);
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          checkIn: '',
                          checkOut: '',
                          guests: '2',
                          interest: '',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 bg-white hover:bg-snow-100 rounded-lg transition-colors cursor-pointer min-h-[42px]"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="callback-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="callback-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="callback-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="callback-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98000 00000"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="callback-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="callback-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="callback-guests"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Number of Guests (optional)
                      </label>
                      <input
                        id="callback-guests"
                        type="number"
                        min={1}
                        max={30}
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.guests && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.guests}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="callback-checkin"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Preferred Check-in (optional)
                      </label>
                      <input
                        id="callback-checkin"
                        type="date"
                        value={form.checkIn}
                        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="callback-checkout"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Preferred Check-out (optional)
                      </label>
                      <input
                        id="callback-checkout"
                        type="date"
                        min={form.checkIn || undefined}
                        value={form.checkOut}
                        onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.checkOut && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.checkOut}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="callback-interest"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Room Category or Package of Interest (optional)
                    </label>
                    <select
                      id="callback-interest"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pine-800 min-h-[44px]"
                    >
                      <option value="">General stay enquiry</option>
                      <optgroup label="Room Categories">
                        {ROOM_CATEGORIES.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name} ({room.size})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Packages & Offers">
                        {OFFERS_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.title}>
                            {pkg.title} — {pkg.price}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="callback-message"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Message or Preferred Call Time (optional)
                    </label>
                    <textarea
                      id="callback-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share a convenient time for us to call you back, or mention early check-in, dining, or family requests..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                    >
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                      <span>Request a Callback</span>
                    </button>
                    <p className="text-xs text-slate-500">
                      Email: {CONTACT_INFO.email} · {CONTACT_INFO.paymentNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Map Placeholder */}
          <div>
            <MapPlaceholder compact />
          </div>
        </div>
      </section>
    </div>
  );
}
