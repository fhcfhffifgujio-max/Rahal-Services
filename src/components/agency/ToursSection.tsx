import { useMemo } from 'react';
import {
  Clock,
  Eye,
  MapPin,
  RotateCcw,
  Search,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { CATEGORY_META } from '../../data/siteData';
import type {
  BudgetFilter,
  Language,
  PriceSort,
  SiteSettings,
  TourCategory,
  TourPackage,
} from '../../types/site';
import { formatPrice, getText } from '../../utils/safeHelpers';
import { SafeImage } from '../SafeImage';

interface ToursSectionProps {
  language: Language;
  settings: SiteSettings;
  tours: TourPackage[];
  searchQuery: string;
  category: TourCategory | 'all';
  countryFilter: string;
  budget: BudgetFilter;
  sortBy: PriceSort;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: TourCategory | 'all') => void;
  onCountryChange: (value: string) => void;
  onBudgetChange: (value: BudgetFilter) => void;
  onSortChange: (value: PriceSort) => void;
  onResetFilters: () => void;
  onViewDetails: (tour: TourPackage) => void;
  onAddToCart: (tour: TourPackage) => void;
}

const CATEGORY_LIST: ReadonlyArray<TourCategory> = ['beach', 'historical', 'family', 'honeymoon'];

export function ToursSection({
  language,
  settings,
  tours,
  searchQuery,
  category,
  countryFilter,
  budget,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onCountryChange,
  onBudgetChange,
  onSortChange,
  onResetFilters,
  onViewDetails,
  onAddToCart,
}: ToursSectionProps) {
  const ar = language === 'ar';
  const safeTours = Array.isArray(tours) ? tours : [];

  const availableCountries = useMemo(() => {
    const map = new Map<string, string>();
    for (let i = 0; i < safeTours.length; i += 1) {
      const tour = safeTours[i];
      if (!tour) continue;
      const key = (tour.country?.en || tour.country?.ar || '').trim().toLowerCase();
      const label = getText(tour.country, language);
      if (key && label && !map.has(key)) {
        map.set(key, label);
      }
    }
    return Array.from(map.entries()).map(([value, label]) => ({ value, label }));
  }, [safeTours, language]);

  const filteredTours = useMemo(() => {
    const needle = (searchQuery ?? '').trim().toLowerCase();
    const list = safeTours.filter((tour) => {
      if (!tour) return false;
      if (category !== 'all' && tour.category !== category) return false;

      if (countryFilter !== 'all') {
        const key = (tour.country?.en || tour.country?.ar || '').trim().toLowerCase();
        if (key !== countryFilter) return false;
      }

      if (budget === 'under_800' && tour.price >= 800) return false;
      if (budget === '800_1500' && (tour.price < 800 || tour.price > 1500)) return false;
      if (budget === 'over_1500' && tour.price <= 1500) return false;

      if (needle) {
        const haystack = [
          tour.title?.ar ?? '',
          tour.title?.en ?? '',
          tour.destination?.ar ?? '',
          tour.destination?.en ?? '',
          tour.country?.ar ?? '',
          tour.country?.en ?? '',
          tour.summary?.ar ?? '',
          tour.summary?.en ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating_desc') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [safeTours, searchQuery, category, countryFilter, budget, sortBy]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    category !== 'all' ||
    countryFilter !== 'all' ||
    budget !== 'all' ||
    sortBy !== 'featured';

  return (
    <section id="tours" className="py-16 sm:py-22 bg-[#F8F7F4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E1D8] pb-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#946F38] uppercase">
              {ar ? 'وجهات مختارة' : 'CURATED PACKAGES'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0B1B2B]">
              {ar ? 'الوجهات والرحلات السياحية' : 'Destinations & Tour Packages'}
            </h2>
          </div>
          <p className="text-sm text-[#5A6570] tabular-nums">
            {ar
              ? `عرض ${filteredTours.length} من أصل ${safeTours.length} رحلة`
              : `Showing ${filteredTours.length} of ${safeTours.length} tours`}
          </p>
        </div>

        {/* Category Tabs + Full Filters */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`h-9 px-4 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                category === 'all'
                  ? 'bg-[#0B1B2B] border-[#0B1B2B] text-white'
                  : 'bg-white border-[#E5E1D8] text-[#1C252E] hover:border-[#0B1B2B]'
              }`}
            >
              {ar ? 'الكل' : 'All'}
            </button>
            {CATEGORY_LIST.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`h-9 px-4 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0B1B2B] border-[#0B1B2B] text-white'
                    : 'bg-white border-[#E5E1D8] text-[#1C252E] hover:border-[#0B1B2B]'
                }`}
              >
                {CATEGORY_META[cat]?.label?.[language] ?? cat}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#E5E1D8] rounded-sm p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-[#5A6570] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={ar ? 'بحث بالاسم أو الوجهة...' : 'Search tour or destination...'}
                aria-label={ar ? 'بحث في الرحلات' : 'Search tours'}
                className="w-full h-10 ps-9 pe-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={countryFilter}
                onChange={(e) => onCountryChange(e.target.value)}
                aria-label={ar ? 'تصفية حسب الدولة' : 'Filter by country'}
                className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
              >
                <option value="all">{ar ? 'جميع الدول' : 'All countries'}</option>
                {availableCountries.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={budget}
                onChange={(e) => onBudgetChange(e.target.value as BudgetFilter)}
                aria-label={ar ? 'تصفية حسب الميزانية' : 'Filter by budget'}
                className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
              >
                <option value="all">{ar ? 'كل الميزانيات' : 'All budgets'}</option>
                <option value="under_800">{ar ? 'أقل من 800' : 'Under 800'}</option>
                <option value="800_1500">{ar ? '800 – 1500' : '800 – 1500'}</option>
                <option value="over_1500">{ar ? 'أكثر من 1500' : 'Over 1500'}</option>
              </select>
            </div>

            <div className="lg:col-span-3 flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as PriceSort)}
                aria-label={ar ? 'ترتيب النتائج' : 'Sort results'}
                className="flex-1 h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
              >
                <option value="featured">{ar ? 'الترتيب: المميزة أولاً' : 'Sort: Featured'}</option>
                <option value="price_asc">{ar ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                <option value="price_desc">{ar ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                <option value="rating_desc">{ar ? 'الأعلى تقييماً' : 'Highest Rated'}</option>
              </select>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="h-10 w-10 border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm inline-flex items-center justify-center text-[#0B1B2B] shrink-0 cursor-pointer"
                  aria-label={ar ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
                  title={ar ? 'إعادة ضبط الفلاتر' : 'Reset filters'}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredTours.length === 0 ? (
          <div className="bg-white border border-[#E5E1D8] rounded-sm py-16 px-6 text-center space-y-4">
            <p className="text-base font-semibold text-[#0B1B2B]">
              {ar ? 'لم يتم العثور على رحلات مطابقة لخيارات البحث.' : 'No tours match your current filters.'}
            </p>
            <p className="text-sm text-[#5A6570]">
              {ar
                ? 'جرّب تغيير الفئة أو الميزانية، أو أرسل لنا طلب رحلة مخصصة.'
                : 'Try adjusting the filters or request a custom itinerary below.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="h-10 px-5 bg-[#0B1B2B] text-white text-sm font-semibold rounded-sm cursor-pointer"
            >
              {ar ? 'عرض جميع الرحلات' : 'Show All Tours'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTours.map((tour) => {
              const title = getText(tour.title, language);
              const destination = getText(tour.destination, language);
              const country = getText(tour.country, language);
              const duration = getText(tour.duration, language);
              const catLabel = CATEGORY_META[tour.category]?.label?.[language] ?? tour.category;
              const priceLabel = formatPrice(
                tour.price,
                settings?.currencySymbol ?? '$',
                settings?.currencyCode ?? 'USD'
              );

              return (
                <article
                  key={tour.id}
                  className="bg-white border border-[#E5E1D8] hover:border-[#B38A4C] rounded-sm overflow-hidden flex flex-col transition-all duration-300 group"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] bg-[#0B1B2B] overflow-hidden">
                    <SafeImage
                      src={tour.image}
                      alt={title}
                      fallbackTitle={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 start-3 px-2.5 py-1 bg-[#0B1B2B]/90 text-[#F8F7F4] text-[11px] font-semibold rounded-sm">
                      {catLabel}
                    </span>
                    <span className="absolute top-3 end-3 px-2 py-1 bg-white/95 text-[#0B1B2B] text-xs font-semibold rounded-sm inline-flex items-center gap-1 tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#B38A4C] fill-[#B38A4C]" />
                      {Number(tour.rating ?? 0).toFixed(1)}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1 gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs text-[#5A6570]">
                        <MapPin className="w-3.5 h-3.5 text-[#946F38] shrink-0" />
                        <span className="truncate">
                          {destination}
                          {country ? ` · ${country}` : ''}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#0B1B2B] leading-snug line-clamp-2 min-h-[2.75rem]">
                        {title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-[#5A6570] border-t border-[#E5E1D8] pt-3 mt-auto">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#0F5257]" />
                        {duration}
                      </span>
                      <div className="text-end">
                        <span className="block text-[10px] text-[#5A6570]">
                          {ar ? 'للفرد يبدأ من' : 'Per person'}
                        </span>
                        <span className="text-base font-bold text-[#0B1B2B] tabular-nums font-mono">
                          {priceLabel}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onViewDetails(tour)}
                        className="h-9 px-3 border border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B] text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{ar ? 'التفاصيل' : 'Details'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(tour)}
                        className="h-9 px-3 bg-[#B38A4C] hover:bg-[#946F38] text-[#0B1B2B] text-xs font-bold rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{ar ? 'أضف للسلة' : 'Add'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
