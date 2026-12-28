import heroCoastImg from '../assets/images/hero_rihal_coast_1798328795555.jpg';
import maldivesVillaImg from '../assets/images/dest_maldives_villa_1798328795601.jpg';
import egyptNileImg from '../assets/images/dest_egypt_nile_1798328795736.jpg';
import europeAlpsImg from '../assets/images/dest_europe_alps_1798328796293.jpg';
import turkeyCappadociaImg from '../assets/images/dest_turkey_cappadocia_1798328796590.jpg';
import arabianDesertImg from '../assets/images/dest_arabian_desert_1798328797251.jpg';
import redSeaBeachImg from '../assets/images/dest_redsea_beach_1798463127315.jpg';
import historicPyramidsImg from '../assets/images/dest_historic_pyramids_1798463127795.jpg';
import type {
  AdminCredentials,
  FaqEntry,
  LocalizedText,
  SiteSettings,
  TestimonialItem,
  TourCategory,
  TourPackage,
} from '../types/site';

/**
 * ============================================================================
 * ملف البيانات المركزي القابل للتخصيص بسهولة — src/data/siteData.ts
 * يمكنك تعديل اسم الشركة، رقم الواتساب، روابط فيسبوك وإنستغرام، العملة،
 * بيانات دخول الإدارة الافتراضية، وقائمة الرحلات والأسعار من هنا مباشرة.
 * ============================================================================
 */

export const HERO_IMAGE = heroCoastImg;

export const BUNDLED_TOUR_IMAGES: ReadonlyArray<{
  key: string;
  label: LocalizedText;
  src: string;
}> = [
  { key: 'redSea', label: { ar: 'شاطئ شرم الشيخ والبحر الأحمر', en: 'Red Sea & Sharm El Sheikh' }, src: redSeaBeachImg },
  { key: 'pyramids', label: { ar: 'الأهرامات والجيزة التاريخية', en: 'Great Pyramids of Giza' }, src: historicPyramidsImg },
  { key: 'maldives', label: { ar: 'فلل المالديف فوق الماء', en: 'Maldives Overwater Villas' }, src: maldivesVillaImg },
  { key: 'nile', label: { ar: 'النيل والأقصر وأسوان', en: 'Nile River, Luxor & Aswan' }, src: egyptNileImg },
  { key: 'alps', label: { ar: 'جبال الألب الأوروبية', en: 'European Alps & Lakes' }, src: europeAlpsImg },
  { key: 'cappadocia', label: { ar: 'كابادوكيا — تركيا', en: 'Cappadocia — Turkey' }, src: turkeyCappadociaImg },
  { key: 'desert', label: { ar: 'منتجع الصحراء العربية', en: 'Arabian Desert Retreat' }, src: arabianDesertImg },
  { key: 'coast', label: { ar: 'ساحل متوسطي ويخت خاص', en: 'Mediterranean Coast & Yacht' }, src: heroCoastImg },
];

export const CATEGORY_META: Record<
  TourCategory,
  { label: LocalizedText; short: LocalizedText }
> = {
  beach: {
    label: { ar: 'شاطئية', en: 'Beach' },
    short: { ar: 'استجمام وبحر', en: 'Sea & Sun' },
  },
  historical: {
    label: { ar: 'تاريخية', en: 'Historical' },
    short: { ar: 'آثار وثقافة', en: 'Heritage' },
  },
  family: {
    label: { ar: 'عائلية', en: 'Family' },
    short: { ar: 'مناسبة للعائلة', en: 'For Families' },
  },
  honeymoon: {
    label: { ar: 'شهر عسل', en: 'Honeymoon' },
    short: { ar: 'إقامة رومانسية', en: 'Romantic Escape' },
  },
};

export const CURRENCY_OPTIONS: ReadonlyArray<{ code: string; symbol: string; label: LocalizedText }> = [
  { code: 'USD', symbol: '$', label: { ar: 'دولار أمريكي (USD $)', en: 'US Dollar (USD $)' } },
  { code: 'EGP', symbol: 'EGP', label: { ar: 'جنيه مصري (EGP)', en: 'Egyptian Pound (EGP)' } },
  { code: 'SAR', symbol: 'SAR', label: { ar: 'ريال سعودي (SAR)', en: 'Saudi Riyal (SAR)' } },
  { code: 'AED', symbol: 'AED', label: { ar: 'درهم إماراتي (AED)', en: 'UAE Dirham (AED)' } },
  { code: 'EUR', symbol: '€', label: { ar: 'يورو (EUR €)', en: 'Euro (EUR €)' } },
];

/**
 * بيانات دخول لوحة الإدارة الافتراضية (حماية واجهة فقط للنشر الثابت بدون خادم).
 * يُنصح بتغييرها من هنا قبل النشر على Vercel أو Cloudflare Pages.
 */
export const DEFAULT_ADMIN_CREDENTIALS: AdminCredentials = {
  email: 'admin@rihal-travel.com',
  username: 'admin',
  password: 'rihal2026',
};

