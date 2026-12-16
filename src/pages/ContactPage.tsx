import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppHref,
  CONTACT_INFO,
  isConfiguredUrl,
  SOCIAL_ACCOUNTS,
} from '../data/hotelData';
import { InstagramBrandIcon, WhatsAppBrandIcon } from '../components/BrandIcons';
import { DirectBookingActions } from '../components/DirectBookingActions';
import { InstagramQrCode } from '../components/InstagramQrCode';
import { LocationMap } from '../components/LocationMap';
import { AvailabilityDraft } from './HomePage';

interface ContactPageProps {
  initialDraft?: AvailabilityDraft | null;
  onOpenWhatsAppPanel: (message?: string) => void;
  enquiryFocusTick?: number;
}

type RoomRequirement =
  | 'Deluxe'
  | 'Premier'
  | 'Junior Family Suite'
  | 'Executive Family Suite'
  | 'Not sure';

const ROOM_REQUIREMENT_OPTIONS: { value: RoomRequirement; label: string }[] = [
  { value: 'Deluxe', label: 'Deluxe Room (300 sq ft)' },
  { value: 'Premier', label: 'Premier Room (350 sq ft)' },
  { value: 'Junior Family Suite', label: 'Junior Family Suite (550 sq ft)' },
  { value: 'Executive Family Suite', label: 'Executive Family Suite (750 sq ft)' },
  { value: 'Not sure', label: 'Not sure — please advise' },
];

interface EnquiryFormState {
  checkIn: string;
  checkOut: string;
  adults: string;
  childrenCount: string;
  childAges: string[];
  roomRequirement: RoomRequirement;
  roomsCount: string;
  fullName: string;
  phone: string;
  email: string;
  specialRequests: string;
}

interface FormErrors {
  checkIn?: string;
  checkOut?: string;
  adults?: string;
  childrenCount?: string;
  childAges?: string;
  roomsCount?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

interface ConfirmedEnquiry {
  referenceId: string;
  submittedAt: string;
  deliveryStatus: 'sent' | 'logged_delivery_pending' | 'logged_email_failed' | 'logged_locally';
  deliveryNote: string;
  data: {
    checkIn: string;
    checkOut: string;
    nights: number;
    adults: number;
    childrenCount: number;
    childAges: number[];
    roomRequirement: RoomRequirement;
    roomsCount: number;
    fullName: string;
    phone: string;
    email: string;
    specialRequests: string;
  };
}

const LOCAL_ENQUIRY_STORAGE_KEY = 'span_inn_enquiries_backup';

function computeNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  return diffMs > 0 ? Math.round(diffMs / (1000 * 60 * 60 * 24)) : 0;
}

function saveLocalEnquiryBackup(entry: ConfirmedEnquiry) {
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_ENQUIRY_STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as unknown[]) : [];
    const next = Array.isArray(existing) ? [entry, ...existing].slice(0, 25) : [entry];
    window.localStorage.setItem(LOCAL_ENQUIRY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore localStorage quota or private-browsing errors
  }
}

