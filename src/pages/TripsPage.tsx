import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { CATEGORY_LABELS, STYLE_LABELS, UI_TEXT } from '../data/i18n';
import type { TripCategory, TripStyle } from '../types/travel';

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

export function TripsPage() {
  const { state } = useRihal();
  const { language, trips } = state;
  const t = UI_TEXT[language];
  const [searchParams, setSearchParams] = useSearchParams();

  const queryText = searchParams.get('q') ?? '';
  const selectedCategory = (searchParams.get('category') as TripCategory | 'all') || 'all';
  const selectedStyle = (searchParams.get('style') as TripStyle | '') || '';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filteredTrips = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return trips.filter((tr) => {
      const matchesCat = selectedCategory === 'all' || tr.categories.includes(selectedCategory);
      const matchesStyle = !selectedStyle || tr.styles.includes(selectedStyle);
      const matchesQuery =
        !q ||
        tr.title.ar.toLowerCase().includes(q) ||
        tr.title.en.toLowerCase().includes(q) ||
        tr.destination.ar.toLowerCase().includes(q) ||
        tr.destination.en.toLowerCase().includes(q) ||
        tr.country.ar.toLowerCase().includes(q) ||
        tr.country.en.toLowerCase().includes(q);
      return matchesCat && matchesStyle && matchesQuery;
    });
  }, [trips, queryText, selectedCategory, selectedStyle]);

  return (
    <div>
      <PageHero
        language={language}
        title={language === 'ar' ? 'الرحلات والبرامج السياحية' : 'Tours & Itineraries'}
        subtitle={t.catalogLead}
        image={RIHAL_IMAGES.turkeyCappadocia}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'الرحلات' : 'Trips' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        {/* Search & Style Filters */}
        <div className="bg-white border border-[#E5E1D8] rounded-sm p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-6">
            <label htmlFor="trips-search-q" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
              {t.searchTitle}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A6570] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                id="trips-search-q"
                type="text"
                value={queryText}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-11 ps-10 pe-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
              />
            </div>
          </div>
          <div className="md:col-span-4">
            <label htmlFor="trips-style-filter" className="block text-xs font-semibold text-[#5A6570] mb-1.5">
              {language === 'ar' ? 'أسلوب الرحلة' : 'Travel Style'}
            </label>
            <select
              id="trips-style-filter"
              value={selectedStyle}
              onChange={(e) => updateParam('style', e.target.value)}
              className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
            >
              <option value="">{language === 'ar' ? 'الكل' : 'All Styles'}</option>
              {(['honeymoon', 'family', 'group', 'adventure'] as TripStyle[]).map((st) => (
                <option key={st} value={st}>
                  {STYLE_LABELS[st][language]}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setSearchParams({}, { replace: true })}
              className="w-full h-11 px-4 text-sm font-medium border border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B] rounded-sm cursor-pointer whitespace-nowrap"
            >
              {t.clearFilters}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E5E1D8]" role="tablist">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => updateParam('category', cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0B1B2B] text-white'
                  : 'bg-white border border-[#E5E1D8] text-[#1C252E] hover:border-[#B38A4C]'
              }`}
            >
              {CATEGORY_LABELS[cat][language]}
            </button>
          ))}
        </div>

        {/* Trips Results Grid */}
        {filteredTrips.length === 0 ? (
          <div className="bg-white border border-[#E5E1D8] rounded-sm p-12 text-center space-y-4">
            <p className="text-base text-[#1C252E]">{t.noTripsFound}</p>
            <Link
              to="/booking"
              className="inline-block px-6 py-2.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm"
            >
              {t.bookNow}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip) => (
              <article
                key={trip.id}
                className="bg-white border border-[#E5E1D8] rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#B38A4C]/70 transition-colors"
              >
                <div>
                  <Link to={`/trips/${trip.slug}`} className="block aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={trip.heroImage}
                      alt={trip.title[language]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={trip.destination[language]}
                    />
                  </Link>
                  <div className="p-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6570]">
                      <span>{trip.destination[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{trip.duration[language]}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-[#0B1B2B]">
                      <Link to={`/trips/${trip.slug}`} className="hover:text-[#0F5257] transition-colors">
                        {trip.title[language]}
                      </Link>
                    </h2>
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
                    <Link to={`/trips/${trip.slug}`} className="text-[#0F5257] hover:text-[#0B1B2B] font-medium">
                      {t.viewDetails}
                    </Link>
                    <Link
                      to={`/booking?trip=${encodeURIComponent(trip.slug)}`}
                      className="text-[#946F38] hover:text-[#0B1B2B] font-semibold"
                    >
                      {t.requestQuote}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
