import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { UI_TEXT } from '../data/i18n';

export function FaqPage() {
  const { state, faqs } = useRihal();
  const { language } = state;
  const t = UI_TEXT[language];
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <div>
      <PageHero
        language={language}
        title={t.faqTitle}
        subtitle={
          language === 'ar'
            ? 'إجابات واضحة حول الحجز المبدئي، التسعير، التعديلات، والتأشيرات.'
            : 'Clear answers regarding preliminary inquiries, pricing, flexibility, and visas.'
        }
        image={RIHAL_IMAGES.europeAlps}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: t.faqTitle },
        ]}
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-start text-base font-semibold text-[#0B1B2B] hover:text-[#0F5257] transition-colors cursor-pointer"
                >
                  <span>{faq.question[language]}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#946F38] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base leading-relaxed text-[#5A6570]">
                    {faq.answer[language]}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#1C252E]">
            {language === 'ar'
              ? 'لديك سؤال إضافي لم تجد إجابته هنا؟'
              : 'Have another question not answered here?'}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="px-5 py-2.5 text-sm font-semibold bg-[#0B1B2B] text-white rounded-sm">
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Link>
            <Link to="/booking" className="px-5 py-2.5 text-sm font-semibold bg-[#B38A4C] text-white rounded-sm">
              {t.bookNow}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
