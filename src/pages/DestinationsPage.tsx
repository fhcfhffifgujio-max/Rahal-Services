import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { DESTINATIONS_LIST } from '../data/destinations';

export function DestinationsPage() {
  const { state } = useRihal();
  const { language, trips } = state;
  const DirArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const [countryFilter, setCountryFilter] = useState<string>('all');

  const countries = useMemo(
    () => DESTINATIONS_LIST.map((d) => ({ slug: d.slug, label: d.country[language] })),
    [language]
  );

  const visibleDestinations = useMemo(
    () => (countryFilter === 'all' ? DESTINATIONS_LIST : DESTINATIONS_LIST.filter((d) => d.slug === countryFilter)),
    [countryFilter]
  );

  return (
    <div>
      <PageHero
        language={language}
        title={language === 'ar' ? 'الوجهات السياحية' : 'Destinations'}
        subtitle={
          language === 'ar'
            ? 'اختر الدولة أو المنطقة لاستعراض أفضل المواسم، أبرز المعالم، والبرامج المتاحة.'
            : 'Explore countries and coastal regions with seasonal insights and tailored itineraries.'
        }
        image={RIHAL_IMAGES.maldivesVilla}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'الوجهات' : 'Destinations' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Filter by Country */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E5E1D8]" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={countryFilter === 'all'}
            onClick={() => setCountryFilter('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm cursor-pointer ${
              countryFilter === 'all'
                ? 'bg-[#0B1B2B] text-white'
                : 'bg-white border border-[#E5E1D8] text-[#1C252E] hover:border-[#B38A4C]'
            }`}
          >
            {language === 'ar' ? 'جميع الدول والوجهات' : 'All Destinations'}
          </button>
          {countries.map((c) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={countryFilter === c.slug}
              onClick={() => setCountryFilter(c.slug)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm cursor-pointer ${
                countryFilter === c.slug
                  ? 'bg-[#0B1B2B] text-white'
                  : 'bg-white border border-[#E5E1D8] text-[#1C252E] hover:border-[#B38A4C]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleDestinations.map((dest) => {
            const count = trips.filter((tr) => tr.categories.some((c) => dest.categories.includes(c))).length;
            return (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group bg-white border border-[#E5E1D8] hover:border-[#B38A4C]/70 rounded-sm overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={dest.image}
                      alt={dest.name[language]}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={dest.country[language]}
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#946F38] font-medium">
                      {dest.regionLabel[language]} · {dest.recommendedDuration[language]}
                    </p>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0B1B2B] group-hover:text-[#0F5257] transition-colors">
                      {dest.name[language]}
                    </h2>
                    <p className="text-sm text-[#5A6570] leading-relaxed">{dest.tagline[language]}</p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E5E1D8] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#5A6570] tabular-nums">
                    {count} {language === 'ar' ? 'برامج متاحة' : 'itineraries'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#0F5257] group-hover:text-[#B38A4C]">
                    {language === 'ar' ? 'استكشف الوجهة' : 'Explore'}
                    <DirArrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
