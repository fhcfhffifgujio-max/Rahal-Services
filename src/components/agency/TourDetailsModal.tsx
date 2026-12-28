import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { CATEGORY_META } from '../../data/siteData';
import type { Language, SiteSettings, TourPackage } from '../../types/site';
import { buildWhatsAppLink, formatPrice, getText } from '../../utils/safeHelpers';
import { SafeImage } from '../SafeImage';
import { WhatsAppIcon } from '../SocialIcons';

interface TourDetailsModalProps {
  tour: TourPackage | null;
  language: Language;
  settings: SiteSettings;
  onClose: () => void;
  onAddToCart: (tour: TourPackage, travelers: number) => void;
}

export function TourDetailsModal({
  tour,
  language,
  settings,
  onClose,
  onAddToCart,
}: TourDetailsModalProps) {
  const [travelers, setTravelers] = useState(2);

  useEffect(() => {
    setTravelers(2);
  }, [tour?.id]);

  useEffect(() => {
    if (!tour) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tour, onClose]);

  if (!tour) return null;

  const ar = language === 'ar';
  const title = getText(tour.title, language);
  const destination = getText(tour.destination, language);
  const country = getText(tour.country, language);
  const duration = getText(tour.duration, language);
  const summary = getText(tour.summary, language);
  const policy = getText(tour.cancellationPolicy, language);
  const catLabel = CATEGORY_META[tour.category]?.label?.[language] ?? tour.category;

  const includedList = Array.isArray(tour.included?.[language]) ? tour.included[language] : [];
  const excludedList = Array.isArray(tour.excluded?.[language]) ? tour.excluded[language] : [];
  const itinerary = Array.isArray(tour.itinerary) ? tour.itinerary : [];

  const unitPrice = Math.max(0, Number(tour.price ?? 0));
  const totalPrice = unitPrice * travelers;
  const currencySymbol = settings?.currencySymbol ?? '$';
  const currencyCode = settings?.currencyCode ?? 'USD';

  const unitFormatted = formatPrice(unitPrice, currencySymbol, currencyCode);
  const totalFormatted = formatPrice(totalPrice, currencySymbol, currencyCode);

  const waMessage = ar
    ? [
        `مرحباً، أرغب في حجز الرحلة التالية من ${getText(settings?.brandName, language, 'RIHAL TRAVEL')}:`,
        `• الرحلة: ${title}`,
        `• الوجهة: ${destination}${country ? ` - ${country}` : ''}`,
        `• المدة: ${duration}`,
        `• عدد الأفراد: ${travelers}`,
        `• السعر للفرد: ${unitFormatted}`,
        `• الإجمالي التقديري: ${totalFormatted}`,
        `أرجو تأكيد التوفر وتفاصيل الحجز.`,
      ].join('\n')
    : [
        `Hello, I would like to book the following tour with ${getText(settings?.brandName, language, 'RIHAL TRAVEL')}:`,
        `• Tour: ${title}`,
        `• Destination: ${destination}${country ? ` - ${country}` : ''}`,
        `• Duration: ${duration}`,
        `• Travelers: ${travelers}`,
        `• Price per person: ${unitFormatted}`,
        `• Estimated Total: ${totalFormatted}`,
        `Please confirm availability and final booking details.`,
      ].join('\n');

  const waHref = buildWhatsAppLink(settings?.whatsappNumber ?? '', waMessage);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1B2B]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E5E1D8] rounded-sm max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Top Hero Image */}
        <div className="relative h-52 sm:h-64 shrink-0 bg-[#0B1B2B]">
          <SafeImage
            src={tour.image}
            alt={title}
            fallbackTitle={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/85 via-[#0B1B2B]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label={ar ? 'إغلاق' : 'Close'}
            className="absolute top-3 end-3 w-10 h-10 bg-white/95 hover:bg-white text-[#0B1B2B] rounded-sm inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 start-4 end-4 text-white space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 bg-[#B38A4C] text-[#0B1B2B] font-bold rounded-sm">
                {catLabel}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#E2C28B] text-[#E2C28B]" />
                {Number(tour.rating ?? 0).toFixed(1)}
                {tour.reviewsCount > 0 ? ` (${tour.reviewsCount})` : ''}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#E2C28B]" />
                {duration}
              </span>
            </div>
            <h2 className="font-editorial text-xl sm:text-3xl font-bold leading-tight">{title}</h2>
            <p className="text-xs sm:text-sm text-[#F8F7F4]/90 inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#E2C28B]" />
              {destination}
              {country ? ` · ${country}` : ''}
            </p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-7">
          {summary && <p className="text-sm sm:text-base leading-relaxed text-[#1C252E]">{summary}</p>}

          {/* Itinerary */}
          {itinerary.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#0B1B2B] border-b border-[#E5E1D8] pb-2">
                {ar ? 'برنامج الرحلة يوماً بيوم' : 'Day-by-Day Itinerary'}
              </h3>
              <div className="space-y-3">
                {itinerary.map((dayItem, idx) => (
                  <div
                    key={`${tour.id}-day-${dayItem.day}-${idx}`}
                    className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm flex items-start gap-3.5"
                  >
                    <span className="w-9 h-9 rounded-sm bg-[#0B1B2B] text-[#E2C28B] font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                      {String(dayItem.day || idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#0B1B2B]">
                        {getText(dayItem.title, language, ar ? `اليوم ${idx + 1}` : `Day ${idx + 1}`)}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#5A6570] leading-relaxed">
                        {getText(dayItem.description, language)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Included & Excluded */}
          {(includedList.length > 0 || excludedList.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm space-y-2.5">
                <h4 className="text-sm font-bold text-[#0F5257]">
                  {ar ? 'ما تشمله الرحلة' : 'What Is Included'}
                </h4>
                {includedList.length === 0 ? (
                  <p className="text-xs text-[#5A6570]">{ar ? 'يُحدد عند الطلب.' : 'Confirmed on request.'}</p>
                ) : (
                  <ul className="space-y-2">
                    {includedList.map((entry, idx) => (
                      <li key={`inc-${idx}`} className="flex items-start gap-2 text-xs sm:text-sm text-[#1C252E]">
                        <Check className="w-4 h-4 text-[#0F5257] shrink-0 mt-0.5" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-4 bg-white border border-[#E5E1D8] rounded-sm space-y-2.5">
                <h4 className="text-sm font-bold text-[#8C2D19]">
                  {ar ? 'ما لا تشمله الرحلة' : 'Not Included'}
                </h4>
                {excludedList.length === 0 ? (
                  <p className="text-xs text-[#5A6570]">{ar ? 'لا توجد بنود إضافية مذكورة.' : 'No exclusions listed.'}</p>
                ) : (
                  <ul className="space-y-2">
                    {excludedList.map((entry, idx) => (
                      <li key={`exc-${idx}`} className="flex items-start gap-2 text-xs sm:text-sm text-[#5A6570]">
                        <XCircle className="w-4 h-4 text-[#8C2D19] shrink-0 mt-0.5" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Cancellation policy */}
          {policy && (
            <div className="p-4 bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#0F5257] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#0B1B2B]">
                  {ar ? 'سياسة الإلغاء والتعديل' : 'Cancellation Policy'}
                </h4>
                <p className="text-xs sm:text-sm text-[#5A6570] leading-relaxed">{policy}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Booking Footer */}
        <div className="shrink-0 bg-[#F8F7F4] border-t border-[#E5E1D8] p-4 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#946F38]" />
              <span className="text-xs font-semibold text-[#5A6570]">
                {ar ? 'عدد الأفراد:' : 'Travelers:'}
              </span>
              <div className="inline-flex items-center border border-[#E5E1D8] bg-white rounded-sm">
                <button
                  type="button"
                  onClick={() => setTravelers((v) => Math.max(1, v - 1))}
                  className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F1EFEA] cursor-pointer"
                  aria-label={ar ? 'تقليل العدد' : 'Decrease travelers'}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-bold font-mono tabular-nums">
                  {travelers}
                </span>
                <button
                  type="button"
                  onClick={() => setTravelers((v) => Math.min(30, v + 1))}
                  className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F1EFEA] cursor-pointer"
                  aria-label={ar ? 'زيادة العدد' : 'Increase travelers'}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <span className="block text-[11px] text-[#5A6570]">
                {ar ? `الإجمالي التقديري (${travelers} × ${unitFormatted})` : `Est. total (${travelers} × ${unitFormatted})`}
              </span>
              <span className="text-xl font-bold text-[#0B1B2B] font-mono tabular-nums">
                {totalFormatted}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onAddToCart(tour, travelers);
                onClose();
              }}
              className="h-10 px-4 bg-[#0B1B2B] hover:bg-[#132A40] text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{ar ? 'أضف إلى السلة' : 'Add to Cart'}</span>
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 bg-[#1F8A55] hover:bg-[#176E43] text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{ar ? 'حجز عبر واتساب' : 'Book on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
