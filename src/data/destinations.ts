import type { DestinationInfo } from '../types/travel';
import { RIHAL_IMAGES } from './assets';

export const DESTINATIONS_LIST: DestinationInfo[] = [
  {
    slug: 'egypt',
    name: { ar: 'مصر — النيل والبحر الأحمر', en: 'Egypt — Nile & Red Sea' },
    country: { ar: 'مصر', en: 'Egypt' },
    regionLabel: { ar: 'السياحة الداخلية', en: 'Domestic Heritage' },
    tagline: {
      ar: 'من معابد الأقصر وأسوان الخالدة إلى هدوء شواطئ البحر الأحمر.',
      en: 'From timeless temples along the Nile to serene Red Sea coastlines.',
    },
    description: {
      ar: 'تجمع مصر بين التاريخ العريق والمنتجعات الساحلية الدافئة طوال العام. نصمم رحلات داخلية مرنة تناسب العائلات، الأزواج، والمجموعات بوسائل انتقال مريحة وإقامات مختارة.',
      en: 'Egypt blends extraordinary heritage with warm year-round coastlines. We craft flexible domestic journeys for families, couples, and cultural groups.',
    },
    bestSeason: { ar: 'أكتوبر – أبريل (الأقصر وأسوان) · طوال العام للسواحل', en: 'Oct – Apr (Upper Egypt) · Year-round (Coast)' },
    recommendedDuration: { ar: '4 – 7 ليالٍ', en: '4 – 7 Nights' },
    image: RIHAL_IMAGES.egyptNile,
    categories: ['egypt_domestic', 'cruise'],
    highlights: {
      ar: ['إبحار نيلي بين الأقصر وأسوان', 'رحلات فلوكة هادئة وقت الغروب', 'مرشدون أثريون متخصصون', 'خيارات منتجعات البحر الأحمر'],
      en: ['Luxor to Aswan Nile sailing', 'Golden-hour felucca cruises', 'Curated heritage guiding', 'Red Sea resort add-ons'],
    },
  },
  {
    slug: 'maldives',
    name: { ar: 'جزر المالديف', en: 'Maldives' },
    country: { ar: 'المالديف', en: 'Maldives' },
    regionLabel: { ar: 'المحيط الهندي', en: 'Indian Ocean' },
    tagline: {
      ar: 'فلل فوق الماء وبحيرات فيروزية تمنحك أقصى درجات الخصوصية والهدوء.',
      en: 'Overwater sanctuaries above crystalline lagoons crafted for quiet restoration.',
    },
    description: {
      ar: 'الوجهة الأولى لشهر العسل والاستجمام البحري. نختار لك المنتجع الأنسب لميزانيتك وننسق الانتقالات بالقارب السريع أو الطائرة المائية بدقة.',
      en: 'A sanctuary for honeymoons and unhurried coastal rest, pairing the right island resort with seamless speedboat or seaplane transfers.',
    },
    bestSeason: { ar: 'نوفمبر – أبريل', en: 'November – April' },
    recommendedDuration: { ar: '4 – 6 ليالٍ', en: '4 – 6 Nights' },
    image: RIHAL_IMAGES.maldivesVilla,
    categories: ['maldives', 'honeymoon', 'international'],
    highlights: {
      ar: ['فلل شاطئية وفوق الماء', 'تنقلات قارب سريع أو طائرة مائية', 'ترتيبات شهر العسل عند الطلب', 'أنشطة غطس واسترخاء'],
      en: ['Beach & overwater villas', 'Speedboat or seaplane transfers', 'Honeymoon suite touches', 'Coral reef snorkeling'],
    },
  },
  {
    slug: 'europe',
    name: { ar: 'أوروبا — النمسا وسويسرا', en: 'Europe — Austria & Switzerland' },
    country: { ar: 'النمسا وسويسرا', en: 'Austria & Switzerland' },
    regionLabel: { ar: 'القمم والبحيرات', en: 'Alpine Europe' },
    tagline: {
      ar: 'قرى جبلية هادئة، بحيرات زمردية، ورحلات قطار بانورامية.',
      en: 'Historic lakeside towns, emerald peaks, and scenic European rail routes.',
    },
    description: {
      ar: 'برامج أوروبية متوازنة تجمع بين المدن التاريخية والطبيعة الجبلية الساحرة مع المساعدة في تجهيز ملف تأشيرة شنغن واختيار الفنادق القريبة من الوسط.',
      en: 'Well-paced European circuits linking historic centers and alpine lakes with Schengen documentation guidance.',
    },
    bestSeason: { ar: 'مايو – أكتوبر · ديسمبر للأجواء الشتوية', en: 'May – Oct · Dec (Winter)' },
    recommendedDuration: { ar: '7 – 10 ليالٍ', en: '7 – 10 Nights' },
    image: RIHAL_IMAGES.europeAlps,
    categories: ['europe', 'international'],
    highlights: {
      ar: ['مساعدة تجهيز ملف شنغن', 'قطارات بانورامية أو سائق خاص', 'هالشتات وإنترلاكن ولوسيرن', 'فنادق مختارة مع الإفطار'],
      en: ['Schengen file guidance', 'Panoramic rail or chauffeur', 'Hallstatt, Interlaken & Lucerne', 'Central lakeside stays'],
    },
  },
  {
    slug: 'turkey',
    name: { ar: 'تركيا — إسطنبول وكابادوكيا', en: 'Turkey — Istanbul & Cappadocia' },
    country: { ar: 'تركيا', en: 'Turkey' },
    regionLabel: { ar: 'تلاقي الشرق والغرب', en: 'Heritage & Skies' },
    tagline: {
      ar: 'إطلالات البوسفور والتراث العثماني مع سحر الفنادق الحجرية والمناطيد.',
      en: 'Bosphorus waterfronts and Ottoman heritage paired with Cappadocia dawn valleys.',
    },
    description: {
      ar: 'وجهة غنية ومحببة للعائلات والأزواج على حد سواء، تمتاز بتنوع الأنشطة والمأكولات وسهولة التنقل بين إسطنبول والوديان الصخرية في كابادوكيا.',
      en: 'A vibrant, versatile escape combining cultural Istanbul neighborhoods with cave-hotel serenity in Cappadocia.',
    },
    bestSeason: { ar: 'أبريل – يونيو · سبتمبر – نوفمبر', en: 'Apr – Jun · Sep – Nov' },
    recommendedDuration: { ar: '6 – 8 ليالٍ', en: '6 – 8 Nights' },
    image: RIHAL_IMAGES.turkeyCappadocia,
    categories: ['turkey', 'international', 'honeymoon'],
    highlights: {
      ar: ['جولة بحرية في البوسفور', 'إقامة في فندق كهفي بكابادوكيا', 'خيار رحلة المنطاد الهوائي', 'انتقالات مطار وطيران داخلي'],
      en: ['Scenic Bosphorus cruise', 'Boutique Cappadocia cave stays', 'Optional sunrise balloon ride', 'Domestic flights & transfers'],
    },
  },
  {
    slug: 'gulf',
    name: { ar: 'السعودية والإمارات', en: 'Saudi Arabia & UAE' },
    country: { ar: 'السعودية والإمارات', en: 'Saudi & UAE' },
    regionLabel: { ar: 'الخليج العربي والروحانية', en: 'Gulf & Umrah' },
    tagline: {
      ar: 'من العمرة في مكة والمدينة إلى حداثة دبي ومنتجعات الصحراء الهادئة.',
      en: 'From spiritual Umrah journeys to modern Dubai and lantern-lit desert retreats.',
    },
    description: {
      ar: 'برامج متنوعة تشمل تنظيم رحلات العمرة الفردية والعائلية، وإجازات دبي والمنتجعات الصحراوية في العلا بتجهيز كامل للفنادق والتنقلات.',
      en: 'Flexible regional travel covering Umrah coordination in Makkah and Madinah as well as Dubai city stays and desert camps.',
    },
    bestSeason: { ar: 'أكتوبر – أبريل', en: 'October – April' },
    recommendedDuration: { ar: '4 – 7 ليالٍ', en: '4 – 7 Nights' },
    image: RIHAL_IMAGES.arabianDesert,
    categories: ['gulf', 'umrah', 'safari'],
    highlights: {
      ar: ['تنسيق برامج العمرة الفردية والعائلية', 'منتجعات صحراوية وسفاري دفع رباعي', 'فنادق عصرية قريبة من الحرم أو المزارات', 'انتقالات خاصة أو قطار الحرمين'],
      en: ['Tailored Umrah coordination', 'Desert retreats & 4x4 safari', 'Curated city & Haram-area hotels', 'Private vans or Haramain rail'],
    },
  },
  {
    slug: 'mediterranean',
    name: { ar: 'سواحل المتوسط والرحلات البحرية', en: 'Mediterranean Coast & Cruises' },
    country: { ar: 'البحر المتوسط', en: 'Mediterranean' },
    regionLabel: { ar: 'رحلات بحرية وكروز', en: 'Cruises & Yachts' },
    tagline: {
      ar: 'اكتشف عدة موانئ ساحلية وخلجان صافية في رحلة بحرية واحدة متكاملة.',
      en: 'Wake up in a new coastal harbor each morning aboard curated cruise liners.',
    },
    description: {
      ar: 'خيار فاخر لمن يفضل زيارة أكثر من مدينة ساحلية دون عناء حزم الحقائب يومياً، مع إقامة كاملة على متن السفينة وإمكانية إضافة الجولات البرية.',
      en: 'Effortless island-hopping with full-board stateroom stays, sunset decks, and curated shore excursions.',
    },
    bestSeason: { ar: 'مايو – أكتوبر', en: 'May – October' },
    recommendedDuration: { ar: '7 ليالٍ', en: '7 Nights' },
    image: RIHAL_IMAGES.heroCoast,
    categories: ['cruise', 'europe', 'international'],
    highlights: {
      ar: ['كبائن بحرية بشرفات خاصة', 'وجبات وإقامة كاملة على متن السفينة', 'زيارة عدة موانئ في رحلة واحدة', 'انتقالات الميناء والمطار'],
      en: ['Balcony & oceanview staterooms', 'Full-board main dining', 'Multi-port itinerary flow', 'Port-to-airport transfers'],
    },
  },
  {
    slug: 'asia',
    name: { ar: 'آسيا الاستوائية', en: 'Tropical Asia' },
    country: { ar: 'جنوب شرق آسيا', en: 'Southeast Asia' },
    regionLabel: { ar: 'الطبيعة والثقافة الآسيوية', en: 'Islands & Culture' },
    tagline: {
      ar: 'تناغم الغابات الخضراء والمنتجعات الساحلية والثقافات الآسيوية الثرية.',
      en: 'Lush highland terraces, serene islands, and vibrant culinary capitals.',
    },
    description: {
      ar: 'اختيارات مرنة بين بالي الإندونيسية، ماليزيا، وجزر تايلاند الهادئة مع سائق خاص خلال الجولات وتخطيط واضح لكل يوم.',
      en: 'Dual-stay itineraries linking Bali, Malaysia, or quiet Thai coastlines with private daily drivers.',
    },
    bestSeason: { ar: 'أبريل – أكتوبر (بالي) · نوفمبر – أبريل (تايلاند)', en: 'Apr – Oct (Bali) · Nov – Apr (Thailand)' },
    recommendedDuration: { ar: '7 – 10 ليالٍ', en: '7 – 10 Nights' },
    image: RIHAL_IMAGES.maldivesVilla,
    categories: ['asia', 'international', 'honeymoon'],
    highlights: {
      ar: ['إقامة مزدوجة بين الطبيعة والبحر', 'سائق خاص للجولات اليومية', 'مناسبة لشهر العسل والعائلات', 'مرونة اختيار الجزر والأنشطة'],
      en: ['Highland & coastal dual stays', 'Private sightseeing drivers', 'Ideal for couples & families', 'Flexible island pacing'],
    },
  },
];

export function findDestinationBySlug(slug?: string): DestinationInfo | undefined {
  if (!slug) return undefined;
  return DESTINATIONS_LIST.find((d) => d.slug === slug.toLowerCase());
}