/**
 * الإعدادات العامة للشركة ووسائل التواصل.
 * اترك رقم الواتساب فارغاً حتى تضيف رقمك الرسمي، أو أدخله بالصيغة الدولية بدون "+" (مثال: 2010XXXXXXXX).
 * عند ترك الرقم فارغاً يفتح زر واتساب نافذة WhatsApp الرسمية مع الرسالة الجاهزة لتحديد المستلم،
 * وبمجرد إضافة رقمك من هنا أو من لوحة الإدارة يتجه الزر مباشرة لمحادثتك.
 */
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: {
    ar: 'رِحال للسياحة والسفر',
    en: 'RIHAL TRAVEL',
  },
  tagline: {
    ar: 'نصمّم رحلاتك بعناية من الفكرة حتى العودة',
    en: 'Thoughtfully crafted journeys from departure to return',
  },
  whatsappNumber: '',
  phone: '',
  email: 'reservations@rihal-travel.com',
  address: {
    ar: 'أضف عنوان الفرع الرسمي من لوحة الإدارة',
    en: 'Add your official office address in Admin Settings',
  },
  workingHours: {
    ar: 'يومياً من 9 صباحاً حتى 10 مساءً',
    en: 'Daily from 9:00 AM to 10:00 PM',
  },
  facebookUrl: '',
  instagramUrl: '',
  currencyCode: 'USD',
  currencySymbol: '$',
  heroTitle: {
    ar: 'اكتشف العالم... ورحلتك تبدأ معنا',
    en: 'Discover the World, Effortlessly Curated',
  },
  heroSubtitle: {
    ar: 'برامج سياحية شاطئية وتاريخية وعائلية وشهر عسل، بأسعار واضحة وتخطيط يومي متكامل ودعم مباشر عبر واتساب.',
    en: 'Curated beach escapes, heritage tours, family holidays, and honeymoons with transparent pricing and direct WhatsApp concierge.',
  },
};

