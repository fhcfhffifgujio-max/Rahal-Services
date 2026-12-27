import { useState } from 'react';
import { ArrowLeft, ArrowRight, LogOut, Save, User } from 'lucide-react';
import { BOOKING_STATUS_LABELS, UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import type { BookingRequest, ContactSettings, Language, PublicUser } from '../types/travel';
import { WhatsAppIcon } from './SocialIcons';

interface ProfileViewProps {
  language: Language;
  user: PublicUser;
  bookings: BookingRequest[];
  contact: ContactSettings;
  onBack: () => void;
  onLogout: () => void;
  onUpdateProfile: (input: { fullName: string; phone: string }) => void;
  onOpenBooking: () => void;
}

export function ProfileView({
  language,
  user,
  bookings,
  contact,
  onBack,
  onLogout,
  onUpdateProfile,
  onOpenBooking,
}: ProfileViewProps) {
  const t = UI_TEXT[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;

  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) return;
    onUpdateProfile({ fullName, phone });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6570] hover:text-[#0B1B2B] mb-1 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{t.backToHome}</span>
          </button>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
            {language === 'ar' ? 'الملف الشخصي وحجوزاتي' : 'My Profile & Inquiries'}
          </h1>
          <p className="text-sm text-[#5A6570]">
            {language === 'ar'
              ? 'البيانات المعروضة هنا خاصة بحسابك فقط ولا تظهر لأي عميل آخر.'
              : 'Records shown here are strictly isolated to your account.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2.5 text-xs sm:text-sm font-medium bg-white border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] rounded-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer self-start"
        >
          <LogOut className="w-4 h-4" />
          <span>{language === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Card */}
        <section className="lg:col-span-4 bg-white border border-[#E5E1D8] rounded-sm p-6 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-[#E5E1D8]">
            <div className="w-11 h-11 rounded-full bg-[#0B1B2B] text-[#E2C28B] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-[#0B1B2B] truncate">{user.fullName}</h2>
              <p className="text-xs text-[#5A6570] truncate" dir="ltr">{user.email}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="pf-name" className="block text-xs font-semibold text-[#1C252E] mb-1">
                {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
              </label>
              <input
                id="pf-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-phone" className="block text-xs font-semibold text-[#1C252E] mb-1">
                {language === 'ar' ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
              </label>
              <input
                id="pf-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5A6570] mb-1">
                {language === 'ar' ? 'البريد الإلكتروني (غير قابل للتغيير)' : 'Email (read-only)'}
              </label>
              <p className="h-10 px-3 flex items-center text-sm bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm text-[#5A6570]" dir="ltr">
                {user.email}
              </p>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{language === 'ar' ? 'حفظ البيانات' : 'Save Profile'}</span>
            </button>
            {saved && (
              <p className="text-xs font-medium text-[#0F5257] text-center">
                {language === 'ar' ? 'تم تحديث بيانات حسابك.' : 'Profile updated.'}
              </p>
            )}
          </form>
        </section>

        {/* Client Bookings List */}
        <section className="lg:col-span-8 bg-white border border-[#E5E1D8] rounded-sm p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'طلباتي وحجوزاتي المبدئية' : 'My Preliminary Inquiries'}
            </h2>
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-4 py-2 text-xs font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm cursor-pointer"
            >
              {language === 'ar' ? 'طلب رحلة جديدة' : 'New Inquiry'}
            </button>
          </div>

          {bookings.length === 0 ? (
            <div className="py-12 text-center border-y border-[#E5E1D8] space-y-3">
              <p className="text-sm text-[#5A6570]">
                {language === 'ar'
                  ? 'لا توجد طلبات حجز مسجلة باسمك حتى الآن.'
                  : 'You have not submitted any booking inquiries yet.'}
              </p>
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-sm font-semibold text-[#946F38] hover:text-[#0B1B2B] underline underline-offset-4 cursor-pointer"
              >
                {language === 'ar' ? 'ابدأ بتخطيط رحلتك الآن' : 'Start planning your journey'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((bk) => {
                const waHref = buildWhatsappUrl(
                  contact.whatsapp,
                  language === 'ar'
                    ? `مرحبًا، أتابع طلبي رقم ${bk.referenceCode} لوجهة ${bk.destination}`
                    : `Hello, following up on my inquiry ${bk.referenceCode} for ${bk.destination}`
                );
                return (
                  <article key={bk.id} className="p-5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs text-[#946F38] tabular-nums">
                          {bk.referenceCode} · {bk.travelDate}
                        </p>
                        <h3 className="text-base font-semibold text-[#0B1B2B]">{bk.destination}</h3>
                      </div>
                      <span className="text-xs font-semibold text-[#0F5257]">
                        {BOOKING_STATUS_LABELS[bk.status][language]}
                      </span>
                    </div>
                    <p className="text-xs text-[#5A6570]">
                      {bk.adults} {language === 'ar' ? 'بالغين' : 'adults'} · {bk.children}{' '}
                      {language === 'ar' ? 'أطفال' : 'children'}
                    </p>
                    {bk.status !== 'confirmed' && (
                      <p className="text-xs text-[#5A6570]">
                        {language === 'ar'
                          ? 'تنبيه: هذا الطلب قيد المراجعة ولا يُعد حجزاً مؤكداً إلا بعد موافقة الشركة وإرسال التأكيد الرسمي.'
                          : 'Note: This inquiry is preliminary and not confirmed until verified by the agency.'}
                      </p>
                    )}
                    {waHref && (
                      <div className="pt-1">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5257] hover:text-[#0B1B2B]"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          <span>{language === 'ar' ? 'متابعة الطلب عبر واتساب' : 'Follow up on WhatsApp'}</span>
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
