import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Clock, Mail, MapPin, Phone, Search } from 'lucide-react';
import { RIHAL_IMAGES } from '../data/assets';
import { CATEGORY_LABELS, STYLE_LABELS, UI_TEXT } from '../data/i18n';
import { SAMPLE_TESTIMONIALS, SERVICES_LIST } from '../data/seedData';
import { buildWhatsappUrl, isValidHttpUrl } from '../hooks/useRihalStore';
import type {
  ContactSettings,
  FAQItem,
  HomepageContent,
  Language,
  Offer,
  Trip,
  TripCategory,
  TripStyle,
} from '../types/travel';
import { SafeImage } from './SafeImage';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

interface HomeViewProps {
  language: Language;
  trips: Trip[];
  offers: Offer[];
  faqs: FAQItem[];
  contact: ContactSettings;
  homepage: HomepageContent;
  onSelectTrip: (trip: Trip) => void;
  onOpenBooking: (trip?: Trip, travelersCount?: number) => void;
}

const ALL_CATEGORIES: Array<TripCategory | 'all'> = [
  'all',
  'egypt_domestic',
  'international',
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

export function HomeView({
  language,
  trips,
  offers,
  faqs,
  contact,
  homepage,
  onSelectTrip,
  onOpenBooking,
}: HomeViewProps) {
  const t = UI_TEXT[language];
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const [queryText, setQueryText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TripCategory | 'all'>('all');
  const [selectedStyle, setSelectedStyle] = useState<TripStyle | null>(null);
  const [travelers, setTravelers] = useState(2);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const featuredTrips = useMemo(() => trips.filter((tr) => tr.featured).slice(0, 5), [trips]);
  const activeOffers = useMemo(() => offers.filter((o) => o.active), [offers]);

  const filteredTrips = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return trips.filter((tr) => {
      const matchesCategory = selectedCategory === 'all' || tr.categories.includes(selectedCategory);
      const matchesStyle = !selectedStyle || tr.styles.includes(selectedStyle);
      const matchesQuery =
        !q ||
        tr.title.ar.toLowerCase().includes(q) ||
        tr.title.en.toLowerCase().includes(q) ||
        tr.destination.ar.toLowerCase().includes(q) ||
        tr.destination.en.toLowerCase().includes(q) ||
        tr.country.ar.toLowerCase().includes(q) ||
        tr.country.en.toLowerCase().includes(q);
      return matchesCategory && matchesStyle && matchesQuery;
    });
  }, [trips, selectedCategory, selectedStyle, queryText]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('destinations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStylePick = (style: TripStyle) => {
    setSelectedStyle((prev) => (prev === style ? null : style));
    setSelectedCategory('all');
    const el = document.getElementById('destinations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? `مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL (عدد المسافرين: ${travelers})`
      : `Hello, I would like to inquire about RIHAL TRAVEL tours and services (${travelers} travelers).`
  );
  const fbHref = isValidHttpUrl(contact.facebookUrl) ? contact.facebookUrl.trim() : null;

  const galleryItems = [
    { src: RIHAL_IMAGES.heroCoast, altAr: 'سواحل متوسطية ويخت خاص', altEn: 'Mediterranean coastline and private yacht' },
    { src: RIHAL_IMAGES.maldivesVilla, altAr: 'فلل المالديف فوق الماء', altEn: 'Maldives overwater villas at sunrise' },
    { src: RIHAL_IMAGES.egyptNile, altAr: 'رحلة نيلية في الأقصر وأسوان', altEn: 'Nile felucca sails in Upper Egypt' },
    { src: RIHAL_IMAGES.europeAlps, altAr: 'بحيرات وجبال الألب في أوروبا', altEn: 'European alpine lake village' },
    { src: RIHAL_IMAGES.turkeyCappadocia, altAr: 'مناطيد كابادوكيا عند الفجر', altEn: 'Cappadocia hot air balloons at dawn' },
    { src: RIHAL_IMAGES.arabianDesert, altAr: 'منتجع صحراوي ليلي في الخليج', altEn: 'Lantern-lit desert retreat under twilight sky' },
  ];

  return (
    <div>
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative bg-[#0B1B2B] text-[#F8F7F4] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={RIHAL_IMAGES.heroCoast}
            alt={language === 'ar' ? 'ساحل سياحي ساحر عند الغروب' : 'Scenic coastal cliffside at golden hour'}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B] via-[#0B1B2B]/62 to-[#0B1B2B]/45"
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
              style={{
                fontSize: 'clamp(2.25rem, 4.8vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              {homepage.heroHeadline[language]}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#F8F7F4]/86 max-w-2xl">
              {homepage.heroSubheadline[language]}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking(undefined, travelers)}
                className="px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>{homepage.heroCta[language]}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <a
                href="#destinations"
                className="px-6 py-3.5 text-sm sm:text-base font-medium text-[#F8F7F4] border border-white/30 hover:border-white/70 rounded-sm transition-colors duration-150 whitespace-nowrap"
              >
                {language === 'ar' ? 'اكتشف رحلتك' : 'Discover Your Journey'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search Engine Bar */}
      <section className="relative z-10 -mt-12 sm:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white border border-[#E5E1D8] shadow-[0_14px_40px_-20px_rgba(11,27,43,0.22)] rounded-sm p-5 sm:p-6"
          aria-label={t.searchTitle}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label htmlFor="hero-search-query" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchTitle}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5A6570] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  id="hero-search-query"
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full h-11 ps-10 pe-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-[#1C252E] placeholder:text-[#5A6570]/75 focus:border-[#B38A4C] focus:outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="hero-search-category" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchCategory}
              </label>
              <select
                id="hero-search-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value as TripCategory | 'all');
                  setSelectedStyle(null);
                }}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-[#1C252E] focus:border-[#B38A4C] focus:outline-none"
              >
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat][language]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="hero-search-travelers" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
                {t.searchTravelers}
              </label>
              <select
                id="hero-search-travelers"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-[#1C252E] tabular-nums focus:border-[#B38A4C] focus:outline-none"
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
                className="w-full h-11 px-4 text-sm font-semibold bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {t.searchButton}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* 3. Featured Destinations (Asymmetric Editorial Showcase) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
              {t.featuredSectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
              {t.featuredSectionLead}
            </p>
          </div>
          <a
            href="#destinations"
            className="text-sm font-semibold text-[#0F5257] hover:text-[#B38A4C] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>{t.exploreDestinations}</span>
            <DirArrow className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {featuredTrips.map((trip, idx) => {
            const isHeroCard = idx === 0;
            const spanClass = isHeroCard ? 'md:col-span-7' : idx === 1 ? 'md:col-span-5' : 'md:col-span-4';
            return (
              <article
                key={trip.id}
                onClick={() => onSelectTrip(trip)}
                className={`${spanClass} group flex flex-col bg-white border border-[#E5E1D8] rounded-sm overflow-hidden cursor-pointer transition-colors duration-200 hover:border-[#B38A4C]/70`}
              >
                <div className={`relative overflow-hidden ${isHeroCard ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <SafeImage
                    src={trip.heroImage}
                    alt={trip.title[language]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={trip.destination[language]}
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6570]">
                      <span>{trip.country[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{trip.duration[language]}</span>
                      {trip.isDemo && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#946F38]">{language === 'ar' ? 'نموذج تجريبي' : 'Sample'}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                      {trip.title[language]}
                    </h3>
                    <p className="text-sm text-[#5A6570] leading-relaxed line-clamp-2">
                      {trip.summary[language]}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E5E1D8] flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-[#0B1B2B] tabular-nums">
                      {trip.numericPrice && trip.currency
                        ? `${trip.numericPrice.toLocaleString()} ${trip.currency}`
                        : trip.priceLabel[language]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#946F38] font-medium whitespace-nowrap">
                      {t.viewDetails}
                      <DirArrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. All Destinations & Filterable Catalog */}
      <section id="destinations" className="bg-[#F1EFEA] border-y border-[#E5E1D8] py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5 mb-8">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
              {t.catalogTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
              {t.catalogLead}
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E5E1D8] mb-8" role="tablist" aria-label={t.searchCategory}>
            {ALL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat && !selectedStyle;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedStyle(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B1B2B] text-white'
                      : 'bg-white text-[#1C252E] border border-[#E5E1D8] hover:border-[#B38A4C]'
                  }`}
                >
                  {CATEGORY_LABELS[cat][language]}
                </button>
              );
            })}
          </div>

          {(selectedStyle || queryText.trim()) && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[#5A6570]">
              <p>
                {selectedStyle && (
                  <span>
                    {STYLE_LABELS[selectedStyle][language]}
                    {queryText.trim() ? ' · ' : ''}
                  </span>
                )}
                {queryText.trim() && <span>“{queryText.trim()}”</span>}
                <span className="ms-2 tabular-nums">({filteredTrips.length})</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setQueryText('');
                  setSelectedCategory('all');
                  setSelectedStyle(null);
                }}
                className="text-[#946F38] hover:text-[#0B1B2B] font-semibold underline underline-offset-4 cursor-pointer"
              >
                {t.clearFilters}
              </button>
            </div>
          )}

          {filteredTrips.length === 0 ? (
            <div className="bg-white border border-[#E5E1D8] rounded-sm p-10 text-center space-y-4">
              <p className="text-base text-[#1C252E]">{t.noTripsFound}</p>
              <button
                type="button"
                onClick={() => onOpenBooking(undefined, travelers)}
                className="px-6 py-2.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors cursor-pointer"
              >
                {t.bookNow}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip) => (
                <article
                  key={trip.id}
                  className="bg-white border border-[#E5E1D8] rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#B38A4C]/70 transition-colors"
                >
                  <div>
                    <div
                      onClick={() => onSelectTrip(trip)}
                      className="aspect-[4/3] overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={trip.heroImage}
                        alt={trip.title[language]}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={trip.destination[language]}
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6570]">
                        <span>{trip.destination[language]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{trip.duration[language]}</span>
                      </div>
                      <h3
                        onClick={() => onSelectTrip(trip)}
                        className="text-lg font-semibold text-[#0B1B2B] hover:text-[#0F5257] cursor-pointer transition-colors"
                      >
                        {trip.title[language]}
                      </h3>
                      <p className="text-sm text-[#5A6570] leading-relaxed line-clamp-2">
                        {trip.summary[language]}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-4 border-t border-[#E5E1D8] flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[#0B1B2B] tabular-nums">
                      {trip.numericPrice && trip.currency
                        ? `${trip.numericPrice.toLocaleString()} ${trip.currency}`
                        : trip.priceLabel[language]}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectTrip(trip)}
                        className="text-[#0F5257] hover:text-[#0B1B2B] font-medium whitespace-nowrap cursor-pointer"
                      >
                        {t.viewDetails}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(trip, travelers)}
                        className="text-[#946F38] hover:text-[#0B1B2B] font-semibold whitespace-nowrap cursor-pointer"
                      >
                        {t.requestQuote}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Seasonal Offers & Bundles */}
      {activeOffers.length > 0 && (
        <section id="offers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-2xl space-y-2.5 mb-10">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
              {t.offersTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">{t.offersLead}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeOffers.map((offer) => {
              const linkedTrip = trips.find((tr) => tr.slug === offer.linkedTripSlug);
              return (
                <article
                  key={offer.id}
                  className="bg-white border border-[#E5E1D8] rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <SafeImage
                        src={offer.image}
                        alt={offer.title[language]}
                        className="w-full h-full object-cover"
                        fallbackTitle={offer.subtitle[language]}
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <p className="text-xs text-[#946F38] font-medium">
                        {offer.seasonLabel[language]} · {offer.subtitle[language]}
                      </p>
                      <h3 className="text-xl font-semibold text-[#0B1B2B]">{offer.title[language]}</h3>
                      <p className="text-sm text-[#5A6570] leading-relaxed">{offer.description[language]}</p>
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-[#E5E1D8] flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#0B1B2B]">{offer.priceNote[language]}</span>
                    <button
                      type="button"
                      onClick={() => (linkedTrip ? onSelectTrip(linkedTrip) : onOpenBooking(undefined, travelers))}
                      className="inline-flex items-center gap-1.5 text-[#0F5257] hover:text-[#B38A4C] font-semibold cursor-pointer"
                    >
                      <span>{linkedTrip ? t.viewDetails : t.requestQuote}</span>
                      <DirArrow className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. Travel Styles (Honeymoon, Family, Group, Adventure) */}
      <section className="bg-[#0B1B2B] text-[#F8F7F4] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold" style={{ textWrap: 'balance' }}>
              {t.stylesTitle}
            </h2>
            <p className="text-sm text-[#F8F7F4]/72 max-w-md leading-relaxed">
              {homepage.aboutBody[language]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
            {(['honeymoon', 'family', 'group', 'adventure'] as TripStyle[]).map((style, idx) => (
              <button
                key={style}
                type="button"
                onClick={() => handleStylePick(style)}
                className="text-start py-8 sm:px-6 border-b border-white/15 sm:border-e last:border-e-0 hover:bg-white/[0.04] transition-colors flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-xs text-[#E2C28B] tabular-nums">0{idx + 1}.</span>
                  <h3 className="text-lg font-semibold text-white">{STYLE_LABELS[style][language]}</h3>
                  <p className="text-sm text-[#F8F7F4]/72 leading-relaxed">
                    {language === 'ar' ? STYLE_LABELS[style].descAr : STYLE_LABELS[style].descEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2C28B]">
                  {t.exploreDestinations}
                  <DirArrow className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Services Section (01-08) */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-2xl space-y-2.5 mb-12">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
            {t.servicesTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">{t.servicesLead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {SERVICES_LIST.map((srv) => (
            <div key={srv.id} className="pt-5 border-t border-[#0B1B2B]/15 space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[#946F38] tabular-nums">{srv.index}.</span>
                <h3 className="text-base font-semibold text-[#0B1B2B]">{srv.title[language]}</h3>
              </div>
              <p className="text-sm text-[#5A6570] leading-relaxed">{srv.description[language]}</p>
              <ul className="space-y-1 text-xs text-[#1C252E]/80">
                {srv.highlights[language].map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Why Rihal */}
      <section className="bg-[#F1EFEA] border-y border-[#E5E1D8] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-editorial text-3xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
                {t.whyTitle}
              </h2>
              <p className="text-sm text-[#5A6570] leading-relaxed">{homepage.aboutTitle[language]}</p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {t.whyItems.map((item) => (
                <div key={item.title} className="space-y-2">
                  <h3 className="text-base font-semibold text-[#0B1B2B]">{item.title}</h3>
                  <p className="text-sm text-[#5A6570] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Travel Gallery Mosaic */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-10">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]" style={{ textWrap: 'balance' }}>
            {t.galleryTitle}
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {galleryItems.map((item) => (
            <figure key={item.src} className="overflow-hidden rounded-sm bg-[#E5E1D8] aspect-[4/3]">
              <SafeImage
                src={item.src}
                alt={language === 'ar' ? item.altAr : item.altEn}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* 10. Sample Testimonials (transparently marked as placeholders) */}
      <section className="bg-white border-y border-[#E5E1D8] py-16 sm:py-20">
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

      {/* 11. FAQ Accordion */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
        <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B] text-center mb-10">
          {t.faqTitle}
        </h2>
        <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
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
      </section>

      {/* 12. Dedicated Contact Us & Final Call to Action */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-sm overflow-hidden border border-[#E5E1D8]">
          <div className="lg:col-span-7 bg-[#0B1B2B] text-[#F8F7F4] px-6 py-12 sm:p-14 flex flex-col justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold" style={{ textWrap: 'balance' }}>
                {homepage.ctaTitle[language]}
              </h2>
              <p className="text-sm sm:text-base text-[#F8F7F4]/78 leading-relaxed">
                {homepage.ctaBody[language]}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking(undefined, travelers)}
                className="px-7 py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.bookNow}
              </button>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 text-sm font-medium border border-white/30 hover:border-[#25D366] text-white rounded-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>{t.whatsappContact}</span>
                </a>
              )}
              {fbHref && (
                <a
                  href={fbHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 text-sm font-medium border border-white/30 hover:border-[#1877F2] text-white rounded-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <FacebookIcon className="w-4 h-4 text-[#66A3FF]" />
                  <span>{language === 'ar' ? 'تابعنا على فيسبوك' : 'Follow on Facebook'}</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 sm:p-10 space-y-5">
            <h3 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'تواصل معنا مباشرة' : 'Reach Us Directly'}
            </h3>
            <ul className="space-y-4 text-sm text-[#1C252E]">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'الهاتف' : 'Phone'}</p>
                  <p dir="ltr" className={language === 'ar' ? 'text-right font-mono tabular-nums' : 'font-mono tabular-nums'}>
                    {contact.phone || (language === 'ar' ? 'يتم إضافته من لوحة الإدارة' : 'Configure in Admin settings')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</p>
                  <p dir="ltr" className={language === 'ar' ? 'text-right break-all' : 'break-all'}>
                    {contact.email || (language === 'ar' ? 'يتم إضافته من لوحة الإدارة' : 'Configure in Admin settings')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'العنوان' : 'Address'}</p>
                  <p>{contact.address[language] || (language === 'ar' ? 'يتم إضافته من لوحة الإدارة' : 'Configure in Admin settings')}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'ساعات العمل' : 'Hours'}</p>
                  <p>{contact.workingHours[language]}</p>
                </div>
              </li>
            </ul>
            {(!waHref || !fbHref) && (
              <p className="text-xs text-[#946F38] pt-2 border-t border-[#E5E1D8]">
                {language === 'ar'
                  ? 'يمكنك إضافة رقم واتساب الرسمي ورابط صفحة فيسبوك من لوحة الإدارة ← بيانات التواصل.'
                  : 'Add your official WhatsApp number and Facebook page URL in Admin → Contact Details.'}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
