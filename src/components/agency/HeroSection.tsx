import { ArrowDown, Search } from 'lucide-react';
import { CATEGORY_META, HERO_IMAGE } from '../../data/siteData';
import type { BudgetFilter, Language, SiteSettings, TourCategory } from '../../types/site';
import { getText } from '../../utils/safeHelpers';
import { SafeImage } from '../SafeImage';

interface HeroSectionProps {
  language: Language;
  settings: SiteSettings;
  searchQuery: string;
  category: TourCategory | 'all';
  budget: BudgetFilter;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: TourCategory | 'all') => void;
  onBudgetChange: (value: BudgetFilter) => void;
  onSubmitSearch: () => void;
}

const CATEGORIES: ReadonlyArray<TourCategory> = ['beach', 'historical', 'family', 'honeymoon'];

export function HeroSection({
  language,
  settings,
  searchQuery,
  category,
  budget,
  onSearchChange,
  onCategoryChange,
  onBudgetChange,
  onSubmitSearch,
}: HeroSectionProps) {
  const ar = language === 'ar';
  const heroTitle = getText(
    settings?.heroTitle,
    language,
    ar ? 'اكتشف العالم... ورحلتك تبدأ معنا' : 'Discover the World, Effortlessly Curated'
  );
  const heroSubtitle = getText(
    settings?.heroSubtitle,
    language,
    ar
      ? 'برامج سياحية مختارة بأسعار واضحة وتخطيط يومي متكامل.'
      : 'Curated travel programs with transparent pricing and day-by-day planning.'
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitSearch();
  };

  return (
    <section
      id="home"
      className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#0B1B2B] overflow-hidden"
    >
      <SafeImage
        src={HERO_IMAGE}
        alt={heroTitle}
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B]/90 via-[#0B1B2B]/55 to-[#0B1B2B]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#E2C28B] uppercase">
            {getText(settings?.brandName, language, 'RIHAL TRAVEL')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.18]">
            {heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#F8F7F4]/90 leading-relaxed max-w-2xl">
            {heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onSubmitSearch}
              className="h-11 px-6 bg-[#B38A4C] hover:bg-[#946F38] text-[#0B1B2B] font-bold text-sm rounded-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{ar ? 'تصفح الرحلات' : 'Explore Tours'}</span>
              <ArrowDown className="w-4 h-4" />
            </button>
            <a
              href="#custom-trip"
              className="h-11 px-6 border border-white/50 hover:border-white hover:bg-white/10 text-white font-semibold text-sm rounded-sm inline-flex items-center transition-colors"
            >
              {ar ? 'اطلب رحلة مخصصة' : 'Request Custom Trip'}
            </a>
          </div>
        </div>

        {/* Quick Search / Filter Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 sm:mt-14 bg-white border border-[#E5E1D8] rounded-sm p-3 sm:p-4 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="hero-search-destination"
                className="block text-xs font-semibold text-[#5A6570] mb-1.5"
              >
                {ar ? 'ابحث عن الوجهة أو اسم الرحلة' : 'Destination or tour name'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#5A6570] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  id="hero-search-destination"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={ar ? 'مثال: شرم الشيخ، المالديف، سويسرا...' : 'e.g. Sharm, Maldives, Alps...'}
                  className="w-full h-11 ps-9 pe-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm text-[#1C252E] outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="hero-search-category"
                className="block text-xs font-semibold text-[#5A6570] mb-1.5"
              >
                {ar ? 'الفئة' : 'Category'}
              </label>
              <select
                id="hero-search-category"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value as TourCategory | 'all')}
                className="w-full h-11 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm text-[#1C252E] outline-none"
              >
                <option value="all">{ar ? 'جميع الفئات' : 'All categories'}</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_META[cat]?.label?.[language] ?? cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="hero-search-budget"
                className="block text-xs font-semibold text-[#5A6570] mb-1.5"
              >
                {ar ? 'الميزانية' : 'Budget'}
              </label>
              <select
                id="hero-search-budget"
                value={budget}
                onChange={(e) => onBudgetChange(e.target.value as BudgetFilter)}
                className="w-full h-11 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm text-[#1C252E] outline-none"
              >
                <option value="all">{ar ? 'الكل' : 'Any'}</option>
                <option value="under_800">{ar ? 'أقل من 800' : 'Under 800'}</option>
                <option value="800_1500">{ar ? '800 – 1500' : '800 – 1500'}</option>
                <option value="over_1500">{ar ? 'أكثر من 1500' : 'Over 1500'}</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-11 px-4 bg-[#0B1B2B] hover:bg-[#132A40] text-white font-semibold text-sm rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{ar ? 'بحث' : 'Search'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
