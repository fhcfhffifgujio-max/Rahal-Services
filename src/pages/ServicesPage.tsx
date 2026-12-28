import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { UI_TEXT } from '../data/i18n';
import { SERVICES_LIST } from '../data/seedData';

export function ServicesPage() {
  const { state } = useRihal();
  const { language } = state;
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div>
      <PageHero
        language={language}
        title={t.servicesTitle}
        subtitle={t.servicesLead}
        image={RIHAL_IMAGES.arabianDesert}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: t.navServices },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((srv) => (
            <Link
              key={srv.id}
              to={`/services/${srv.slug}`}
              className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C] rounded-sm p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-3">
                <span className="font-mono text-xs text-[#946F38] tabular-nums">{srv.index}.</span>
                <h2 className="text-lg font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                  {srv.title[language]}
                </h2>
                <p className="text-sm text-[#5A6570] leading-relaxed">{srv.description[language]}</p>
                <ul className="space-y-1 text-xs text-[#1C252E]/80 pt-1">
                  {srv.highlights[language].map((h) => (
                    <li key={h}>— {h}</li>
                  ))}
                </ul>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5257] group-hover:text-[#B38A4C]">
                <span>{t.viewDetails}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
