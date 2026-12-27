import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Minus } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import type { ContactSettings, Language, Trip } from '../types/travel';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './SocialIcons';

interface TripDetailViewProps {
  language: Language;
  trip: Trip;
  allTrips: Trip[];
  contact: ContactSettings;
  onBack: () => void;
  onSelectTrip: (trip: Trip) => void;
  onOpenBooking: (trip: Trip) => void;
}

export function TripDetailView({
  language,
  trip,
  allTrips,
  contact,
  onBack,
  onSelectTrip,
  onOpenBooking,
}: TripDetailViewProps) {
  const t = UI_TEXT[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;
  const gallery = trip.gallery.length > 0 ? trip.gallery : [trip.heroImage];
  const [activePhoto, setActivePhoto] = useState(gallery[0]);

  const waMessage =
    language === 'ar'
      ? `مرحبًا، أريد الاستفسار عن رحلة: ${trip.title.ar} عبر RIHAL TRAVEL`
      : `Hello, I would like to inquire about: ${trip.title.en} at RIHAL TRAVEL`;
  const waHref = buildWhatsappUrl(contact.whatsapp, waMessage);

  const similarTrips = useMemo(() => {
    return allTrips
      .filter((other) => other.id !== trip.id)
      .map((other) => ({
        trip: other,
        overlap: other.categories.filter((c) => trip.categories.includes(c)).length,
      }))
      .sort((a, b) => b.overlap - a.overlap)
      .slice(0, 3)
      .map((entry) => entry.trip);
  }, [allTrips, trip]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5A6570] hover:text-[#0B1B2B] mb-8 transition-colors cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToHome}</span>
        </button>

        {/* Top Split: Gallery + Core Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="aspect-[16/10] rounded-sm overflow-hidden bg-[#E5E1D8]">
              <SafeImage
                src={activePhoto}
                alt={trip.title[language]}
                loading="eager"
                className="w-full h-full object-cover"
                fallbackTitle={trip.destination[language]}
              />
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {gallery.map((imgUrl, index) => (
                  <button
                    key={`${imgUrl}-${index}`}
                    type="button"
                    onClick={() => setActivePhoto(imgUrl)}
                    className={`aspect-[4/3] rounded-sm overflow-hidden border transition-colors cursor-pointer ${
                      activePhoto === imgUrl ? 'border-[#B38A4C]' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={imgUrl}
                      alt={`${trip.title[language]} - ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6570]">
                <span>{trip.country[language]}</span>
                <span aria-hidden="true">·</span>
                <span>{trip.destination[language]}</span>
                <span aria-hidden="true">·</span>
                <span>{trip.duration[language]}</span>
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
                {trip.title[language]}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#5A6570]">
                {trip.description[language]}
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#0F5257] pt-1">
                {trip.categories.map((cat, idx) => (
                  <span key={cat}>
                    {idx > 0 && <span className="text-[#5A6570] me-2">·</span>}
                    {CATEGORY_LABELS[cat][language]}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-5 border-y border-[#E5E1D8] space-y-1">
              <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'التسعير' : 'Pricing'}</p>
              <p className="text-2xl font-semibold text-[#0B1B2B] tabular-nums">
                {trip.numericPrice && trip.currency
                  ? `${trip.numericPrice.toLocaleString()} ${trip.currency}`
                  : trip.priceLabel[language]}
              </p>
              {trip.isDemo && (
                <p className="text-xs text-[#946F38] pt-1">{t.demoDataBadge}</p>
              )}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onOpenBooking(trip)}
                className="w-full py-3.5 px-6 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors cursor-pointer"
              >
                {t.bookNow}
              </button>
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 text-sm font-medium border border-[#0B1B2B]/25 hover:border-[#25D366] text-[#0B1B2B] rounded-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>{t.whatsappContact}</span>
                </a>
              ) : (
                <p className="text-xs text-center text-[#5A6570]">
                  {language === 'ar'
                    ? 'يمكن تفعيل زر واتساب المباشر بعد إدخال رقم الهاتف الرسمي في لوحة الإدارة.'
                    : 'Add your official WhatsApp number in Admin Settings to enable direct chat here.'}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Itinerary & Logistics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <section className="space-y-5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
                {t.tripItinerary}
              </h2>
              <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                {trip.itinerary.map((step) => (
                  <div key={step.day} className="py-5 flex gap-5">
                    <span className="font-mono text-sm font-semibold text-[#946F38] tabular-nums shrink-0 pt-0.5">
                      {t.dayPrefix} {String(step.day).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-[#0B1B2B]">{step.title[language]}</h3>
                      <p className="text-sm text-[#5A6570] leading-relaxed">{step.description[language]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[#0B1B2B]">{t.tripIncluded}</h3>
                <ul className="space-y-2 text-sm text-[#1C252E]/85">
                  {trip.included[language].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0F5257] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[#0B1B2B]">{t.tripExcluded}</h3>
                <ul className="space-y-2 text-sm text-[#5A6570]">
                  {trip.excluded[language].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Minus className="w-4 h-4 text-[#946F38] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5E1D8] rounded-sm p-6 space-y-2">
              <h3 className="text-base font-semibold text-[#0B1B2B]">{t.tripHotels}</h3>
              <p className="text-sm text-[#5A6570] leading-relaxed">{trip.hotelDetails[language]}</p>
            </div>

            <div className="bg-white border border-[#E5E1D8] rounded-sm p-6 space-y-2">
              <h3 className="text-base font-semibold text-[#0B1B2B]">{t.tripTransport}</h3>
              <p className="text-sm text-[#5A6570] leading-relaxed">{trip.transportDetails[language]}</p>
            </div>

            <div className="bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm p-6 space-y-2">
              <h3 className="text-base font-semibold text-[#0B1B2B]">{t.tripPolicy}</h3>
              <p className="text-sm text-[#5A6570] leading-relaxed">{trip.cancellationPolicy[language]}</p>
            </div>
          </aside>
        </div>
      </div>

      {/* Similar Journeys */}
      {similarTrips.length > 0 && (
        <section className="pt-12 border-t border-[#E5E1D8] space-y-8">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
            {language === 'ar' ? 'رحلات مشابهة قد تهمك' : 'Similar Journeys'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarTrips.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectTrip(item)}
                className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C]/70 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={item.heroImage}
                      alt={item.title[language]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={item.destination[language]}
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#5A6570]">
                      {item.destination[language]} · {item.duration[language]}
                    </p>
                    <h3 className="text-base font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                      {item.title[language]}
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-[#E5E1D8] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#0B1B2B] tabular-nums">
                    {item.numericPrice && item.currency
                      ? `${item.numericPrice.toLocaleString()} ${item.currency}`
                      : item.priceLabel[language]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#946F38]">
                    {t.viewDetails}
                    <DirArrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
