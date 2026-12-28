import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { UI_TEXT } from '../data/i18n';

export function OffersPage() {
  const { state } = useRihal();
  const { language, offers } = state;
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const activeOffers = offers.filter((o) => o.active);

  return (
    <div>
      <PageHero
        language={language}
        title={t.offersTitle}
        subtitle={t.offersLead}
        image={RIHAL_IMAGES.heroCoast}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'العروض' : 'Offers' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {activeOffers.length === 0 ? (
          <div className="bg-white border border-[#E5E1D8] rounded-sm p-12 text-center space-y-4">
            <p className="text-base text-[#5A6570]">
              {language === 'ar'
                ? 'لا توجد عروض موسمية مضافة حالياً. يمكنك طلب عرض سعر مخصص لرحلتك.'
                : 'No active seasonal offers right now. You can request a custom quote anytime.'}
            </p>
            <Link
              to="/booking"
              className="inline-block px-6 py-2.5 text-sm font-semibold bg-[#B38A4C] text-white rounded-sm"
            >
              {t.requestQuote}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {activeOffers.map((offer) => (
              <article
                key={offer.id}
                className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C]/70 rounded-sm overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <Link to={`/offers/${offer.slug || offer.id}`} className="block aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={offer.image}
                      alt={offer.title[language]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#946F38] font-medium">
                      {offer.seasonLabel[language]} · {offer.subtitle[language]}
                    </p>
                    <h2 className="text-xl font-semibold text-[#0B1B2B]">
                      <Link to={`/offers/${offer.slug || offer.id}`} className="hover:text-[#0F5257] transition-colors">
                        {offer.title[language]}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#5A6570] leading-relaxed">{offer.description[language]}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E5E1D8] flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#0B1B2B]">{offer.priceNote[language]}</span>
                  <Link
                    to={`/offers/${offer.slug || offer.id}`}
                    className="inline-flex items-center gap-1.5 text-[#0F5257] hover:text-[#B38A4C] font-semibold"
                  >
                    <span>{t.viewDetails}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
