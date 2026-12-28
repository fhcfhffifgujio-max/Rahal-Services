import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { UI_TEXT } from '../data/i18n';

export function AboutPage() {
  const { state } = useRihal();
  const { language, homepage } = state;
  const t = UI_TEXT[language];

  const goals =
    language === 'ar'
      ? [
          { index: '01', title: 'تخطيط شفاف بلا مفاجآت', body: 'عرض كافة الشروط والتفاصيل والخدمات المشمولة وغير المشمولة مكتوبة قبل تأكيد أي حجز.' },
          { index: '02', title: 'مرونة تناسب كل مسافر', body: 'تحويل كل برنامج سياحي إلى خطة قابلة للتعديل من حيث عدد الليالي والفنادق والأنشطة.' },
          { index: '03', title: 'تنسيق هادئ وموثوق', body: 'متابعة خطوات السفر الأساسية بدءاً من التأشيرة والطيران وحتى التنقلات اليومية.' },
          { index: '04', title: 'احترام وقت وميزانية العميل', body: 'ترشيحات مدروسة تركز على الجودة الحقيقية للموقع والخدمة وليس العروض العشوائية.' },
        ]
      : [
          { index: '01', title: 'Transparent Planning', body: 'Every inclusion, exclusion, and supplier condition is confirmed in writing before payment.' },
          { index: '02', title: 'Flexible Itineraries', body: 'Adapting hotel tiers, trip pacing, and activities to match each traveler’s rhythm.' },
          { index: '03', title: 'Calm End-to-End Flow', body: 'Supporting essential milestones from visa checklists and airfare to ground pickups.' },
          { index: '04', title: 'Respect for Time & Value', body: 'Thoughtfully vetted stays focused on location and comfort rather than noisy listings.' },
        ];

  return (
    <div>
      <PageHero
        language={language}
        title={language === 'ar' ? 'من نحن' : 'About RIHAL TRAVEL'}
        subtitle={
          language === 'ar'
            ? 'قصتنا، رؤيتنا، والطريقة التي نصمم بها كل رحلة بعناية ووضوح.'
            : 'Our story, vision, and the thoughtful approach guiding every journey.'
        }
        image={RIHAL_IMAGES.egyptNile}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'من نحن' : 'About' },
        ]}
      />

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
              {homepage.aboutTitle[language]}
            </h2>
            <p className="text-base leading-relaxed text-[#1C252E]/88">
              {homepage.aboutBody[language]}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#5A6570]">
              {language === 'ar'
                ? 'نؤمن أن السفر الناجح يبدأ قبل موعد الطائرة بأسابيع — عندما تُطرح الخيارات بوضوح، وتُختار الفنادق بعناية، وتُصمم البرامج بما يراعي راحة العائلة أو الزوجين أو المجموعة دون ازدحام أو ضغط.'
                : 'We believe a memorable trip begins weeks before boarding — when options are presented transparently, properties are matched for real comfort, and schedules leave room to truly enjoy each destination.'}
            </p>
          </div>
          <div className="lg:col-span-6 rounded-sm overflow-hidden aspect-[4/3] lg:aspect-auto">
            <SafeImage
              src={RIHAL_IMAGES.europeAlps}
              alt={language === 'ar' ? 'جبال الألب الأوروبية' : 'Alpine lakeside village'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F1EFEA] border-y border-[#E5E1D8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="bg-white border border-[#E5E1D8] rounded-sm p-8 space-y-3">
            <p className="text-xs font-semibold text-[#946F38]">
              {language === 'ar' ? 'رؤيتنا' : 'Our Vision'}
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'تجربة سفر عصرية تُبنى على الثقة' : 'Modern Travel Built on Clarity & Trust'}
            </h3>
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
              {language === 'ar'
                ? 'أن نكون الخيار المفضل للمسافر العربي الباحث عن تنظيم سياحي راقٍ، ومعلومات صادقة، وبرامج متوازنة داخل مصر وحول العالم.'
                : 'To be a trusted travel partner for discerning guests seeking honest communication, curated stays, and thoughtfully paced journeys worldwide.'}
            </p>
          </article>
          <article className="bg-white border border-[#E5E1D8] rounded-sm p-8 space-y-3">
            <p className="text-xs font-semibold text-[#946F38]">
              {language === 'ar' ? 'رسالتنا' : 'Our Mission'}
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'تبسيط التخطيط وتحسين جودة الرحلة' : 'Simplifying Planning While Raising Quality'}
            </h3>
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
              {language === 'ar'
                ? 'تقديم حلول سفر متكاملة تشمل الطيران والفنادق والتأشيرات والتنقلات والبرامج الخاصة، مع الالتزام الكامل بالوضوح وعدم تقديم وعود أو أسعار غير مؤكدة.'
                : 'Delivering integrated flight, stay, visa guidance, and custom itinerary services — always grounded in realistic availability and written confirmations.'}
            </p>
          </article>
        </div>
      </section>

      {/* Goals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2 className="font-editorial text-3xl font-semibold text-[#0B1B2B] mb-10">
          {language === 'ar' ? 'أهدافنا ومعايير العمل' : 'Our Goals & Principles'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {goals.map((g) => (
            <div key={g.index} className="pt-5 border-t border-[#0B1B2B]/15 space-y-2.5">
              <span className="font-mono text-xs text-[#946F38] tabular-nums">{g.index}.</span>
              <h3 className="text-base font-semibold text-[#0B1B2B]">{g.title}</h3>
              <p className="text-sm text-[#5A6570] leading-relaxed">{g.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#0B1B2B] text-[#F8F7F4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">{t.whyTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.whyItems.map((item) => (
              <div key={item.title} className="space-y-2 pt-5 border-t border-white/15">
                <h3 className="text-base font-semibold text-[#E2C28B]">{item.title}</h3>
                <p className="text-sm text-[#F8F7F4]/78 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/trips"
              className="px-6 py-3 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors"
            >
              {language === 'ar' ? 'استكشف الرحلات' : 'Browse Trips'}
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 text-sm font-medium border border-white/30 hover:border-white text-white rounded-sm transition-colors"
            >
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
