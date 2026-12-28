import { useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { CATEGORY_META } from '../../data/siteData';
import type { Language, SiteSettings, TourCategory } from '../../types/site';
import { buildWhatsAppLink, getText } from '../../utils/safeHelpers';
import { WhatsAppIcon } from '../SocialIcons';

interface CustomTripSectionProps {
  language: Language;
  settings: SiteSettings;
}

interface CustomTripFormState {
  fullName: string;
  phone: string;
  destination: string;
  travelDate: string;
  travelers: number;
  category: TourCategory;
  budget: string;
  notes: string;
}

const INITIAL_FORM: CustomTripFormState = {
  fullName: '',
  phone: '',
  destination: '',
  travelDate: '',
  travelers: 2,
  category: 'family',
  budget: '',
  notes: '',
};

const CATEGORIES: ReadonlyArray<TourCategory> = ['beach', 'historical', 'family', 'honeymoon'];

export function CustomTripSection({ language, settings }: CustomTripSectionProps) {
  const ar = language === 'ar';
  const [form, setForm] = useState<CustomTripFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomTripFormState, string>>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof CustomTripFormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = ar ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.';
    }
    if (form.phone.trim().length < 7) {
      next.phone = ar ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone number.';
    }
    if (form.destination.trim().length < 2) {
      next.destination = ar ? 'يرجى تحديد الوجهة المطلوبة.' : 'Please enter a destination.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const brand = getText(settings?.brandName, language, 'RIHAL TRAVEL');
    const catLabel = CATEGORY_META[form.category]?.label?.[language] ?? form.category;
    const message = ar
      ? [
          `طلب رحلة مخصصة — ${brand}`,
          `• الاسم: ${form.fullName.trim()}`,
          `• الهاتف: ${form.phone.trim()}`,
          `• الوجهة: ${form.destination.trim()}`,
          `• نوع الرحلة: ${catLabel}`,
          `• عدد الأفراد: ${form.travelers}`,
          form.travelDate ? `• التاريخ المفضل: ${form.travelDate}` : '',
          form.budget.trim()
            ? `• الميزانية التقديرية: ${form.budget.trim()} ${settings?.currencyCode ?? 'USD'}`
            : '',
          form.notes.trim() ? `• تفاصيل إضافية: ${form.notes.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Custom Trip Request — ${brand}`,
          `• Name: ${form.fullName.trim()}`,
          `• Phone: ${form.phone.trim()}`,
          `• Destination: ${form.destination.trim()}`,
          `• Category: ${catLabel}`,
          `• Travelers: ${form.travelers}`,
          form.travelDate ? `• Preferred Date: ${form.travelDate}` : '',
          form.budget.trim()
            ? `• Estimated Budget: ${form.budget.trim()} ${settings?.currencyCode ?? 'USD'}`
            : '',
          form.notes.trim() ? `• Notes: ${form.notes.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n');

    const url = buildWhatsAppLink(settings?.whatsappNumber ?? '', message);
    setSubmittedUrl(url);
  };

  return (
    <section id="custom-trip" className="py-16 sm:py-22 bg-[#0B1B2B] text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Intro Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#E2C28B] uppercase">
            <Compass className="w-4 h-4" />
            <span>{ar ? 'تصميم حسب الطلب' : 'TAILOR-MADE'}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold leading-snug">
            {ar ? 'اطلب رحلة مخصصة تناسب ذوقك وميزانيتك' : 'Request a Custom-Designed Journey'}
          </h2>
          <p className="text-sm sm:text-base text-[#F8F7F4]/80 leading-relaxed">
            {ar
              ? 'لم تجد البرنامج المطابق لتواريخك؟ أخبرنا بوجهتك وعدد المسافرين والميزانية التقريبية لنرسل لك مقترحاً مفصلاً مباشرة عبر واتساب.'
              : 'Looking for exact dates or a multi-city itinerary? Share your preferences and our travel team will prepare a tailored proposal directly via WhatsApp.'}
          </p>
          <div className="space-y-2.5 pt-2 border-t border-white/15 text-sm text-[#F8F7F4]/85">
            <p>• {ar ? 'تحديد الفنادق حسب الفئة المطلوبة (4 أو 5 نجوم).' : 'Curated 4-star or 5-star hotel options.'}</p>
            <p>• {ar ? 'تنسيق الطيران والانتقالات الخاصة والتأشيرات.' : 'Flights, private transfers, and visa assistance.'}</p>
            <p>• {ar ? 'مرونة كاملة في المدة والميزانية والأنشطة اليومية.' : 'Flexible duration, pace, and daily activities.'}</p>
          </div>
        </div>

        {/* Form Card */}
        <div className="lg:col-span-7 bg-white text-[#1C252E] border border-[#E5E1D8] rounded-sm p-6 sm:p-8 shadow-xl">
          {submittedUrl ? (
            <div className="py-6 text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-[#0F5257] mx-auto" />
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0B1B2B]">
                  {ar ? 'تم تجهيز تفاصيل رحلتك بنجاح' : 'Your Custom Trip Brief Is Ready'}
                </h3>
                <p className="text-sm text-[#5A6570] max-w-md mx-auto leading-relaxed">
                  {ar
                    ? 'اضغط الزر أدناه لفتح واتساب وإرسال التفاصيل كاملة مباشرة إلى فريق الحجوزات.'
                    : 'Click below to open WhatsApp and send your complete custom itinerary request directly to our team.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 bg-[#1F8A55] hover:bg-[#176E43] text-white text-sm font-bold rounded-sm inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>{ar ? 'فتح واتساب وإرسال الطلب' : 'Send via WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedUrl(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="h-11 px-5 border border-[#E5E1D8] hover:border-[#0B1B2B] text-sm font-semibold rounded-sm cursor-pointer"
                >
                  {ar ? 'إرسال طلب جديد' : 'New Request'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="custom-name" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                  />
                  {errors.fullName && <p className="text-xs text-[#8C2D19] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="custom-phone" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                  />
                  {errors.phone && <p className="text-xs text-[#8C2D19] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="custom-destination" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'الوجهة المطلوبة *' : 'Preferred Destination *'}
                  </label>
                  <input
                    id="custom-destination"
                    type="text"
                    value={form.destination}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, destination: e.target.value }));
                      if (errors.destination) setErrors((prev) => ({ ...prev, destination: undefined }));
                    }}
                    placeholder={ar ? 'مثال: إيطاليا، المالديف، دهب...' : 'e.g. Italy, Maldives, Dahab...'}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                  />
                  {errors.destination && <p className="text-xs text-[#8C2D19] mt-1">{errors.destination}</p>}
                </div>

                <div>
                  <label htmlFor="custom-date" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'تاريخ السفر المقترح' : 'Preferred Travel Date'}
                  </label>
                  <input
                    id="custom-date"
                    type="date"
                    value={form.travelDate}
                    onChange={(e) => setForm((prev) => ({ ...prev, travelDate: e.target.value }))}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="custom-travelers" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'عدد الأفراد' : 'Travelers'}
                  </label>
                  <input
                    id="custom-travelers"
                    type="number"
                    min={1}
                    max={40}
                    value={form.travelers}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        travelers: Math.max(1, Math.min(40, Number(e.target.value) || 1)),
                      }))
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm tabular-nums outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="custom-category" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                    {ar ? 'نمط الرحلة' : 'Trip Style'}
                  </label>
                  <select
                    id="custom-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value as TourCategory }))
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_META[cat]?.label?.[language] ?? cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="custom-budget" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                  {ar
                    ? `الميزانية التقديرية للشخص (${settings?.currencyCode ?? 'USD'})`
                    : `Estimated budget per person (${settings?.currencyCode ?? 'USD'})`}
                </label>
                <input
                  id="custom-budget"
                  type="text"
                  value={form.budget}
                  onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                  placeholder={ar ? 'مثال: 900 - 1200' : 'e.g. 900 - 1200'}
                  className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                />
              </div>

              <div>
                <label htmlFor="custom-notes" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
                  {ar ? 'ملاحظات وتفاصيل إضافية' : 'Additional Details'}
                </label>
                <textarea
                  id="custom-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder={
                    ar
                      ? 'فئة الفندق المفضلة، الحاجة لطيران أو تأشيرة، أنشطة مطلوبة...'
                      : 'Preferred hotel star level, flights/visa needs, special occasions...'
                  }
                  className="w-full p-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 bg-[#B38A4C] hover:bg-[#946F38] text-[#0B1B2B] text-sm font-bold rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>{ar ? 'تجهيز وإرسال الطلب عبر واتساب' : 'Prepare & Send via WhatsApp'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
