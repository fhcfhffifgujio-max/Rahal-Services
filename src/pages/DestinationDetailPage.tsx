import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { useRihal } from '../context/RihalContext';
import { findDestinationBySlug } from '../data/destinations';
import { UI_TEXT } from '../data/i18n';
import { NotFoundPage } from './NotFoundPage';

export function DestinationDetailPage() {
  const { slug } = useParams();
  const { state } = useRihal();
  const { language, trips } = state;
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const destination = findDestinationBySlug(slug);
  if (!destination) {
    return <NotFoundPage />;
  }

  const relatedTrips = trips.filter((tr) =>
    tr.categories.some((c) => destination.categories.includes(c))
  );

  return (
    <div>
      <PageHero
        language={language}
        title={destination.name[language]}
        subtitle={destination.tagline[language]}
        image={destination.image}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'الوجهات' : 'Destinations', to: '/destinations' },
          { label: destination.country[language] },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? `اكتشف ${destination.country.ar}` : `About ${destination.country.en}`}
            </h2>
            <p className="text-base leading-relaxed text-[#1C252E]/88">
              {destination.description[language]}
            </p>
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'أبرز التجارب والأنشطة' : 'Signature Highlights'}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1C252E]/85">
                {destination.highlights[language].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0F5257] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 space-y-5">
            <div className="space-y-1 pb-4 border-b border-[#E5E1D8]">
              <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'أفضل موسم للسفر' : 'Best Season'}</p>
              <p className="text-sm font-semibold text-[#0B1B2B]">{destination.bestSeason[language]}</p>
            </div>
            <div className="space-y-1 pb-4 border-b border-[#E5E1D8]">
              <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'المدة المقترحة' : 'Recommended Stay'}</p>
              <p className="text-sm font-semibold text-[#0B1B2B]">{destination.recommendedDuration[language]}</p>
            </div>
            <Link
              to={`/booking?destination=${encodeURIComponent(destination.name[language])}`}
              className="w-full py-3.5 px-6 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>{language === 'ar' ? 'اطلب برنامج مخصص لهذه الوجهة' : 'Request Custom Itinerary'}</span>
              <DirArrow className="w-4 h-4" />
            </Link>
          </aside>
        </div>

        {/* Matching Trips */}
        <div className="space-y-8 pt-10 border-t border-[#E5E1D8]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
            {language === 'ar' ? 'البرامج المتاحة لهذه الوجهة' : 'Available Itineraries'}
          </h2>
          {relatedTrips.length === 0 ? (
            <p className="text-sm text-[#5A6570]">
              {language === 'ar'
                ? 'يمكنك طلب برنامج مفصل لهذه الوجهة عبر صفحة الحجز.'
                : 'You can request a custom plan for this destination via our booking page.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTrips.map((trip) => (
                <Link
                  key={trip.id}
                  to={`/trips/${trip.slug}`}
                  className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C]/70 rounded-sm overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden">
                      <SafeImage
                        src={trip.heroImage}
                        alt={trip.title[language]}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <p className="text-xs text-[#5A6570]">
                        {trip.destination[language]} · {trip.duration[language]}
                      </p>
                      <h3 className="text-lg font-semibold text-[#0B1B2B] group-hover:text-[#0F5257]">
                        {trip.title[language]}
                      </h3>
                      <p className="text-sm text-[#5A6570] line-clamp-2">{trip.summary[language]}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-[#E5E1D8] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#0B1B2B] tabular-nums">
                      {trip.numericPrice && trip.currency
                        ? `${trip.numericPrice.toLocaleString()} ${trip.currency}`
                        : trip.priceLabel[language]}
                    </span>
                    <span className="text-[#946F38]">{t.viewDetails}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
