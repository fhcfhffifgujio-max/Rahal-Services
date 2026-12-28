import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { DESTINATIONS_LIST } from '../data/destinations';
import { CATEGORY_LABELS, UI_TEXT } from '../data/i18n';
import { SAMPLE_TESTIMONIALS, SERVICES_LIST } from '../data/seedData';
import type { TripCategory } from '../types/travel';
import { SafeImage } from '../components/SafeImage';

const QUICK_CATEGORIES: Array<TripCategory | 'all'> = [
  'all',
  'egypt_domestic',
  'europe',
  'turkey',
  'gulf',
  'maldives',
  'asia',
  'honeymoon',
  'umrah',
  'safari',
  'cruise',
];

export function HomePage() {
  const { state } = useRihal();
  const { language, trips, offers, homepage } = state;
  const t = UI_TEXT[language];
  const navigate = useNavigate();
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const [queryText, setQueryText] = useState('');
  const [category, setCategory] = useState<TripCategory | 'all'>('all');
  const [travelers, setTravelers] = useState(2);

  const featuredTrips = trips.filter((tr) => tr.featured).slice(0, 4);
  const activeOffers = offers.filter((o) => o.active).slice(0, 3);
  const featuredDestinations = DESTINATIONS_LIST.slice(0, 4);
  const featuredServices = SERVICES_LIST.slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (queryText.trim()) params.set('q', queryText.trim());
    if (category !== 'all') params.set('category', category);
    params.set('travelers', String(travelers));
    navigate(`/trips?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0B1B2B] text-[#F8F7F4] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={RIHAL_IMAGES.heroCoast}
            alt={language === 'ar' ? 'ساحل سياحي ساحر عند الغروب' : 'Scenic coastal cliffside at golden hour'}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B] via-[#0B1B2B]/65 to-[#0B1B2B]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-28 sm:pb-36 lg:pt-36 lg:pb-44">
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-medium tracking-wider text-[#E2C28B]">
              {homepage.heroEyebrow[language]}
            </p>
            <h1
              className="font-editorial font-semibold leading-[1.15] text-white"
              style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4rem)', textWrap: 'balance' }}
            >
              {homepage.heroHeadline[language]}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#F8F7F4]/86 max-w-2xl">
              {homepage.heroSubheadline[language]}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                className="px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>{homepage.heroCta[language]}</span>
                <DirArrow className="w-4 h-4" />
              </Link>
              <Link
                to="/destinations"
                className="px-6 py-3.5 text-sm sm:text-base font-medium text-[#F8F7F4] border border-white/30 hover:border-white/70 rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                {language === 'ar' ? 'اكتشف رحلتك' : 'Discover Your Journey'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search Form forwarding cleanly to /trips */}
      <section className="relative z-10 -mt-12 sm:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearch}
          className="bg-white border border-[#E5E1D8] shadow-[0_14px_40px_-20px_rgba(11,27,43,0.22)] rounded-sm p-5 sm:p-6"
          aria-label={t.searchTitle}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label htmlFor="home-search-q" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchTitle}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5A6570] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  id="home-search-q"
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full h-11 ps-10 pe-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-[#1C252E] focus:border-[#B38A4C] focus:outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-3">
              <label htmlFor="home-search-cat" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchCategory}
              </label>
              <select
                id="home-search-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as TripCategory | 'all')}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-[#1C252E] focus:border-[#B38A4C] focus:outline-none"
              >
                {QUICK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat][language]}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="home-search-travelers" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchTravelers}
              </label>
              <select
                id="home-search-travelers"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm tabular-nums focus:border-[#B38A4C] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-11 px-4 text-sm font-semibold bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.searchButton}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Brief About Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#E5E1D8] pb-12">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-semibold text-[#946F38]">
              {language === 'ar' ? 'نبذة عن رِحال' : 'About Rihal'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
              {homepage.aboutTitle[language]}
            </h2>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
              {homepage.aboutBody[language]}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] transition-colors"
            >
              <span>{language === 'ar' ? 'تعرّف على قصتنا ورؤيتنا' : 'Read Our Story & Vision'}</span>
              <DirArrow className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
              {t.featuredSectionTitle}
            </h2>
            <p className="text-sm text-[#5A6570]">{t.featuredSectionLead}</p>
          </div>
          <Link
            to="/destinations"
            className="text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>{language === 'ar' ? 'جميع الوجهات' : 'All Destinations'}</span>
            <DirArrow className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredDestinations.map((dest) => (
            <Link
              key={dest.slug}
              to={`/destinations/${dest.slug}`}
              className="group relative aspect-[3/4] rounded-sm overflow-hidden bg-[#0B1B2B] flex flex-col justify-end"
            >
              <SafeImage
                src={dest.image}
                alt={dest.name[language]}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                fallbackTitle={dest.country[language]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/90 via-[#0B1B2B]/30 to-transparent" aria-hidden="true" />
              <div className="relative p-5 space-y-1 text-white">
                <p className="text-xs text-[#E2C28B]">{dest.regionLabel[language]}</p>
                <h3 className="text-lg font-semibold">{dest.name[language]}</h3>
                <p className="text-xs text-white/78 line-clamp-2">{dest.tagline[language]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Trips & Offers */}
      <section className="bg-[#F1EFEA] border-y border-[#E5E1D8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Trips Preview */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'رحلات مختارة' : 'Featured Journeys'}
              </h2>
              <Link to="/trips" className="text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] inline-flex items-center gap-1.5">
                <span>{language === 'ar' ? 'عرض جميع الرحلات' : 'View All Trips'}</span>
                <DirArrow className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTrips.map((trip) => (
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
                        fallbackTitle={trip.destination[language]}
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-xs text-[#5A6570]">
                        {trip.country[language]} · {trip.duration[language]}
                      </p>
                      <h3 className="text-base font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                        {trip.title[language]}
                      </h3>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#E5E1D8] flex items-center justify-between text-xs font-semibold">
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
          </div>

          {/* Offers Preview */}
          {activeOffers.length > 0 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <h2 className="font-editorial text-3xl font-semibold text-[#0B1B2B]">{t.offersTitle}</h2>
                <Link to="/offers" className="text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] inline-flex items-center gap-1.5">
                  <span>{language === 'ar' ? 'جميع العروض' : 'All Offers'}</span>
                  <DirArrow className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeOffers.map((offer) => (
                  <Link
                    key={offer.id}
                    to={`/offers/${offer.slug || offer.id}`}
                    className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C]/70 rounded-sm overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div className="p-6 space-y-2">
                      <p className="text-xs text-[#946F38] font-medium">
                        {offer.seasonLabel[language]} · {offer.subtitle[language]}
                      </p>
                      <h3 className="text-lg font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                        {offer.title[language]}
                      </h3>
                      <p className="text-sm text-[#5A6570] line-clamp-2">{offer.description[language]}</p>
                    </div>
                    <div className="px-6 py-3.5 border-t border-[#E5E1D8] flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#0B1B2B]">{offer.priceNote[language]}</span>
                      <span className="inline-flex items-center gap-1 text-[#946F38]">
                        {t.viewDetails}
                        <DirArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">{t.servicesTitle}</h2>
            <p className="text-sm text-[#5A6570]">{t.servicesLead}</p>
          </div>
          <Link to="/services" className="text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] inline-flex items-center gap-1.5">
            <span>{language === 'ar' ? 'استكشف جميع الخدمات' : 'All Services'}</span>
            <DirArrow className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {featuredServices.map((srv) => (
            <Link
              key={srv.id}
              to={`/services/${srv.slug}`}
              className="group pt-5 border-t border-[#0B1B2B]/15 hover:border-[#B38A4C] transition-colors space-y-2"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[#946F38] tabular-nums">{srv.index}.</span>
                <h3 className="text-base font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                  {srv.title[language]}
                </h3>
              </div>
              <p className="text-sm text-[#5A6570] leading-relaxed">{srv.description[language]}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Sample Traveler Notes */}
      <section className="bg-white border-y border-[#E5E1D8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <h2 className="font-editorial text-3xl font-semibold text-[#0B1B2B]">{t.testimonialsTitle}</h2>
            <p className="text-xs sm:text-sm text-[#946F38]">{t.testimonialsNotice}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="space-y-4 pt-5 border-t border-[#E5E1D8]">
                <p className="text-sm sm:text-base leading-relaxed text-[#1C252E]">{item.quote[language]}</p>
                <footer className="text-xs text-[#5A6570]">
                  <span className="font-semibold text-[#0B1B2B]">{item.author[language]}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.tripLabel[language]}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA linking cleanly to /booking and /contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-[#0B1B2B] text-[#F8F7F4] rounded-sm px-6 py-12 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold" style={{ textWrap: 'balance' }}>
              {homepage.ctaTitle[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F8F7F4]/78 leading-relaxed">{homepage.ctaBody[language]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/booking"
              className="px-7 py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors whitespace-nowrap"
            >
              {t.bookNow}
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 text-sm font-medium border border-white/30 hover:border-white text-white rounded-sm transition-colors whitespace-nowrap"
            >
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
