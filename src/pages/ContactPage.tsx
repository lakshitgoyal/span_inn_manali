import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, ROOMS_DATA } from '../data/hotelData';
import { MapPlaceholder } from '../components/MapPlaceholder';

interface ContactPageProps {
  initialRoomPreference?: string;
}

interface EnquiryFormState {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomPreference: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export function ContactPage({ initialRoomPreference = '' }: ContactPageProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomPreference: initialRoomPreference,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryFormState | null>(null);
  const [whatsappDemoVisible, setWhatsappDemoVisible] = useState(false);

  useEffect(() => {
    if (initialRoomPreference) {
      setForm((prev) => ({ ...prev, roomPreference: initialRoomPreference }));
    }
  }, [initialRoomPreference]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.checkIn) {
      nextErrors.checkIn = 'Please select your check-in date.';
    }
    if (!form.checkOut) {
      nextErrors.checkOut = 'Please select your check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after the check-in date.';
    }
    const guestCount = Number(form.guests);
    if (!form.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 30) {
      nextErrors.guests = 'Please enter between 1 and 30 guests.';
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
    setSubmittedEnquiry({ ...form });
  };

  const buildMailtoHref = (data: EnquiryFormState) => {
    const subject = encodeURIComponent(
      `Stay Enquiry – Span Inn & Suites, Manali (${data.checkIn} to ${data.checkOut})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Check-in: ${data.checkIn}`,
        `Check-out: ${data.checkOut}`,
        `Number of Guests: ${data.guests}`,
        data.roomPreference ? `Room Preference: ${data.roomPreference}` : null,
        data.message ? `Message:\n${data.message}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${CONTACT_INFO.emailRaw}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Reservations &amp; Guest Assistance
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Contact &amp; Booking
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Enquire about room availability, family stays, or nearby Kullu Valley adventures. Our
            team will respond promptly to help plan your visit to Manali.
          </p>
        </div>
      </section>

      {/* Main Contact Details + Enquiry Form */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Contact Details Card */}
            <aside className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-pine-950">
                  Reach Span Inn &amp; Suites
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  [Contact details below use clearly labelled demo placeholders awaiting final
                  client confirmation]
                </p>
              </div>

              <dl className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">Address</dt>
                    <dd className="text-slate-600 mt-1 leading-relaxed">{CONTACT_INFO.address}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">Phone</dt>
                    <dd className="text-slate-600 mt-1 tabular-nums">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="hover:text-pine-900 underline-offset-2 hover:underline"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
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
                        href={`mailto:${CONTACT_INFO.emailRaw}`}
                        className="hover:text-pine-900 underline-offset-2 hover:underline"
                      >
                        {CONTACT_INFO.emailDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900">Check-in &amp; Check-out</dt>
                    <dd className="text-slate-600 mt-1 tabular-nums">
                      {CONTACT_INFO.checkInOutDisplay}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* WhatsApp Demo Button */}
              <div className="pt-5 border-t border-slate-200 space-y-3">
                <button
                  type="button"
                  onClick={() => setWhatsappDemoVisible((prev) => !prev)}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-white bg-pine-800 hover:bg-pine-900 rounded-lg transition-colors cursor-pointer min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry {CONTACT_INFO.whatsappDisplay}</span>
                </button>
                {whatsappDemoVisible && (
                  <div className="rounded-lg bg-pine-50 border border-pine-100 p-3.5 text-xs text-pine-950 leading-relaxed">
                    <strong>WhatsApp placeholder:</strong> Direct WhatsApp chat will open once the
                    client supplies their confirmed business number. In the meantime, please submit
                    your dates using the enquiry form alongside.
                  </div>
                )}
              </div>
            </aside>

            {/* Stay Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                  Send a Booking Enquiry
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Enquiries are prepared for {CONTACT_INFO.emailDisplay}. Fields marked with * are
                  required.
                </p>
              </div>

              {submittedEnquiry ? (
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
                        Enquiry Ready for Span Inn &amp; Suites, Manali
                      </h3>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold">{submittedEnquiry.name}</span>.
                        Your stay request from{' '}
                        <span className="font-semibold tabular-nums">
                          {submittedEnquiry.checkIn}
                        </span>{' '}
                        to{' '}
                        <span className="font-semibold tabular-nums">
                          {submittedEnquiry.checkOut}
                        </span>{' '}
                        for{' '}
                        <span className="font-semibold tabular-nums">
                          {submittedEnquiry.guests}
                        </span>{' '}
                        {Number(submittedEnquiry.guests) === 1 ? 'guest' : 'guests'} has been
                        captured for our placeholder inbox ({CONTACT_INFO.emailRaw}).
                      </p>
                    </div>
                  </div>

                  {submittedEnquiry.roomPreference && (
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">Preferred room:</span>{' '}
                      {submittedEnquiry.roomPreference}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedEnquiry)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pine-900 hover:bg-pine-800 rounded-lg transition-colors min-h-[42px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedEnquiry(null);
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          checkIn: '',
                          checkOut: '',
                          guests: '2',
                          roomPreference: '',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 bg-white hover:bg-snow-100 rounded-lg transition-colors cursor-pointer min-h-[42px]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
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
                        htmlFor="enquiry-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="enquiry-phone"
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

                    <div>
                      <label
                        htmlFor="enquiry-guests"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Number of Guests *
                      </label>
                      <input
                        id="enquiry-guests"
                        type="number"
                        min={1}
                        max={30}
                        required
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
                        htmlFor="enquiry-checkin"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Check-in Date *
                      </label>
                      <input
                        id="enquiry-checkin"
                        type="date"
                        required
                        value={form.checkIn}
                        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.checkIn && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.checkIn}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-checkout"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Check-out Date *
                      </label>
                      <input
                        id="enquiry-checkout"
                        type="date"
                        required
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
                      htmlFor="enquiry-room"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Preferred Room or Suite (optional)
                    </label>
                    <select
                      id="enquiry-room"
                      value={form.roomPreference}
                      onChange={(e) => setForm({ ...form, roomPreference: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pine-800 min-h-[44px]"
                    >
                      <option value="">No specific preference yet</option>
                      {ROOMS_DATA.map((room) => (
                        <option key={room.id} value={room.name}>
                          {room.name} — {room.priceLabel}
                        </option>
                      ))}
                      <option value="Group / Multiple Rooms Enquiry">
                        Group / Multiple Rooms Enquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Message or Special Requests
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Let us know if you are travelling with children, need airport/bus transfers, or would like guidance on Dobhi paragliding and rafting..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Booking Enquiry</span>
                    </button>
                    <p className="text-xs text-slate-500">
                      Demo submission goes to placeholder email: {CONTACT_INFO.emailRaw}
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
