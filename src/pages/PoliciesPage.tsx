import { Baby, Ban, Clock, FileCheck2, ShieldAlert } from 'lucide-react';
import { CONTACT_INFO, POLICIES_DATA } from '../data/hotelData';
import { DirectBookingActions } from '../components/DirectBookingActions';

interface PoliciesPageProps {
  onOpenWhatsAppPanel: (message?: string) => void;
  onOpenBookingEnquiry: () => void;
}

export function PoliciesPage({
  onOpenWhatsAppPanel,
  onOpenBookingEnquiry,
}: PoliciesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-pine-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-saffron-100 mb-3">
            Guest Guidelines · Span Inn &amp; Suites by Alivaa
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Hotel Policies
          </h1>
          <p className="text-base text-slate-200 mt-4 max-w-2xl leading-relaxed">
            Clear guidelines for cancellations, check-in timings, children, pets, and guest
            identification so you can plan your stay with confidence.
          </p>
        </div>
      </section>

      {/* Policies Content */}
      <section className="py-14 sm:py-20 bg-snow-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Cancellation Policy Table */}
          <article className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-200 flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-pine-50 border border-pine-100 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5 text-saffron-600" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-pine-950">
                  Cancellation Policy
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Cancellation charges depend on how far in advance of your check-in date the
                  request is received.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-snow-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-3.5 px-6 sm:px-8">Notice Period Before Check-in</th>
                    <th className="py-3.5 px-6 sm:px-8">Cancellation Charge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {POLICIES_DATA.cancellationTiers.map((tier) => (
                    <tr key={tier.window} className="hover:bg-snow-50/70 transition-colors">
                      <td className="py-4 px-6 sm:px-8 font-medium text-slate-900 tabular-nums">
                        {tier.window}
                      </td>
                      <td className="py-4 px-6 sm:px-8 text-slate-700 tabular-nums">
                        {tier.charge}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Check-in, Child, Pet & ID Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Check-in & Check-out */}
            <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-pine-950">
                  Check-in &amp; Check-out
                </h2>
              </div>
              <p className="text-sm font-semibold text-pine-900 tabular-nums">
                Check-in: {CONTACT_INFO.checkInTime} · Check-out: {CONTACT_INFO.checkOutTime}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {POLICIES_DATA.checkInPolicy}
              </p>
            </article>

            {/* Child & Pet Policies */}
            <article className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Baby className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-semibold text-pine-950">Child Policy</h2>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {POLICIES_DATA.childPolicy}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-3">
                  <Ban className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-semibold text-pine-950">Pets</h2>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{POLICIES_DATA.petPolicy}</p>
              </div>
            </article>

            {/* Government ID & Admission */}
            <article className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <FileCheck2 className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-pine-950">
                  ID Requirements &amp; Admission
                </h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {POLICIES_DATA.idRequirements}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {POLICIES_DATA.admissionRights}
              </p>
            </article>
          </div>

          {/* Direct Support Strip */}
          <div className="rounded-xl bg-pine-900 text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-white">
                Questions about early check-in or booking terms?
              </h2>
              <p className="text-sm text-slate-200">
                Speak directly with our reservations desk by phone or WhatsApp.{' '}
                {CONTACT_INFO.paymentNote}.
              </p>
            </div>
            <DirectBookingActions
              variant="saffron"
              compact
              onOpenWhatsAppPanel={onOpenWhatsAppPanel}
              onCheckAvailability={onOpenBookingEnquiry}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
