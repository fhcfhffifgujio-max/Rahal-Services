import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import type {
  BookingRequest,
  ContactSettings,
  Language,
  PublicUser,
  Trip,
  TripCategory,
} from '../types/travel';
import { WhatsAppIcon } from './SocialIcons';

interface BookingModalProps {
  open: boolean;
  language: Language;
  trips: Trip[];
  contact: ContactSettings;
  currentUser?: PublicUser | null;
  preselectedTrip?: Trip;
  defaultTravelers?: number;
  onClose: () => void;
  onSubmitBooking: (
    payload: Omit<BookingRequest, 'id' | 'referenceCode' | 'createdAt' | 'status' | 'adminNote' | 'dedupKey'>
  ) => { ok: true; booking: BookingRequest } | { ok: false; reason: 'duplicate' };
}

export function BookingModal({
  open,
  language,
  trips,
  contact,
  currentUser,
  preselectedTrip,
  defaultTravelers = 2,
  onClose,
  onSubmitBooking,
}: BookingModalProps) {
  const t = UI_TEXT[language];

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(defaultTravelers);
  const [children, setChildren] = useState(0);
  const [tripType, setTripType] = useState<TripCategory | 'custom'>('international');
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSubmittedBooking(null);
    setIsSubmitting(false);
    setAdults(defaultTravelers);
    if (currentUser) {
      setCustomerName((prev) => prev || currentUser.fullName);
      setPhone((prev) => prev || currentUser.phone);
      setEmail((prev) => prev || currentUser.email);
    }
    if (preselectedTrip) {
      setDestination(preselectedTrip.title[language]);
      setTripType(preselectedTrip.categories[0] ?? 'international');
    } else if (!destination && trips[0]) {
      setDestination(trips[0].destination[language]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, preselectedTrip, defaultTravelers, language, currentUser]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleService = (service: string) => {
    setAdditionalServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    if (customerName.trim().length < 2 || destination.trim().length < 2) {
      setErrorMsg(t.validationRequired);
      return;
    }
    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 7) {
      setErrorMsg(t.validationPhone);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(t.validationEmail);
      return;
    }
    if (!travelDate) {
      setErrorMsg(t.validationDate);
      return;
    }

    setIsSubmitting(true);
    const result = onSubmitBooking({
      userId: currentUser?.id,
      customerName,
      phone,
      email,
      destination,
      tripSlug: preselectedTrip?.slug,
      travelDate,
      adults: Math.max(1, adults),
      children: Math.max(0, children),
      tripType,
      additionalServices,
      notes,
    });

    if (!result.ok) {
      setIsSubmitting(false);
      setErrorMsg(t.duplicateWarning);
      return;
    }

    setSubmittedBooking(result.booking);
    setIsSubmitting(false);
  };

  const waHref = submittedBooking
    ? buildWhatsappUrl(
        contact.whatsapp,
        language === 'ar'
          ? `مرحباً رِحال للسياحة والسفر، رقم طلبي المرجعي: ${submittedBooking.referenceCode}\nالاسم: ${submittedBooking.customerName}\nالوجهة: ${submittedBooking.destination}\nالتاريخ المقترح: ${submittedBooking.travelDate}\nالمسافرون: ${submittedBooking.adults} بالغين / ${submittedBooking.children} أطفال`
          : `Hello RIHAL TRAVEL, Reference: ${submittedBooking.referenceCode}\nName: ${submittedBooking.customerName}\nDestination: ${submittedBooking.destination}\nDate: ${submittedBooking.travelDate}\nTravelers: ${submittedBooking.adults} adults / ${submittedBooking.children} children`
      )
    : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B2B]/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-[#0B1B2B] text-[#F8F7F4] px-6 py-4 flex items-center justify-between gap-4">
          <h2 id="booking-modal-title" className="text-lg font-semibold">
            {t.bookingTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submittedBooking ? (
            <div className="text-center space-y-5 py-6">
              <CheckCircle2 className="w-12 h-12 text-[#0F5257] mx-auto" strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold text-[#0B1B2B]">{t.bookingSuccessTitle}</h3>
              <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed max-w-lg mx-auto">
                {t.bookingSuccessBody}
              </p>
              <div className="inline-block bg-white border border-[#E5E1D8] px-6 py-3 rounded-sm">
                <span className="block text-xs text-[#5A6570] mb-0.5">{t.referenceCode}</span>
                <span className="font-mono text-xl font-semibold text-[#0B1B2B] tabular-nums" dir="ltr">
                  {submittedBooking.referenceCode}
                </span>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 text-sm font-semibold bg-[#0F5257] hover:bg-[#0B3E42] text-white rounded-sm transition-colors inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#7AF0A6]" />
                    <span>{t.whatsappContact}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 text-sm font-medium border border-[#E5E1D8] bg-white hover:border-[#0B1B2B] text-[#0B1B2B] rounded-sm transition-colors cursor-pointer"
                >
                  {t.close}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <p className="text-xs sm:text-sm leading-relaxed text-[#5A6570] bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm p-4">
                {t.bookingDisclaimer}
              </p>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-[#8C2D19] bg-[#8C2D19]/8 border border-[#8C2D19]/25 rounded-sm px-4 py-3">
                  {errorMsg}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-name" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldName} *
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    maxLength={100}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bk-phone" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldPhone} *
                  </label>
                  <input
                    id="bk-phone"
                    type="tel"
                    dir="ltr"
                    required
                    maxLength={25}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-email" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldEmail} *
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    dir="ltr"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bk-date" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldDate} *
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-dest" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldDestination} *
                  </label>
                  <input
                    id="bk-dest"
                    type="text"
                    required
                    maxLength={120}
                    list="rihal-trip-destinations"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                  <datalist id="rihal-trip-destinations">
                    {trips.map((tr) => (
                      <option key={tr.id} value={tr.title[language]} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="bk-type" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldTripType}
                  </label>
                  <select
                    id="bk-type"
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value as TripCategory | 'custom')}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  >
                    {(Object.keys(CATEGORY_LABELS) as Array<TripCategory | 'all' | 'custom'>)
                      .filter((k) => k !== 'all')
                      .map((cat) => (
                        <option key={cat} value={cat}>
                          {CATEGORY_LABELS[cat][language]}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-adults" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldAdults}
                  </label>
                  <input
                    id="bk-adults"
                    type="number"
                    min={1}
                    max={50}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bk-children" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldChildren}
                  </label>
                  <input
                    id="bk-children"
                    type="number"
                    min={0}
                    max={30}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C252E] mb-2">{t.fieldExtraServices}</p>
                <div className="flex flex-wrap gap-2">
                  {t.extraServicesOptions.map((srv) => {
                    const checked = additionalServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#0B1B2B] text-white border-[#0B1B2B]'
                            : 'bg-white text-[#1C252E] border-[#E5E1D8] hover:border-[#B38A4C]'
                        }`}
                      >
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="bk-notes" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                  {t.fieldNotes}
                </label>
                <textarea
                  id="bk-notes"
                  rows={3}
                  maxLength={800}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-sm bg-white border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] disabled:opacity-60 text-white rounded-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? t.submitting : t.submitRequest}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
