import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/SocialIcons';
import { useRihal } from '../context/RihalContext';
import { UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import { NotFoundPage } from './NotFoundPage';

export function OfferDetailPage() {
  const { slug } = useParams();
  const { state } = useRihal();
  const { language, offers, trips, contact } = state;
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const offer = offers.find((o) => (o.slug || o.id) === slug);
  if (!offer) {
    return <NotFoundPage />;
  }

  const linkedTrip = trips.find((tr) => tr.slug === offer.linkedTripSlug);
  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? `مرحبًا، أريد الاستفسار عن عرض: ${offer.title.ar}`
      : `Hello, I would like to inquire about the offer: ${offer.title.en}`
  );

  return (
    <div>
      <PageHero
        language={language}
        title={offer.title[language]}
        subtitle={`${offer.seasonLabel[language]} · ${offer.subtitle[language]}`}
        image={offer.image}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'العروض' : 'Offers', to: '/offers' },
          { label: offer.title[language] },
        ]}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="aspect-[16/10] rounded-sm overflow-hidden">
            <SafeImage src={offer.image} alt={offer.title[language]} className="w-full h-full object-cover" />
          </div>
          <p className="text-base leading-relaxed text-[#1C252E]/88">{offer.description[language]}</p>
          <p className="text-sm leading-relaxed text-[#5A6570] bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm p-4">
            {t.demoDataBadge}
          </p>

          {linkedTrip && (
            <div className="pt-4 space-y-3">
              <h2 className="text-lg font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'البرنامج السياحي المرتبط بالعرض' : 'Linked Itinerary'}
              </h2>
              <Link
                to={`/trips/${linkedTrip.slug}`}
                className="flex flex-col sm:flex-row gap-4 bg-white border border-[#E5E1D8] hover:border-[#B38A4C] rounded-sm p-4 transition-colors"
              >
                <div className="sm:w-36 aspect-[4/3] rounded-sm overflow-hidden shrink-0">
                  <SafeImage src={linkedTrip.heroImage} alt={linkedTrip.title[language]} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1 flex-1">
                  <p className="text-xs text-[#5A6570]">
                    {linkedTrip.destination[language]} · {linkedTrip.duration[language]}
                  </p>
                  <h3 className="text-base font-semibold text-[#0B1B2B]">{linkedTrip.title[language]}</h3>
                  <p className="text-xs text-[#0F5257] font-semibold inline-flex items-center gap-1 pt-1">
                    <span>{t.viewDetails}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </p>
                </div>
              </Link>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 space-y-5">
          <div className="space-y-1 pb-4 border-b border-[#E5E1D8]">
            <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'حالة التسعير' : 'Pricing'}</p>
            <p className="text-2xl font-semibold text-[#0B1B2B]">{offer.priceNote[language]}</p>
          </div>
          <Link
            to={`/booking?destination=${encodeURIComponent(offer.title[language])}${linkedTrip ? `&trip=${encodeURIComponent(linkedTrip.slug)}` : ''}`}
            className="w-full py-3.5 px-6 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>{t.requestQuote}</span>
            <DirArrow className="w-4 h-4" />
          </Link>
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 text-sm font-medium border border-[#0B1B2B]/25 hover:border-[#25D366] text-[#0B1B2B] rounded-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>{t.whatsappContact}</span>
            </a>
          )}
        </aside>
      </section>
    </div>
  );
}