export const DEFAULT_TOURS: TourPackage[] = [
  {
    id: 'tour-sharm-redsea',
    slug: 'sharm-el-sheikh-red-sea-escape',
    title: {
      ar: 'استجمام شرم الشيخ والبحر الأحمر',
      en: 'Sharm El Sheikh Red Sea Escape',
    },
    destination: {
      ar: 'شرم الشيخ',
      en: 'Sharm El Sheikh',
    },
    country: {
      ar: 'مصر',
      en: 'Egypt',
    },
    category: 'beach',
    duration: {
      ar: '5 أيام / 4 ليالٍ',
      en: '5 Days / 4 Nights',
    },
    nights: 4,
    price: 420,
    rating: 4.9,
    reviewsCount: 128,
    image: redSeaBeachImg,
    featured: true,
    summary: {
      ar: 'إقامة فاخرة شاملة الإفطار والعشاء على شاطئ البحر الأحمر، مع رحلة يخت إلى جزيرة تيران وأنشطة سنوركلينج بين الشعاب المرجانية.',
      en: 'Sun-drenched resort stay on the Red Sea coast with half-board dining, a private yacht excursion to Tiran Island, and coral reef snorkeling.',
    },
    included: {
      ar: [
        'إقامة 4 ليالٍ في منتجع 5 نجوم على البحر مباشرة',
        'وجبتا الإفطار والعشاء يومياً (بوفيه مفتوح)',
        'رحلة بحرية باليخت إلى جزيرة تيران مع الغداء',
        'استقبال وتوصيل من وإلى مطار شرم الشيخ',
      ],
      en: [
        '4 nights in a beachfront 5-star resort',
        'Daily breakfast and dinner buffet',
        'Tiran Island yacht cruise with onboard lunch',
        'Round-trip Sharm El Sheikh airport transfers',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الداخلي أو الدولي',
        'معدات الغوص الاحترافي والأنشطة الاختيارية',
        'المصروفات الشخصية والإكراميات',
      ],
      en: [
        'Domestic or international flights',
        'Scuba diving courses and optional water sports',
        'Personal expenses and gratuities',
      ],
    },
    cancellationPolicy: {
      ar: 'إلغاء مجاني حتى 10 أيام قبل موعد السفر، وخصم ليلة واحدة بعد ذلك حسب سياسة المنتجع.',
      en: 'Free cancellation up to 10 days before departure; one-night charge applies thereafter per resort policy.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول والتسكين بالمنتجع', en: 'Arrival & Resort Check-in' },
        description: {
          ar: 'استقبال خاص في المطار، الانتقال للمنتجع، وقت حر على الشاطئ وعشاء ترحيبي.',
          en: 'Airport greeting, private transfer to the resort, beach leisure time, and welcome dinner.',
        },
      },
      {
        day: 2,
        title: { ar: 'رحلة اليخت إلى جزيرة تيران', en: 'Tiran Island Yacht Excursion' },
        description: {
          ar: 'إبحار كامل مع وقفات سباحة وسنوركلينج وغداء بحري على متن اليخت.',
          en: 'Full-day yacht sail with reef snorkeling stops and freshly prepared lunch onboard.',
        },
      },
      {
        day: 3,
        title: { ar: 'محمية رأس محمد أو وقت حر', en: 'Ras Mohammed or Leisure Day' },
        description: {
          ar: 'استمتع بشاطئ المنتجع أو انضم لرحلة اختيارية لاستكشاف محمية رأس محمد.',
          en: 'Relax by the pool or join an optional guided trip to Ras Mohammed National Park.',
        },
      },
      {
        day: 4,
        title: { ar: 'سفاري صحراوي وجولة خليج نعمة', en: 'Desert Sunset & Naama Bay' },
        description: {
          ar: 'تجربة غروب اختيارية في الصحراء تليها جولة مسائية هادئة في سوهو سكوير أو خليج نعمة.',
          en: 'Optional desert sunset ride followed by an evening stroll through Soho Square or Naama Bay.',
        },
      },
      {
        day: 5,
        title: { ar: 'تسجيل المغادرة والعودة', en: 'Check-out & Departure' },
        description: {
          ar: 'الإفطار الأخير وتسجيل المغادرة ثم التوصيل المريح إلى المطار.',
          en: 'Final breakfast, smooth check-out, and private transfer back to the airport.',
        },
      },
    ],
  },
  {
    id: 'tour-cairo-pyramids',
    slug: 'cairo-giza-heritage-journey',
    title: {
      ar: 'سحر القاهرة والأهرامات والمتحف الكبير',
      en: 'Cairo, Pyramids & Grand Museum Tour',
    },
    destination: {
      ar: 'القاهرة والجيزة',
      en: 'Cairo & Giza',
    },
    country: {
      ar: 'مصر',
      en: 'Egypt',
    },
    category: 'historical',
    duration: {
      ar: '4 أيام / 3 ليالٍ',
      en: '4 Days / 3 Nights',
    },
    nights: 3,
    price: 540,
    rating: 4.8,
    reviewsCount: 94,
    image: historicPyramidsImg,
    featured: true,
    summary: {
      ar: 'جولة تاريخية متكاملة مع مرشد سياحي معتمد تشمل أهرامات الجيزة وأبو الهول والمتحف المصري الكبير وحي خان الخليلي.',
      en: 'Guided heritage journey covering the Great Pyramids, Sphinx, Grand Egyptian Museum, Historic Cairo citadels, and Khan El Khalili.',
    },
    included: {
      ar: [
        'إقامة 3 ليالٍ بفندق 5 نجوم مع الإفطار اليومي',
        'مرشد سياحي متخصص باللغة العربية أو الإنجليزية',
        'تذاكر دخول الأهرامات والمتحف والقلعة',
        'تنقلات بسيارة خاصة مكيفة طوال البرنامج',
      ],
      en: [
        '3 nights in a 5-star hotel with daily breakfast',
        'Licensed Egyptologist guide (Arabic or English)',
        'Entrance fees to Pyramids, Museum, and Citadel',
        'Private air-conditioned vehicle for all tours',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الدولي',
        'الدخول داخل الهرم الأكبر (تذكرة إضافية)',
        'الغداء والعشاء غير المذكورين بالبرنامج',
      ],
      en: [
        'International airfare',
        'Optional inner Great Pyramid chamber ticket',
        'Lunches and dinners not listed in itinerary',
      ],
    },
    cancellationPolicy: {
      ar: 'إمكانية التعديل أو الإلغاء المجاني حتى 7 أيام قبل بدء الرحلة.',
      en: 'Free modification or cancellation up to 7 days prior to arrival.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول وعشاء نيلي اختياري', en: 'Arrival & Nile Evening' },
        description: {
          ar: 'الاستقبال بمطار القاهرة والتسكين بالفندق مع أمسية حرة مطلة على النيل.',
          en: 'Cairo airport meet-and-greet, hotel check-in, and relaxed evening by the Nile.',
        },
      },
      {
        day: 2,
        title: { ar: 'الأهرامات وأبو الهول ومنطقة البانوراما', en: 'Pyramids & Sphinx' },
        description: {
          ar: 'زيارة صباحية مبكرة للأهرامات، جولة البانوراما التصويرية، وتمثال أبو الهول.',
          en: 'Morning exploration of the Giza plateau, panoramic viewpoint, and Great Sphinx.',
        },
      },
      {
        day: 3,
        title: { ar: 'المتحف المصري الكبير والقاهرة التاريخية', en: 'Grand Museum & Old Cairo' },
        description: {
          ar: 'جولة ثقافية داخل قاعات المتحف، ثم زيارة قلعة صلاح الدين وأسواق خان الخليلي.',
          en: 'Curated museum visit followed by Saladin Citadel and Khan El Khalili bazaar.',
        },
      },
      {
        day: 4,
        title: { ar: 'الإفطار والمغادرة', en: 'Breakfast & Departure' },
        description: {
          ar: 'وقت حر للتسوق السريع ثم التوصيل إلى مطار القاهرة الدولي.',
          en: 'Brief morning leisure before private airport transfer.',
        },
      },
    ],
  },
  {
    id: 'tour-maldives-honeymoon',
    slug: 'maldives-overwater-honeymoon',
    title: {
      ar: 'شهر عسل المالديف — فيلا فوق الماء',
      en: 'Maldives Overwater Honeymoon',
    },
    destination: {
      ar: 'جزر المالديف',
      en: 'Maldives',
    },
    country: {
      ar: 'المالديف',
      en: 'Maldives',
    },
    category: 'honeymoon',
    duration: {
      ar: '6 أيام / 5 ليالٍ',
      en: '6 Days / 5 Nights',
    },
    nights: 5,
    price: 1850,
    rating: 5.0,
    reviewsCount: 76,
    image: maldivesVillaImg,
    featured: true,
    summary: {
      ar: 'تجربة شهر عسل لا تُنسى في فيلا خاصة فوق المياه الفيروزية مع مسبح إنفينيتي، عشاء رومانسي على الشاطئ، ونقل بالقارب السريع.',
      en: 'Intimate honeymoon sanctuary in an overwater villa with private plunge pool, candlelit beach dinner, and speedboat transfers.',
    },
    included: {
      ar: [
        '5 ليالٍ في فيلا فاخرة فوق الماء مع مسبح خاص',
        'نقل ذهاب وعودة بالقارب السريع من مطار ماليه',
        'إفطار عائم مرة واحدة وعشاء رومانسي على الشاطئ',
        'تزيين خاص لغرفة العرسان وكيكة ترحيبية',
      ],
      en: [
        '5 nights in a private overwater pool villa',
        'Round-trip speedboat transfers from Male airport',
        'One floating breakfast and one candlelit beach dinner',
        'Honeymoon suite setup and welcome cake',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الدولي إلى ماليه',
        'الضرائب الخضراء الإضافية إن وُجدت بعد التعديل',
        'جلسات السبا والرحلات البحرية الاختيارية',
      ],
      en: [
        'International flights to Male',
        'Optional spa treatments and private excursions',
        'Personal expenses and travel insurance',
      ],
    },
    cancellationPolicy: {
      ar: 'تطبق شروط المنتجع الموسمية؛ الإلغاء المجاني غالباً قبل 21 يوماً من الوصول.',
      en: 'Seasonal resort policy applies; free cancellation is typically up to 21 days before arrival.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى ماليه والانتقال للجزيرة', en: 'Male Arrival & Island Transfer' },
        description: {
          ar: 'استقبال ومرافقة إلى القارب السريع ثم التسكين بالفيلا الخاصة فوق الماء.',
          en: 'VIP meet-and-greet, scenic speedboat ride, and overwater villa check-in.',
        },
      },
      {
        day: 2,
        title: { ar: 'إفطار عائم ووقت استرخاء خاص', en: 'Floating Breakfast & Lagoon Time' },
        description: {
          ar: 'صباح هادئ بالمسبح الخاص ونزول مباشر للبحر من شرفة الفيلا.',
          en: 'Morning floating breakfast and direct lagoon swimming from your villa deck.',
        },
      },
      {
        day: 3,
        title: { ar: 'رحلة غروب ومشاهدة الدلافين', en: 'Sunset Dolphin Cruise' },
        description: {
          ar: 'جولة بحرية رومانسية عند الغروب تليها جلسة هادئة على الشاطئ.',
          en: 'Romantic sunset dhoni cruise in search of dolphins across the atoll.',
        },
      },
      {
        day: 4,
        title: { ar: 'عشاء خاص على ضوء الشموع', en: 'Candlelit Beach Dinner' },
        description: {
          ar: 'يوم حر بالكامل ثم عشاء خاص لشخصين على الرمال البيضاء تحت النجوم.',
          en: 'Full day of island serenity culminating in a private beachside dinner.',
        },
      },
      {
        day: 5,
        title: { ar: 'السبا والسنوركلينج بين الشعاب', en: 'Spa & House Reef Snorkeling' },
        description: {
          ar: 'استمتع بآخر يوم في الجزيرة مع جلسة استرخاء أو استكشاف الحياة البحرية.',
          en: 'Final island day for reef snorkeling or an optional couples spa session.',
        },
      },
      {
        day: 6,
        title: { ar: 'المغادرة والعودة', en: 'Check-out & Return' },
        description: {
          ar: 'الإفطار الأخير والانتقال بالقارب السريع إلى مطار ماليه الدولي.',
          en: 'Breakfast and speedboat transfer back to Male International Airport.',
        },
      },
    ],
  },
  {
    id: 'tour-luxor-aswan-nile',
    slug: 'luxor-aswan-nile-cruise',
    title: {
      ar: 'نايل كروز الأقصر وأسوان الفاخرة',
      en: 'Luxury Luxor & Aswan Nile Cruise',
    },
    destination: {
      ar: 'الأقصر وأسوان',
      en: 'Luxor & Aswan',
    },
    country: {
      ar: 'مصر',
      en: 'Egypt',
    },
    category: 'historical',
    duration: {
      ar: '5 أيام / 4 ليالٍ',
      en: '5 Days / 4 Nights',
    },
    nights: 4,
    price: 790,
    rating: 4.9,
    reviewsCount: 112,
    image: egyptNileImg,
    featured: true,
    summary: {
      ar: 'إبحار هادئ بين أعظم معابد الحضارة المصرية على متن باخرة نيلية 5 نجوم إقامة كاملة مع مرشد سياحي ومزارات الكرنك وفيلة ووادي الملوك.',
      en: 'Sail timelessly along the Nile aboard a 5-star cruise with full-board dining and expert-guided visits to Karnak, Valley of the Kings, and Philae.',
    },
    included: {
      ar: [
        '4 ليالٍ على باخرة نيلية 5 نجوم (إقامة كاملة)',
        'جميع جولات البر الشرقي والغربي ومعابد إدفو وكوم أمبو وفيلة',
        'مرشد سياحي متخصص مرافق للمجموعة',
        'الاستقبال والتوصيل من المطار أو المحطة',
      ],
      en: [
        '4 nights on a 5-star Nile cruise (full board)',
        'Guided tours of Karnak, Valley of the Kings, Edfu, Kom Ombo, and Philae',
        'Dedicated Egyptologist tour guide',
        'Airport or train station transfers',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الداخلي أو القطار',
        'المشروبات الإضافية على متن الباخرة',
        'رحلة منطاد الأقصر ومعبد أبو سمبل (اختيارية)',
      ],
      en: [
        'Domestic flights or sleeper train tickets',
        'Extra beverages onboard',
        'Optional hot air balloon ride and Abu Simbel excursion',
      ],
    },
    cancellationPolicy: {
      ar: 'إلغاء مجاني حتى 14 يوماً قبل موعد الإبحار واسترداد كامل المبلغ المدفوع.',
      en: 'Free cancellation up to 14 days before sailing with full refund.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى الأقصر ومعابد البر الشرقي', en: 'Luxor Arrival & East Bank' },
        description: {
          ar: 'التسكين بالباخرة، الغداء، ثم زيارة معبدي الكرنك والأقصر.',
          en: 'Embarkation, lunch onboard, and guided tour of Karnak and Luxor Temples.',
        },
      },
      {
        day: 2,
        title: { ar: 'البر الغربي والإبحار نحو إدفو', en: 'West Bank & Sail to Edfu' },
        description: {
          ar: 'زيارة وادي الملوك ومعبد حتشبسوت وتمثالي ممنون، ثم الإبحار بعد الظهيرة.',
          en: 'Morning at Valley of the Kings and Hatshepsut Temple, followed by afternoon sailing.',
        },
      },
      {
        day: 3,
        title: { ar: 'معبدا إدفو وكوم أمبو', en: 'Edfu & Kom Ombo Temples' },
        description: {
          ar: 'جولة صباحية في إدفو وإبحار مريح نحو كوم أمبو وقت الغروب.',
          en: 'Explore Edfu Temple by morning and Kom Ombo overlooking the Nile at sunset.',
        },
      },
      {
        day: 4,
        title: { ar: 'أسوان ومعبد فيلة والسد العالي', en: 'Aswan, Philae & High Dam' },
        description: {
          ar: 'زيارة معبد فيلة والمسلة الناقصة مع رحلة فلوكة نيلية تقليدية.',
          en: 'Visit the High Dam and Philae Island, finishing with a serene felucca sail.',
        },
      },
      {
        day: 5,
        title: { ar: 'الإفطار والمغادرة', en: 'Disembarkation' },
        description: {
          ar: 'تسجيل المغادرة من الباخرة والتوصيل إلى مطار أو محطة أسوان.',
          en: 'Final breakfast onboard and private transfer to Aswan airport or station.',
        },
      },
    ],
  },
  {
    id: 'tour-europe-alps-family',
    slug: 'swiss-alpine-family-retreat',
    title: {
      ar: 'رحلة العائلة إلى بحيرات وجبال الألب',
      en: 'European Alps Family Lake Retreat',
    },
    destination: {
      ar: 'إنترلاكن ولوزيرن',
      en: 'Interlaken & Lucerne',
    },
    country: {
      ar: 'سويسرا',
      en: 'Switzerland',
    },
    category: 'family',
    duration: {
      ar: '7 أيام / 6 ليالٍ',
      en: '7 Days / 6 Nights',
    },
    nights: 6,
    price: 1620,
    rating: 4.9,
    reviewsCount: 64,
    image: europeAlpsImg,
    featured: true,
    summary: {
      ar: 'برنامج عائلي مريح بين الطبيعة السويسرية الخلابة يشمل فنادق مناسبة للعائلات وتذاكر القطارات البانورامية وتلفريك القمم الثلجية.',
      en: 'Relaxed family-paced Alpine holiday with connecting hotel rooms, panoramic Swiss trains, lake cruises, and mountain cable cars.',
    },
    included: {
      ar: [
        '6 ليالٍ في فنادق 4 نجوم عائلية مع الإفطار',
        'بطاقة القطارات والتنقلات الداخلية السويسرية',
        'تذاكر رحلة بحيرة لوزيرن وتلفريك قمة تيتليس',
        'مساعدة في تجهيز ملف التأشيرة (شنغن)',
      ],
      en: [
        '6 nights in family-friendly 4-star hotels with breakfast',
        'Swiss rail & regional transit pass',
        'Lake Lucerne cruise and Mt. Titlis cable car tickets',
        'Schengen visa file preparation support',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الدولي ورسوم التأشيرة القنصلية',
        'وجبات الغداء والعشاء',
        'تأمين السفر الشخصي',
      ],
      en: [
        'International flights and embassy visa fees',
        'Lunches and dinners',
        'Personal travel insurance',
      ],
    },
    cancellationPolicy: {
      ar: 'تطبق شروط الفنادق الأوروبية وتُوضّح كتابةً قبل التأكيد النهائي.',
      en: 'European supplier terms apply and are confirmed in writing before final payment.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى زيورخ والانتقال إلى لوزيرن', en: 'Zurich Arrival & Lucerne' },
        description: {
          ar: 'رحلة قطار سريعة إلى لوزيرن والتسكين وجولة مسائية على جسر تشابل.',
          en: 'Direct scenic rail to Lucerne, hotel check-in, and Chapel Bridge walk.',
        },
      },
      {
        day: 2,
        title: { ar: 'رحلة بحيرة لوزيرن وقمة تيتليس', en: 'Lake Lucerne & Mt. Titlis' },
        description: {
          ar: 'يوم عائلي ممتع بين المياه الفيروزية والثلوج الدائمة.',
          en: 'Memorable family day combining a calm lake cruise and alpine peak views.',
        },
      },
      {
        day: 3,
        title: { ar: 'القطار البانورامي إلى إنترلاكن', en: 'Panoramic Train to Interlaken' },
        description: {
          ar: 'رحلة عبر الممرات الخضراء والشلالات مع وقت حر بوسط إنترلاكن.',
          en: 'Scenic journey through mountain passes with free evening in Interlaken.',
        },
      },
      {
        day: 4,
        title: { ar: 'وادي لوتربرونين وشلالات جيس باخ', en: 'Lauterbrunnen Valley' },
        description: {
          ar: 'استكشاف القرى السويسرية الهادئة ومسارات المشي السهلة للأطفال.',
          en: 'Easy family walking trails past waterfalls and wooden alpine chalets.',
        },
      },
      {
        day: 5,
        title: { ar: 'قمة يونغفراو أو جريندلفالد', en: 'Grindelwald & First Cliff Walk' },
        description: {
          ar: 'أجواء جبلية مذهلة مع أنشطة ترفيهية مناسبة لجميع الأعمار.',
          en: 'Breathtaking alpine vistas and gentle outdoor fun for all ages.',
        },
      },
      {
        day: 6,
        title: { ar: 'بحيرة برينز وجولة تسوق', en: 'Lake Brienz & Leisure' },
        description: {
          ar: 'جولة اختيارية بالمركب وشراء الهدايا والشوكولاتة السويسرية.',
          en: 'Boat trip on Lake Brienz and free time for Swiss chocolates.',
        },
      },
      {
        day: 7,
        title: { ar: 'العودة إلى زيورخ والمغادرة', en: 'Return to Zurich Airport' },
        description: {
          ar: 'الإفطار والانتقال المباشر بالقطار إلى مطار زيورخ الدولي.',
          en: 'Breakfast and smooth train connection directly to Zurich Airport.',
        },
      },
    ],
  },
  {
    id: 'tour-turkey-cappadocia',
    slug: 'istanbul-cappadocia-wonders',
    title: {
      ar: 'إسطنبول وكابادوكيا — البالون والتاريخ',
      en: 'Istanbul & Cappadocia Magic',
    },
    destination: {
      ar: 'إسطنبول وكابادوكيا',
      en: 'Istanbul & Cappadocia',
    },
    country: {
      ar: 'تركيا',
      en: 'Turkey',
    },
    category: 'honeymoon',
    duration: {
      ar: '6 أيام / 5 ليالٍ',
      en: '6 Days / 5 Nights',
    },
    nights: 5,
    price: 920,
    rating: 4.8,
    reviewsCount: 109,
    image: turkeyCappadociaImg,
    featured: true,
    summary: {
      ar: 'رحلة تجمع بين سحر البوسفور في إسطنبول ومشهد مناطيد كابادوكيا وقت الشروق مع الإقامة في فندق كهفي أنيق.',
      en: 'Pair the grandeur of the Bosphorus with Cappadocia sunrise balloons and an authentic boutique cave hotel stay.',
    },
    included: {
      ar: [
        '3 ليالٍ في إسطنبول + ليلتان في فندق كهفي بكابادوكيا',
        'الطيران الداخلي ذهاب وعودة بين إسطنبول وكابادوكيا',
        'جولة بحرية في مضيق البوسفور وجولة الوديان الحمراء',
        'الاستقبال والتوصيل بجميع المطارات',
      ],
      en: [
        '3 nights in Istanbul + 2 nights in a Cappadocia cave hotel',
        'Round-trip domestic flights between Istanbul and Cappadocia',
        'Bosphorus cruise and guided Cappadocia valleys tour',
        'All private airport transfers',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الدولي',
        'رحلة ركوب المنطاد الهوائي (تُحجز حسب الطقس)',
        'الوجبات غير المدرجة',
      ],
      en: [
        'International airfare',
        'Hot air balloon flight ticket (weather dependent)',
        'Unlisted meals and personal shopping',
      ],
    },
    cancellationPolicy: {
      ar: 'إلغاء مجاني حتى 10 أيام قبل الوصول ما عدا تذاكر الطيران الداخلي غير المستردة.',
      en: 'Free cancellation up to 10 days before departure, excluding non-refundable domestic flight fares.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى إسطنبول', en: 'Arrival in Istanbul' },
        description: {
          ar: 'استقبال خاص، التسكين بالفندق القريب من تقسيم أو السلطان أحمد.',
          en: 'Private greeting and transfer to your centrally located boutique hotel.',
        },
      },
      {
        day: 2,
        title: { ar: 'المعالم العثمانية والبسفور', en: 'Old City & Bosphorus' },
        description: {
          ar: 'جولة تشمل آيا صوفيا والجامع الأزرق ثم رحلة بحرية وقت الغروب.',
          en: 'Explore Hagia Sophia, Blue Mosque, and a golden-hour Bosphorus cruise.',
        },
      },
      {
        day: 3,
        title: { ar: 'الطيران إلى كابادوكيا', en: 'Flight to Cappadocia' },
        description: {
          ar: 'الانتقال للطيران الداخلي والتسكين بالفندق الكهفي ومشاهدة الغروب.',
          en: 'Domestic flight, cave hotel check-in, and scenic sunset viewpoint.',
        },
      },
      {
        day: 4,
        title: { ar: 'شروق المناطيد وجولة الوديان', en: 'Balloon Sunrise & Valleys' },
        description: {
          ar: 'صباح ساحر مع إطلالة المناطيد، تليه جولة في متحف جوريمي المفتوح.',
          en: 'Iconic sunrise sky filled with balloons followed by Goreme Open-Air Museum.',
        },
      },
      {
        day: 5,
        title: { ar: 'العودة إلى إسطنبول والتسوق', en: 'Return to Istanbul' },
        description: {
          ar: 'العودة بالطائرة ووقت حر في البازار الكبير وشارع الاستقلال.',
          en: 'Afternoon flight back with leisure shopping at the Grand Bazaar.',
        },
      },
      {
        day: 6,
        title: { ar: 'المغادرة', en: 'Departure' },
        description: {
          ar: 'الإفطار الأخير والتوصيل إلى مطار إسطنبول الدولي.',
          en: 'Final breakfast and private transfer to Istanbul Airport.',
        },
      },
    ],
  },
  {
    id: 'tour-dubai-family-desert',
    slug: 'dubai-arabian-desert-family',
    title: {
      ar: 'مغامرة دبي ومنتجع الصحراء للعائلة',
      en: 'Dubai & Arabian Desert Family Week',
    },
    destination: {
      ar: 'دبي',
      en: 'Dubai',
    },
    country: {
      ar: 'الإمارات',
      en: 'UAE',
    },
    category: 'family',
    duration: {
      ar: '5 أيام / 4 ليالٍ',
      en: '5 Days / 4 Nights',
    },
    nights: 4,
    price: 1080,
    rating: 4.7,
    reviewsCount: 83,
    image: arabianDesertImg,
    featured: false,
    summary: {
      ar: 'إجازة عائلية متكاملة تجمع بين معالم دبي الحديثة وسهرة سفاري صحراوي راقية في مخيم عربي مجهز للأطفال والكبار.',
      en: 'A vibrant family break pairing Dubai icons with a serene luxury Arabian desert safari and curated kid-friendly attractions.',
    },
    included: {
      ar: [
        '4 ليالٍ في فندق 5 نجوم مع الإفطار اليومي',
        'رحلة سفاري صحراوي بسيارة دفع رباعي مع عشاء مشويات',
        'جولة دبي سيتي وتذاكر الصعود إلى برج خليفة',
        'الاستقبال والتوصيل من مطار دبي الدولي',
      ],
      en: [
        '4 nights in a 5-star hotel with daily breakfast',
        'Private 4x4 desert safari with traditional BBQ dinner',
        'Dubai city highlights tour & Burj Khalifa observation deck',
        'Round-trip Dubai Airport transfers',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران الدولي وتأشيرة الإمارات',
        'دخول مدن الألعاب الإضافية عند الطلب',
        'المصروفات الشخصية',
      ],
      en: [
        'International airfare and UAE entry visa',
        'Optional theme park passes',
        'Personal expenses',
      ],
    },
    cancellationPolicy: {
      ar: 'إلغاء مجاني حتى 7 أيام قبل تاريخ الوصول.',
      en: 'Free cancellation up to 7 days prior to arrival.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول وجولة المارينا المسائية', en: 'Arrival & Marina Walk' },
        description: {
          ar: 'استقبال في المطار وتسكين بالفندق مع جولة مسائية حرة بدبي مارينا.',
          en: 'Airport transfer, check-in, and relaxed evening stroll at Dubai Marina.',
        },
      },
      {
        day: 2,
        title: { ar: 'معالم دبي وبرج خليفة', en: 'Dubai Icons & Burj Khalifa' },
        description: {
          ar: 'جولة نهارية تليها زيارة دبي مول وعرض النافورة الراقصة.',
          en: 'City discovery concluding at Dubai Mall, Burj Khalifa, and the fountains.',
        },
      },
      {
        day: 3,
        title: { ar: 'سفاري الصحراء العربية', en: 'Arabian Desert Safari' },
        description: {
          ar: 'مغامرة بين الكثبان الرملية، غروب شمس استثنائي وعشاء عربي أصيل.',
          en: 'Dune drive, camel encounter, sunset views, and family BBQ under the stars.',
        },
      },
      {
        day: 4,
        title: { ar: 'يوم حر للشاطئ أو مدن الألعاب', en: 'Beach or Theme Park Day' },
        description: {
          ar: 'استمتع بشاطئ جميرا أو أضف رحلة اختيارية لأحد المتنزهات العائلية.',
          en: 'Leisure at Jumeirah Beach or optional family theme park excursion.',
        },
      },
      {
        day: 5,
        title: { ar: 'التسوق السريع والمغادرة', en: 'Departure' },
        description: {
          ar: 'الإفطار الأخير وتسجيل المغادرة والتوصيل إلى مطار دبي.',
          en: 'Breakfast, check-out, and private transfer to Dubai Airport.',
        },
      },
    ],
  },
  {
    id: 'tour-mediterranean-yacht',
    slug: 'mediterranean-coastal-retreat',
    title: {
      ar: 'إجازة الساحل المتوسطي واليخت الخاص',
      en: 'Mediterranean Coast & Yacht Week',
    },
    destination: {
      ar: 'سواحل البحر المتوسط',
      en: 'Mediterranean Coast',
    },
    country: {
      ar: 'اليونان',
      en: 'Greece',
    },
    category: 'beach',
    duration: {
      ar: '6 أيام / 5 ليالٍ',
      en: '6 Days / 5 Nights',
    },
    nights: 5,
    price: 1390,
    rating: 4.8,
    reviewsCount: 52,
    image: heroCoastImg,
    featured: false,
    summary: {
      ar: 'أجواء صيفية راقية مع إطلالات بحرية بانورامية، إقامة فندقية بوتيكية، ويوم إبحار خاص بين الخلجان الصافية.',
      en: 'Elevated coastal living featuring cliffside boutique accommodation and a full-day private yacht sail to hidden turquoise coves.',
    },
    included: {
      ar: [
        '5 ليالٍ في فندق بوتيكي مطل على البحر مع الإفطار',
        'يوم إبحار كامل على متن يخت خاص مع وجبة غداء خفيفة',
        'جولات ساحلية وتنقلات خاصة من المطار',
      ],
      en: [
        '5 nights in a sea-view boutique hotel with breakfast',
        'Full-day private yacht excursion with coastal lunch',
        'Round-trip airport transfers and coastal orientation',
      ],
    },
    excluded: {
      ar: [
        'تذاكر الطيران والتأشيرة',
        'الأنشطة البحرية الإضافية والمشروبات',
      ],
      en: [
        'Airfare and visa fees',
        'Extra water sports and beverages',
      ],
    },
    cancellationPolicy: {
      ar: 'تطبق شروط الفنادق واليخت؛ يُنصح بالتأكيد قبل 30 يوماً في موسم الصيف.',
      en: 'Peak summer hotel and yacht terms apply; confirm at least 30 days ahead.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول والاستجمام على البحر', en: 'Coastal Arrival' },
        description: {
          ar: 'استقبال خاص وتسكين بالغرفة البحرية مع وقت حر للغروب.',
          en: 'Transfer to your cliffside hotel with sunset sea views.',
        },
      },
      {
        day: 2,
        title: { ar: 'يوم اليخت الخاص بين الخلجان', en: 'Private Yacht Day' },
        description: {
          ar: 'استكشاف الخلجان البكر والسباحة في المياه الزرقاء الصافية.',
          en: 'Swim in crystalline bays unreachable by road on a tailored yacht route.',
        },
      },
      {
        day: 3,
        title: { ar: 'البلدة القديمة والأسواق الساحلية', en: 'Old Town Exploration' },
        description: {
          ar: 'جولة صباحية بين الأزقة البيضاء والمطاعم المطلة على الميناء.',
          en: 'Walk whitewashed alleys, local ateliers, and harborfront cafes.',
        },
      },
      {
        day: 4,
        title: { ar: 'يوم شاطئي حر', en: 'Leisure Beach Day' },
        description: {
          ar: 'استرخاء تام على الشاطئ الخاص مع خدمة كاملة.',
          en: 'Unwind by the private cove and soak up the Mediterranean sun.',
        },
      },
      {
        day: 5,
        title: { ar: 'جولة غروب وعشاء وداعي', en: 'Sunset & Farewell Dinner' },
        description: {
          ar: 'وقت حر للتصوير والتسوق ثم أمسية هادئة مطلة على البحر.',
          en: 'Free afternoon followed by a relaxed evening overlooking the water.',
        },
      },
      {
        day: 6,
        title: { ar: 'تسجيل المغادرة', en: 'Check-out & Transfer' },
        description: {
          ar: 'الإفطار الأخير والتوصيل المباشر إلى المطار.',
          en: 'Breakfast and smooth private transfer to the airport.',
        },
      },
    ],
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tm-1',
    name: { ar: 'م. أحمد الشريف', en: 'Eng. Ahmed El-Sherif' },
    tripTitle: { ar: 'نايل كروز الأقصر وأسوان', en: 'Luxor & Aswan Nile Cruise' },
    rating: 5,
    comment: {
      ar: 'تنظيم راقٍ ودقيق في كل موعد، الباخرة كانت ممتازة والمرشد السياحي أضاف قيمة كبيرة لتجربتنا العائلية.',
      en: 'Impeccable timing at every stop. The Nile vessel was serene and our Egyptologist brought every temple to life.',
    },
  },
  {
    id: 'tm-2',
    name: { ar: 'سارة وكريم محمود', en: 'Sara & Karim Mahmoud' },
    tripTitle: { ar: 'شهر عسل المالديف', en: 'Maldives Honeymoon' },
    rating: 5,
    comment: {
      ar: 'أجمل إجازة في حياتنا؛ كل التفاصيل من لحظة الاستقبال في مطار ماليه حتى العشاء الرومانسي كانت مرتبة بسلاسة تامة.',
      en: 'Everything from the speedboat greeting in Male to our candlelit dinner on the sand was effortlessly arranged.',
    },
  },
  {
    id: 'tm-3',
    name: { ar: 'د. ندى المنشاوي', en: 'Dr. Nada El-Menshawy' },
    tripTitle: { ar: 'رحلة العائلة إلى سويسرا', en: 'Swiss Alps Family Retreat' },
    rating: 5,
    comment: {
      ar: 'الفنادق كانت قريبة من المحطات ومناسبة للأطفال، والتواصل السريع عبر واتساب طوال الرحلة أعطانا راحة بال حقيقية.',
      en: 'Family-friendly hotels right near the stations, plus responsive WhatsApp support that gave us total peace of mind.',
    },
  },
];

