import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { CATEGORY_LABELS, UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import type { BookingRequest, TripCategory } from '../types/travel';

export function BookingPage() {
  const { state, currentUser, addBooking } = useRihal();
  const { language, trips, contact } = state;
  const t = UI_TEXT[language];
  const [searchParams] = useSearchParams();

  const tripSlugParam = searchParams.get('trip') ?? '';
  const destinationParam = searchParams.get('destination') ?? '';
  const travelersParam = Number(searchParams.get('travelers') ?? '2');
  const preselectedTrip = trips.find((tr) => tr.slug === tripSlugParam);

  const [customerName, setCustomerName] = useState(currentUser?.fullName ?? '');
  const [phone, setPhone] = useState(currentUser?.phone ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [destination, setDestination] = useState(
    preselectedTrip?.title[language] || destinationParam || ''
  );
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(Number.isFinite(travelersParam) && travelersParam > 0 ? travelersParam : 2);
  const [children, setChildren] = useState(0);
  const [tripType, setTripType] = useState<TripCategory | 'custom'>(
    preselectedTrip?.categories[0] ?? 'international'
  );
  const [additionalServices, setAdditionalServices] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<BookingRequest | null>(null);

  useEffect(() => {
    if (currentUser) {
      setCustomerName((prev) => prev || currentUser.fullName);
      setPhone((prev) => prev || currentUser.phone);
      setEmail((prev) => prev || currentUser.email);
    }
  }, [currentUser]);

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
    if (phone.replace(/[^\d]/g, '').length < 7) {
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
    const res = addBooking({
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
    setIsSubmitting(false);

    if (!res.ok) {
      setErrorMsg(t.duplicateWarning);
      return;
    }
    setSubmitted(res.booking);
  };

  const waHref = submitted
    ? buildWhatsappUrl(
        contact.whatsapp,
        language === 'ar'
          ? `مرحبًا، رقم طلبي المرجعي: ${submitted.referenceCode}\nالاسم: ${submitted.customerName}\nالوجهة: ${submitted.destination}\nالتاريخ: ${submitted.travelDate}`
          : `Hello, Reference: ${submitted.referenceCode}\nName: ${submitted.customerName}\nDestination: ${submitted.destination}\nDate: ${submitted.travelDate}`
      )
    : null;

  return (
    <div>
      <PageHero
        language={language}
        title={t.bookingTitle}
        subtitle={
          language === 'ar'
            ? 'أكمل البيانات التالية وسنقوم بمراجعة التوفر الفعلي وإعداد عرض سعر مخصص لك.'
            : 'Complete the form below and our team will check live availability and prepare your quote.'
        }
        image={RIHAL_IMAGES.maldivesVilla}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'الحجز' : 'Booking' },
        ]}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-10">
          {submitted ? (
            <div className="text-center space-y-5 py-8">
              <CheckCircle2 className="w-12 h-12 text-[#0F5257] mx-auto" strokeWidth={1.5} />
              <h2 className="text-2xl font-semibold text-[#0B1B2B]">{t.bookingSuccessTitle}</h2>
              <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed max-w-lg mx-auto">
                {t.bookingSuccessBody}
              </p>
              <div className="inline-block bg-[#F8F7F4] border border-[#E5E1D8] px-6 py-3 rounded-sm">
                <span className="block text-xs text-[#5A6570] mb-0.5">{t.referenceCode}</span>
                <span className="font-mono text-xl font-semibold text-[#0B1B2B] tabular-nums" dir="ltr">
                  {submitted.referenceCode}
                </span>
              </div>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 text-sm font-semibold bg-[#0F5257] hover:bg-[#0B3E42] text-white rounded-sm inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#7AF0A6]" />
                    <span>{t.whatsappContact}</span>
                  </a>
                )}
                {currentUser && (
                  <Link
                    to="/account"
                    className="px-6 py-3 text-sm font-medium bg-[#0B1B2B] text-white rounded-sm"
                  >
                    {language === 'ar' ? 'عرض طلباتي في حسابي' : 'View in My Account'}
                  </Link>
                )}
                <Link
                  to="/trips"
                  className="px-6 py-3 text-sm font-medium border border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B] rounded-sm"
                >
                  {language === 'ar' ? 'تصفح رحلات أخرى' : 'Browse More Trips'}
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <p className="text-xs sm:text-sm leading-relaxed text-[#5A6570] bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm p-4">
                {t.bookingDisclaimer}
              </p>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-[#8C2D19] bg-[#8C2D19]/8 border border-[#8C2D19]/25 rounded-sm px-4 py-3">
                  {errorMsg}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="pg-bk-name" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldName} *
                  </label>
                  <input
                    id="pg-bk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pg-bk-phone" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldPhone} *
                  </label>
                  <input
                    id="pg-bk-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pg-bk-email" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldEmail} *
                  </label>
                  <input
                    id="pg-bk-email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pg-bk-date" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldDate} *
                  </label>
                  <input
                    id="pg-bk-date"
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pg-bk-dest" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldDestination} *
                  </label>
                  <input
                    id="pg-bk-dest"
                    type="text"
                    required
                    list="booking-trip-list"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                  <datalist id="booking-trip-list">
                    {trips.map((tr) => (
                      <option key={tr.id} value={tr.title[language]} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="pg-bk-type" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldTripType}
                  </label>
                  <select
                    id="pg-bk-type"
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value as TripCategory | 'custom')}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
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
                <div>
                  <label htmlFor="pg-bk-adults" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldAdults}
                  </label>
                  <input
                    id="pg-bk-adults"
                    type="number"
                    min={1}
                    max={50}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="pg-bk-children" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {t.fieldChildren}
                  </label>
                  <input
                    id="pg-bk-children"
                    type="number"
                    min={0}
                    max={30}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C252E] mb-2">{t.fieldExtraServices}</p>
                <div className="flex flex-wrap gap-2">
                  {t.extraServicesOptions.map((srv) => {
                    const active = additionalServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                          active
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
                <label htmlFor="pg-bk-notes" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                  {t.fieldNotes}
                </label>
                <textarea
                  id="pg-bk-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] disabled:opacity-60 text-white rounded-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? t.submitting : t.submitRequest}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