export function ContactPage({
  initialDraft,
  onOpenWhatsAppPanel,
  enquiryFocusTick = 0,
}: ContactPageProps) {
  const enquirySectionRef = useRef<HTMLDivElement | null>(null);
  const checkInInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<EnquiryFormState>({
    checkIn: initialDraft?.checkIn ?? '',
    checkOut: initialDraft?.checkOut ?? '',
    adults: initialDraft?.adults ?? '2',
    childrenCount: '0',
    childAges: [],
    roomRequirement: initialDraft?.roomRequirement ?? 'Not sure',
    roomsCount: '1',
    fullName: '',
    phone: '',
    email: '',
    specialRequests: initialDraft?.specialRequests ?? '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedEnquiry, setConfirmedEnquiry] = useState<ConfirmedEnquiry | null>(null);

  useEffect(() => {
    if (initialDraft) {
      setForm((prev) => ({
        ...prev,
        checkIn: initialDraft.checkIn || prev.checkIn,
        checkOut: initialDraft.checkOut || prev.checkOut,
        adults: initialDraft.adults || prev.adults,
        roomRequirement: initialDraft.roomRequirement || prev.roomRequirement,
        specialRequests: initialDraft.specialRequests || prev.specialRequests,
      }));
      setConfirmedEnquiry(null);
    }
  }, [initialDraft]);

  useEffect(() => {
    if (enquiryFocusTick > 0) {
      enquirySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        checkInInputRef.current?.focus({ preventScroll: true });
      }, 280);
    }
  }, [enquiryFocusTick]);

  const scrollToEnquiryForm = () => {
    setConfirmedEnquiry(null);
    enquirySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      checkInInputRef.current?.focus({ preventScroll: true });
    }, 280);
  };

  const handleChildrenCountChange = (rawValue: string) => {
    const parsed = rawValue === '' ? 0 : Math.max(0, Math.min(15, Math.floor(Number(rawValue))));
    const safeCount = Number.isFinite(parsed) ? parsed : 0;

    setForm((prev) => {
      const nextAges = Array.from({ length: safeCount }, (_, idx) => prev.childAges[idx] ?? '');
      return {
        ...prev,
        childrenCount: rawValue === '' ? '' : String(safeCount),
        childAges: nextAges,
      };
    });
  };

  const handleChildAgeChange = (index: number, value: string) => {
    setForm((prev) => {
      const nextAges = [...prev.childAges];
      nextAges[index] = value;
      return { ...prev, childAges: nextAges };
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.checkIn) {
      nextErrors.checkIn = 'Please choose your check-in date.';
    }
    if (!form.checkOut) {
      nextErrors.checkOut = 'Please choose your check-out date.';
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after your check-in date.';
    }

    const adultsNum = Number(form.adults);
    if (!form.adults || !Number.isInteger(adultsNum) || adultsNum < 1 || adultsNum > 40) {
      nextErrors.adults = 'Please enter at least 1 adult (maximum 40).';
    }

    const childrenNum = form.childrenCount === '' ? 0 : Number(form.childrenCount);
    if (!Number.isInteger(childrenNum) || childrenNum < 0 || childrenNum > 15) {
      nextErrors.childrenCount = 'Number of children must be 0 or more (maximum 15).';
    } else if (childrenNum > 0) {
      const invalidAge = form.childAges.slice(0, childrenNum).some((ageStr) => {
        if (ageStr.trim() === '') return true;
        const ageNum = Number(ageStr);
        return !Number.isInteger(ageNum) || ageNum < 0 || ageNum > 17;
      });
      if (invalidAge || form.childAges.length < childrenNum) {
        nextErrors.childAges = 'Please enter an age (0–17 years) for each child.';
      }
    }

    const roomsNum = Number(form.roomsCount);
    if (!form.roomsCount || !Number.isInteger(roomsNum) || roomsNum < 1 || roomsNum > 20) {
      nextErrors.roomsCount = 'Please enter at least 1 room.';
    }

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!form.phone.trim() || form.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const childrenCount = form.childrenCount === '' ? 0 : Number(form.childrenCount);
    const childAges = form.childAges.slice(0, childrenCount).map((age) => Number(age));
    const adults = Number(form.adults);
    const roomsCount = Number(form.roomsCount);
    const nights = computeNights(form.checkIn, form.checkOut);

    const payload = {
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      adults,
      childrenCount,
      childAges,
      roomRequirement: form.roomRequirement,
      roomsCount,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      specialRequests: form.specialRequests.trim(),
    };

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        submittedAt?: string;
        deliveryStatus?: 'sent' | 'logged_delivery_pending' | 'logged_email_failed';
        deliveryNote?: string;
        errors?: FormErrors;
        message?: string;
      } | null;

      if (!response.ok || !body?.ok) {
        if (body?.errors) {
          setErrors(body.errors);
          setIsSubmitting(false);
          return;
        }
        throw new Error(body?.message || 'Unable to reach enquiry service.');
      }

      const confirmed: ConfirmedEnquiry = {
        referenceId: body.referenceId || `SIM-${Date.now().toString(36).toUpperCase()}`,
        submittedAt: body.submittedAt || new Date().toISOString(),
        deliveryStatus: body.deliveryStatus || 'logged_delivery_pending',
        deliveryNote:
          body.deliveryNote ||
          'Your booking enquiry has been safely logged. Our team will reach out via phone or WhatsApp.',
        data: {
          ...payload,
          nights,
          roomRequirement: payload.roomRequirement,
        },
      };

      saveLocalEnquiryBackup(confirmed);
      setConfirmedEnquiry(confirmed);
    } catch {
      const fallbackReference = `SIM-${Date.now().toString(36).toUpperCase()}`;
      const confirmed: ConfirmedEnquiry = {
        referenceId: fallbackReference,
        submittedAt: new Date().toISOString(),
        deliveryStatus: 'logged_locally',
        deliveryNote:
          'Your enquiry summary has been saved locally in your browser. For immediate confirmation, please tap WhatsApp or Call Now below with your reference ID.',
        data: {
          ...payload,
          nights,
          roomRequirement: payload.roomRequirement,
        },
      };

      saveLocalEnquiryBackup(confirmed);
      setConfirmedEnquiry(confirmed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppSummaryMessage = (confirmed: ConfirmedEnquiry): string => {
    const d = confirmed.data;
    const childPart =
      d.childrenCount > 0
        ? `, ${d.childrenCount} child(ren) aged ${d.childAges.join(', ')} yr`
        : '';
    return `Hello, I've submitted enquiry ${confirmed.referenceId} for Span Inn & Suites Manali (${d.checkIn} to ${d.checkOut}, ${d.roomsCount} room(s) — ${d.roomRequirement}, ${d.adults} adult(s)${childPart}). Guest: ${d.fullName} (${d.phone}).`;
  };

  const buildMailtoHref = (confirmed: ConfirmedEnquiry): string => {
    const d = confirmed.data;
    const targetEmail =
      CONTACT_INFO.bookingContactEmail.includes('@')
        ? CONTACT_INFO.bookingContactEmail
        : CONTACT_INFO.email;
    const subject = encodeURIComponent(
      `Booking Enquiry ${confirmed.referenceId} – Span Inn & Suites by Alivaa (${d.fullName})`
    );
    const childLine =
      d.childrenCount > 0
        ? `${d.childrenCount} (ages: ${d.childAges.map((a) => `${a} yr`).join(', ')})`
        : '0';
    const body = encodeURIComponent(
      [
        `Reference ID: ${confirmed.referenceId}`,
        `Guest Name: ${d.fullName}`,
        `Phone: ${d.phone}`,
        `Email: ${d.email}`,
        `Check-in: ${d.checkIn}`,
        `Check-out: ${d.checkOut} (${d.nights} night${d.nights === 1 ? '' : 's'})`,
        `Adults: ${d.adults}`,
        `Children: ${childLine}`,
        `Room Requirement: ${d.roomRequirement}`,
        `Number of Rooms: ${d.roomsCount}`,
        `Special Requests: ${d.specialRequests || 'None'}`,
      ].join('\n')
    );
    return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const liveWhatsAppHref = buildWhatsAppHref();
  const instagramUrl =
    SOCIAL_ACCOUNTS.find((account) => account.id === 'instagram')?.url ??
    'https://www.instagram.com/spaninnmanali/';
  const parsedChildrenCount = Math.max(
    0,
    Math.min(15, Number(form.childrenCount || 0) || 0)
  );

  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Direct Phone &amp; WhatsApp Reservations · {CONTACT_INFO.brandFull}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Contact &amp; Direct Reservations
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            This website does not take online payments—all bookings are completed directly by phone
            or WhatsApp. Check availability with our enquiry form or contact our reservations desk
            directly.{' '}
            <strong className="font-semibold text-saffron-100">
              {CONTACT_INFO.paymentNote}.
            </strong>
          </p>

          <div className="mt-7">
            <DirectBookingActions
              variant="saffron"
              onCheckAvailability={scrollToEnquiryForm}
              onOpenWhatsAppPanel={onOpenWhatsAppPanel}
            />
          </div>
        </div>
      </section>

      {/* Main Contact Details + Booking Enquiry Form */}
      <section className="py-12 sm:py-16 bg-snow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Phone & WhatsApp Reservations + Property Address */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Both Call Now Numbers + WhatsApp */}
              <div className="bg-pine-900 text-white rounded-xl p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-medium text-saffron-100">
                    Phone &amp; WhatsApp Reservations
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-white mt-1">
                    Call Now or Message on WhatsApp
                  </h2>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-5">
                  <div className="flex-1 min-w-0 space-y-3">
                    <a
                      href={CONTACT_INFO.phonePrimaryHref}
                      className="w-full inline-flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-medium text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors min-h-[46px]"
                    >
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Call Now</span>
                      </span>
                      <span className="font-semibold tabular-nums whitespace-nowrap">
                        {CONTACT_INFO.phonePrimary}
                      </span>
                    </a>

                    <a
                      href={CONTACT_INFO.phoneSecondaryHref}
                      className="w-full inline-flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors min-h-[46px]"
                    >
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <Phone className="w-4 h-4 text-saffron-100 shrink-0" aria-hidden="true" />
                        <span>Call Now</span>
                      </span>
                      <span className="font-semibold tabular-nums whitespace-nowrap">
                        {CONTACT_INFO.phoneSecondary}
                      </span>
                    </a>

                    {liveWhatsAppHref ? (
                      <a
                        href={liveWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors min-h-[46px]"
                      >
                        <span className="inline-flex items-center gap-2 shrink-0">
                          <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                          <span>WhatsApp</span>
                        </span>
                        <span className="font-semibold tabular-nums whitespace-nowrap">
                          {CONTACT_INFO.whatsappNumber}
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenWhatsAppPanel(CONTACT_INFO.whatsappDefaultMessage)}
                        className="w-full inline-flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-medium text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-lg transition-colors cursor-pointer min-h-[46px]"
                      >
                        <span className="inline-flex items-center gap-2 shrink-0">
                          <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                          <span>WhatsApp</span>
                        </span>
                        <span className="text-xs font-medium text-white/90">
                          Message Us
                        </span>
                      </button>
                    )}

                    {/* Mobile-only clickable Instagram link (QR shown beside buttons on desktop) */}
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="md:hidden w-full inline-flex items-center justify-between gap-2.5 px-4 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors min-h-[46px]"
                    >
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <InstagramBrandIcon className="w-4 h-4 text-saffron-100 shrink-0" />
                        <span>Follow on Instagram</span>
                      </span>
                      <span className="text-xs font-medium text-slate-200">@spaninnmanali</span>
                    </a>
                  </div>

                  {/* Desktop-only Instagram QR code beside Call Now & WhatsApp */}
                  <InstagramQrCode theme="dark" />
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
                      <dt className="font-semibold text-slate-900">Email &amp; Booking Desk</dt>
                      <dd className="text-slate-600 mt-1 space-y-1 break-all">
                        <div>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="hover:text-pine-900 underline-offset-2 hover:underline"
                          >
                            {CONTACT_INFO.email}
                          </a>
                        </div>
                        {CONTACT_INFO.bookingContactEmail.includes('@') && (
                          <p className="text-xs text-slate-500 break-normal">
                            Bookings: {CONTACT_INFO.bookingContactEmail}
                            {CONTACT_INFO.backupBookingEmail.includes('@')
                              ? ` · Backup: ${CONTACT_INFO.backupBookingEmail}`
                              : ''}
                          </p>
                        )}
                      </dd>
                    </div>
                  </div>

                  {isConfiguredUrl(CONTACT_INFO.googleEarthHref) && (
                    <div className="flex items-start gap-3.5">
                      <Globe
                        className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-semibold text-slate-900">3D Valley Map</dt>
                        <dd className="text-slate-600 mt-1">
                          <a
                            href={CONTACT_INFO.googleEarthHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-pine-900 hover:text-saffron-700 underline-offset-2 hover:underline"
                          >
                            <span>Open Google Earth 3D Project</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </dd>
                      </div>
                    </div>
                  )}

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
              </div>
            </aside>

            {/* Booking Enquiry Form Section */}
            <div
              id="booking-enquiry"
              ref={enquirySectionRef}
              className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 scroll-mt-24"
            >
              <div className="mb-6 pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-pine-800 mb-1">
                    Direct Rates &amp; Room Availability
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine-950">
                    Booking Enquiry
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Share your stay dates, party size, and preferred room category for our best
                    direct rates. {CONTACT_INFO.paymentNote}.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollToEnquiryForm}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-saffron-600 hover:bg-saffron-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Check Availability &amp; Best Direct Rates</span>
                </button>
              </div>

              {confirmedEnquiry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl bg-pine-50 border border-pine-100 p-6 sm:p-7 space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-pine-800 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-pine-800 tabular-nums">
                        Reference ID: {confirmedEnquiry.referenceId}
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine-950">
                        Booking Enquiry Recorded
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        Thank you,{' '}
                        <span className="font-semibold">{confirmedEnquiry.data.fullName}</span>.{' '}
                        {confirmedEnquiry.deliveryNote}
                      </p>
                    </div>
                  </div>

                  {/* Detailed Confirmation Summary */}
                  <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-3 text-sm">
                    <h4 className="font-semibold text-pine-950">Your Enquiry Summary</h4>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-slate-700">
                      <div>
                        <dt className="text-xs text-slate-500">Check-in Date</dt>
                        <dd className="font-medium tabular-nums">
                          {confirmedEnquiry.data.checkIn}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Check-out Date</dt>
                        <dd className="font-medium tabular-nums">
                          {confirmedEnquiry.data.checkOut} ({confirmedEnquiry.data.nights} night
                          {confirmedEnquiry.data.nights === 1 ? '' : 's'})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Adults &amp; Children</dt>
                        <dd className="font-medium">
                          {confirmedEnquiry.data.adults} adult
                          {confirmedEnquiry.data.adults === 1 ? '' : 's'}
                          {confirmedEnquiry.data.childrenCount > 0
                            ? `, ${confirmedEnquiry.data.childrenCount} child${confirmedEnquiry.data.childrenCount === 1 ? '' : 'ren'} (ages: ${confirmedEnquiry.data.childAges.map((a) => `${a} yr`).join(', ')})`
                            : ', 0 children'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Room Requirement &amp; Count</dt>
                        <dd className="font-medium">
                          {confirmedEnquiry.data.roomsCount} ×{' '}
                          {confirmedEnquiry.data.roomRequirement}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Contact Phone</dt>
                        <dd className="font-medium tabular-nums">{confirmedEnquiry.data.phone}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email Address</dt>
                        <dd className="font-medium break-all">{confirmedEnquiry.data.email}</dd>
                      </div>
                    </dl>
                    {confirmedEnquiry.data.specialRequests && (
                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-xs text-slate-500">Special Requests</p>
                        <p className="text-slate-700 mt-0.5">
                          {confirmedEnquiry.data.specialRequests}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <DirectBookingActions
                      variant="pine"
                      showPaymentNote
                      whatsappMessage={buildWhatsAppSummaryMessage(confirmedEnquiry)}
                      onOpenWhatsAppPanel={onOpenWhatsAppPanel}
                    />

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildMailtoHref(confirmedEnquiry)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-pine-950 border border-slate-300 bg-white hover:bg-snow-100 rounded-lg transition-colors min-h-[42px]"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send Copy via Email Client</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedEnquiry(null);
                          setForm({
                            checkIn: '',
                            checkOut: '',
                            adults: '2',
                            childrenCount: '0',
                            childAges: [],
                            roomRequirement: 'Not sure',
                            roomsCount: '1',
                            fullName: '',
                            phone: '',
                            email: '',
                            specialRequests: '',
                          });
                        }}
                        className="px-4 py-2.5 text-sm font-medium text-pine-900 border border-slate-300 bg-white hover:bg-snow-100 rounded-lg transition-colors cursor-pointer min-h-[42px]"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800 flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Row 1: Check-in & Check-out dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-checkin"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Check-in Date *
                      </label>
                      <input
                        ref={checkInInputRef}
                        id="enquiry-checkin"
                        type="date"
                        required
                        value={form.checkIn}
                        onChange={(e) => {
                          const nextCheckIn = e.target.value;
                          setForm((prev) => ({
                            ...prev,
                            checkIn: nextCheckIn,
                            checkOut:
                              prev.checkOut && prev.checkOut <= nextCheckIn ? '' : prev.checkOut,
                          }));
                        }}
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

                  {/* Row 2: Number of adults & Number of children */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-adults"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Number of Adults *
                      </label>
                      <input
                        id="enquiry-adults"
                        type="number"
                        required
                        min={1}
                        max={40}
                        value={form.adults}
                        onChange={(e) => setForm({ ...form, adults: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.adults && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.adults}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-children"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Number of Children
                      </label>
                      <input
                        id="enquiry-children"
                        type="number"
                        min={0}
                        max={15}
                        value={form.childrenCount}
                        onChange={(e) => handleChildrenCountChange(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.childrenCount && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.childrenCount}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Dynamic Child Age Fields */}
                  {parsedChildrenCount > 0 && (
                    <div className="rounded-lg bg-snow-50 border border-slate-200 p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-pine-950">
                          <Users className="w-4 h-4 text-saffron-600 shrink-0" aria-hidden="true" />
                          <span>Age of Each Child *</span>
                        </div>
                        <span className="text-xs text-slate-500">
                          Children below 5 years stay free
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {Array.from({ length: parsedChildrenCount }, (_, idx) => (
                          <div key={`child-age-${idx}`}>
                            <label
                              htmlFor={`enquiry-child-age-${idx}`}
                              className="block text-xs font-medium text-slate-700 mb-1"
                            >
                              Child {idx + 1} Age (yrs)
                            </label>
                            <input
                              id={`enquiry-child-age-${idx}`}
                              type="number"
                              required
                              min={0}
                              max={17}
                              placeholder="e.g. 6"
                              value={form.childAges[idx] ?? ''}
                              onChange={(e) => handleChildAgeChange(idx, e.target.value)}
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[40px]"
                            />
                          </div>
                        ))}
                      </div>

                      {errors.childAges && (
                        <p className="text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.childAges}</span>
                        </p>
                      )}
                    </div>
                  )}

                  {/* Row 3: Room requirements & Number of rooms */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-room-requirement"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Room Requirements *
                      </label>
                      <select
                        id="enquiry-room-requirement"
                        value={form.roomRequirement}
                        onChange={(e) =>
                          setForm({ ...form, roomRequirement: e.target.value as RoomRequirement })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-pine-800 min-h-[44px]"
                      >
                        {ROOM_REQUIREMENT_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-rooms-count"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Number of Rooms *
                      </label>
                      <input
                        id="enquiry-rooms-count"
                        type="number"
                        required
                        min={1}
                        max={20}
                        value={form.roomsCount}
                        onChange={(e) => setForm({ ...form, roomsCount: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.roomsCount && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.roomsCount}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 4: Full name & Phone number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-fullname"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-fullname"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800 min-h-[44px]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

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
                  </div>

                  {/* Row 5: Email address */}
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

                  {/* Row 6: Special requests (optional) */}
                  <div>
                    <label
                      htmlFor="enquiry-special-requests"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Special Requests (optional)
                    </label>
                    <textarea
                      id="enquiry-special-requests"
                      rows={3}
                      value={form.specialRequests}
                      onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      placeholder="Share package interest, airport/Volvo transfer notes, room preferences, dietary requests, or preferred call time..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pine-800"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-pine-900 hover:bg-pine-800 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[46px]"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{isSubmitting ? 'Submitting Enquiry…' : 'Send Booking Enquiry'}</span>
                    </button>
                    <p className="text-xs text-slate-500">
                      Bookings completed by phone or WhatsApp · {CONTACT_INFO.paymentNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Location & Directions */}
          <div>
            <LocationMap compact />
          </div>
        </div>
      </section>
    </div>
  );
}