export const DEFAULT_FAQS: FaqEntry[] = [
  {
    id: 'faq-1',
    question: {
      ar: 'كيف أؤكد الحجز بعد إرسال السلة أو اختيار الرحلة؟',
      en: 'How do I confirm my booking after sending my cart?',
    },
    answer: {
      ar: 'عند الضغط على زر الإرسال عبر واتساب تصلنا جميع تفاصيل رحلتك وعدد الأفراد والسعر الإجمالي التقديري، فنؤكد معك التوفر الفعلي ومواعيد الطيران ونرسل لك عرض السعر النهائي مكتوباً.',
      en: 'When you tap send via WhatsApp, we receive your selected tours, traveler counts, and estimated total. Our team verifies live availability and replies with a written final confirmation.',
    },
  },
  {
    id: 'faq-2',
    question: {
      ar: 'هل يمكنني تعديل عدد الأفراد أو تخصيص البرنامج؟',
      en: 'Can I adjust traveler numbers or customize an itinerary?',
    },
    answer: {
      ar: 'نعم بالتأكيد. يمكنك تعديل عدد الأفراد مباشرة من نافذة تفاصيل الرحلة أو السلة، كما يمكنك استخدام نموذج «طلب رحلة مخصصة» لتصميم برنامج يناسب ميزانيتك وتواريخك.',
      en: 'Absolutely. Adjust travelers right inside the tour details modal or booking cart, or use the Custom Trip Form to tailor a completely bespoke itinerary.',
    },
  },
  {
    id: 'faq-3',
    question: {
      ar: 'هل تشمل الأسعار تذاكر الطيران الدولي؟',
      en: 'Are international flights included in listed prices?',
    },
    answer: {
      ar: 'توضّح كل رحلة بدقة ما تشمله وما لا تشمله داخل نافذة التفاصيل. غالباً تكون الأسعار بدون الطيران الدولي لتمنحك مرونة اختيار المطار والموعد والدرجة المناسبة، مع إمكانية إضافته عند الحجز.',
      en: 'Each tour clearly lists what is included and excluded. International airfare is typically quoted separately so you can pick your preferred airline, dates, and cabin class.',
    },
  },
  {
    id: 'faq-4',
    question: {
      ar: 'ما هي سياسة الإلغاء والتعديل؟',
      en: 'What is your cancellation and modification policy?',
    },
    answer: {
      ar: 'تختلف سياسة الإلغاء حسب الوجهة والفندق والموسم، وهي موضّحة داخل كل رحلة على حدة وتُؤكّد لك مكتوبة قبل إتمام أي دفعة مالية.',
      en: 'Cancellation terms vary by hotel, destination, and season. Every tour states its policy inside the details view and terms are always confirmed in writing prior to payment.',
    },
  },
];
