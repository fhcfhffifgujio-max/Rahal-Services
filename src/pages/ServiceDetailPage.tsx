import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { UI_TEXT } from '../data/i18n';
import { SERVICES_LIST } from '../data/seedData';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { state } = useRihal();
  const { language, contact } = state;
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const service = SERVICES_LIST.find((s) => s.slug === slug);
  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SERVICES_LIST.filter((s) => s.slug !== service.slug).slice(0, 4);
  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? `مرحبًا، أريد الاستفسار عن خدمة: ${service.title.ar}`
      : `Hello, I would like to inquire about: ${service.title.en}`
  );

  return (
    <div>
      <PageHero
        language={language}
        title={service.title[language]}
        subtitle={service.description[language]}
        image={RIHAL_IMAGES.heroCoast}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: t.navServices, to: '/services' },
          { label: service.title[language] },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'نظرة تفصيلية على الخدمة' : 'Service Overview'}
              </h2>
              <p className="text-base leading-relaxed text-[#1C252E]/88">
                {service.details[language]}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'ما تتضمنه الخدمة' : 'Key Highlights'}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1C252E]/85">
                {service.highlights[language].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#0F5257] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'خطوات طلب الخدمة' : 'How It Works'}
              </h3>
              <ol className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                {service.steps[language].map((step, idx) => (
                  <li key={step} className="py-4 flex items-baseline gap-4 text-sm text-[#1C252E]">
                    <span className="font-mono text-xs font-semibold text-[#946F38] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'اطلب هذه الخدمة الآن' : 'Request This Service'}
            </h3>
            <p className="text-sm text-[#5A6570] leading-relaxed">
              {language === 'ar'
                ? 'أرسل تفاصيلك وسنراجع المتطلبات ونعود إليك بخيارات واضحة وعرض سعر فعلي.'
                : 'Share your details and our advisors will respond with tailored options and live availability.'}
            </p>
            <Link
              to={`/booking?destination=${encodeURIComponent(service.title[language])}`}
              className="w-full py-3.5 px-6 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm inline-flex items-center justify-center gap-2"
            >
              <span>{t.requestQuote}</span>
              <DirArrow className="w-4 h-4" />
            </Link>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 text-sm font-medium border border-[#0B1B2B]/25 hover:border-[#25D366] text-[#0B1B2B] rounded-sm inline-flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>{t.whatsappContact}</span>
              </a>
            )}
          </aside>
        </div>

        {/* Other Services */}
        <div className="pt-10 border-t border-[#E5E1D8] space-y-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
            {language === 'ar' ? 'خدمات أخرى' : 'More Services'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.slug}`}
                className="bg-white border border-[#E5E1D8] hover:border-[#B38A4C] rounded-sm p-5 space-y-2 transition-colors"
              >
                <span className="font-mono text-xs text-[#946F38] tabular-nums">{item.index}.</span>
                <h3 className="text-base font-semibold text-[#0B1B2B]">{item.title[language]}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
