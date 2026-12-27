import { ArrowLeft, ArrowRight } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { Language } from '../types/travel';

interface LegalViewProps {
  type: 'privacy' | 'terms';
  language: Language;
  onBack: () => void;
}

export function LegalView({ type, language, onBack }: LegalViewProps) {
  const t = UI_TEXT[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;

  const isPrivacy = type === 'privacy';

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#5A6570] hover:text-[#0B1B2B] cursor-pointer"
      >
        <BackArrow className="w-4 h-4" />
        <span>{t.backToHome}</span>
      </button>

      <header className="space-y-2 pb-6 border-b border-[#E5E1D8]">
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
          {isPrivacy
            ? language === 'ar'
              ? 'سياسة الخصوصية'
              : 'Privacy Policy'
            : language === 'ar'
              ? 'الشروط والأحكام'
              : 'Terms & Conditions'}
        </h1>
        <p className="text-sm text-[#5A6570]">
          {language === 'ar' ? 'RIHAL TRAVEL — رِحال للسياحة والسفر' : 'RIHAL TRAVEL'}
        </p>
      </header>

      {isPrivacy ? (
        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#1C252E]/90">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '1. البيانات التي يتم جمعها' : '1. Information We Collect'}
            </h2>
            <p>
              {language === 'ar'
                ? 'عند إرسال طلب حجز مبدئي أو إنشاء حساب، نجمع فقط البيانات الضرورية للتواصل وتنظيم الرحلة مثل الاسم الكامل، رقم الهاتف، البريد الإلكتروني، وتفاصيل الوجهة وتاريخ السفر.'
                : 'When you submit an inquiry or create an account, we collect only details needed to coordinate your trip: full name, phone number, email address, destination preferences, and travel dates.'}
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '2. التخزين والحماية' : '2. Storage & Protection'}
            </h2>
            <p>
              {language === 'ar'
                ? 'في وضع المعاينة المحلية الحالي، تُحفظ الحسابات وطلبات الحجز داخل متصفحك (localStorage) فقط ولا تُشارك مع أطراف خارجية. كلمات المرور تُخزن بشكل مجزأ باستخدام SHA-256. عند ربط خادم أو Firebase قبل الإطلاق التجاري، يجب تطبيق قواعد أمان صارمة لحماية جميع سجلات العملاء.'
                : 'In local preview mode, accounts and inquiries stay solely in your browser (localStorage). Passwords are stored as salted SHA-256 hashes. Before commercial launch, server-side authentication and database security rules should be enabled.'}
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '3. عزل بيانات العملاء' : '3. Account Data Isolation'}
            </h2>
            <p>
              {language === 'ar'
                ? 'كل عميل مسجل يرى فقط طلبات الحجز المرتبطة بحسابه الشخصي ولا يمكنه الوصول إلى بيانات أو طلبات أي مستخدم آخر.'
                : 'Signed-in travelers can access only inquiries linked to their own account and never another traveler’s records.'}
            </p>
          </section>
        </div>
      ) : (
        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#1C252E]/90">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '1. طبيعة طلبات الحجز' : '1. Preliminary Booking Inquiries'}
            </h2>
            <p>
              {language === 'ar'
                ? 'جميع النماذج المرسلة عبر الموقع تُعتبر طلبات استفسار وحجز مبدئي فقط، ولا يُعد أي حجز مؤكداً أو سارياً إلا بعد مراجعة التوفر الفعلي وإرسال تأكيد رسمي مكتوب من شركة رِحال للسياحة والسفر.'
                : 'All form submissions register preliminary inquiries only. No reservation is confirmed until live supplier availability is verified and confirmed in writing by RIHAL TRAVEL.'}
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '2. الأسعار والعروض' : '2. Pricing & Availability'}
            </h2>
            <p>
              {language === 'ar'
                ? 'عندما يظهر «اطلب عرض سعر»، فإن ذلك يعني أن السعر النهائي يتغير وفق تاريخ السفر، الفنادق المختارة، وأسعار الطيران الفعلية وقت الإصدار.'
                : 'Packages displaying "Request Quote" reflect live-market rates that vary by travel dates, hotel category, and airline availability at the time of booking.'}
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1B2B]">
              {language === 'ar' ? '3. التأشيرات والموافقات الرسمية' : '3. Visas & Official Decisions'}
            </h2>
            <p>
              {language === 'ar'
                ? 'تقدم الشركة خدمات المساعدة في تجهيز ومراجعة ملفات التأشيرات، لكن قرار القبول أو الرفض يعود حصرياً للسفارات والجهات الرسمية المختصة.'
                : 'RIHAL TRAVEL assists with visa preparation and checklists; final approval decisions remain exclusively with the relevant embassy or authority.'}
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
