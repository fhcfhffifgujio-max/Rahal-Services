import type {
  ContactSettings,
  FAQItem,
  HomepageContent,
  Offer,
  SampleTestimonial,
  ServiceItem,
  Trip,
} from '../types/travel';
import { RIHAL_IMAGES } from './assets';

export const INITIAL_CONTACT: ContactSettings = {
  phone: '',
  whatsapp: '',
  email: '',
  address: {
    ar: '',
    en: '',
  },
  workingHours: {
    ar: 'السبت – الخميس · 10:00 ص – 8:00 م',
    en: 'Saturday – Thursday · 10:00 AM – 8:00 PM',
  },
  instagramUrl: '',
  facebookUrl: '',
};

export const INITIAL_HOMEPAGE: HomepageContent = {
  heroEyebrow: {
    ar: 'رِحال للسياحة والسفر',
    en: 'RIHAL TRAVEL',
  },
  heroHeadline: {
    ar: 'اكتشف العالم... ورحلتك تبدأ معنا',
    en: 'Discover the World. Your Journey Begins With Us.',
  },
  heroSubheadline: {
    ar: 'نصمم برامج سياحية متكاملة داخل مصر وحول العالم — من هدوء المالديف وسحر النيل إلى قمم أوروبا ورحلات العمرة، بعناية فائقة ووضوح تام في كل تفصيل.',
    en: 'We craft bespoke journeys across Egypt and worldwide — from serene Maldivian lagoons and Nile heritage cruises to alpine Europe and guided Umrah programs.',
  },
  heroCta: {
    ar: 'احجز رحلتك الآن',
    en: 'Plan Your Trip',
  },
  aboutTitle: {
    ar: 'تجربة سفر تُخطط بهدوء وتُنفذ بإتقان',
    en: 'Travel Planned Calmly and Delivered With Precision',
  },
  aboutBody: {
    ar: 'تأسست هوية رِحال لتقديم تنظيم سياحي يضع راحة المسافر وشفافية التفاصيل في المقدمة. نربطك بالوجهات والفنادق المناسبة لذوقك وميزانيتك، ونتابع معك كافة الخطوات من الاستفسار الأول وحتى عودتك سالماً.',
    en: 'Rihal was designed around clarity, comfort, and thoughtful curation. We match each traveler with the right destination, stay, and pace — guiding every step from initial inquiry to smooth return.',
  },
  ctaTitle: {
    ar: 'هل تخطط لرحلتك القادمة؟',
    en: 'Ready to Plan Your Next Journey?',
  },
  ctaBody: {
    ar: 'أرسل تفاصيل وجهتك وتاريخ سفرك المقترح، وسيقوم فريقنا بإعداد عرض سعر مخصص ومراجعته معك دون التزام مسبق.',
    en: 'Share your preferred destination and travel window, and our advisors will prepare a tailored quote with zero upfront obligation.',
  },
};

export const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-nile-luxury',
    slug: 'luxor-aswan-nile-journey',
    title: {
      ar: 'سحر النيل: رحلة الأقصر وأسوان التراثية',
      en: 'Nile Heritage: Luxor & Aswan Cruise',
    },
    destination: { ar: 'الأقصر وأسوان', en: 'Luxor & Aswan' },
    country: { ar: 'مصر', en: 'Egypt' },
    summary: {
      ar: 'إبحار نيلي هادئ بين أعظم المعابد الفرعونية مع إقامة فندقية مريحة وجولات مرشدة.',
      en: 'A serene Nile sailing linking ancient temples, private felucca evenings, and comfortable river stays.',
    },
    description: {
      ar: 'برنامج متكامل لاستكشاف جنوب مصر يجمع بين روعة الآثار المصرية القديمة في الكرنك ووادي الملوك وفيلة، مع لحظات استرخاء على ضفاف النيل في أسوان وجولات الفلوكة وقت الغروب.',
      en: 'An unhurried journey through Upper Egypt pairing monumental temples at Karnak, Valley of the Kings, and Philae with golden-hour felucca sails along the quiet banks of Aswan.',
    },
    categories: ['egypt_domestic', 'cruise'],
    styles: ['family', 'group'],
    duration: { ar: '5 أيام / 4 ليالٍ', en: '5 Days / 4 Nights' },
    nights: 4,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.egyptNile,
    gallery: [RIHAL_IMAGES.egyptNile, RIHAL_IMAGES.heroCoast, RIHAL_IMAGES.arabianDesert],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: 'إقامة على متن باخرة نيلية مختارة (4 أو 5 نجوم حسب الطلب) أو فندق مطل على النيل بنظام إقامة كاملة أو نصف إقامة.',
      en: 'Choice of curated 4- or 5-star Nile cruiser or riverside boutique hotel on full-board or half-board basis.',
    },
    transportDetails: {
      ar: 'انتقالات خاصة مكيفة من المطار أو محطة القطار، وقارب شراعي (فلوكة) للجولات النيلية.',
      en: 'Private air-conditioned airport or rail station transfers plus traditional felucca sailing.',
    },
    included: {
      ar: ['الإقامة الفندقية أو النيلية حسب الفئة المختارة', 'الاستقبال والتوصيل من وإلى المطار أو المحطة', 'مرشد سياحي متخصص خلال الجولات الرئيسية', 'تنسيق تذاكر الطيران الداخلي عند الطلب'],
      en: ['Selected Nile cruise or hotel accommodation', 'Private airport or station transfers', 'Guided visits to key archaeological landmarks', 'Optional domestic flight coordination'],
    },
    excluded: {
      ar: ['تذاكر الطيران ما لم يُنص على خلاف ذلك', 'تذاكر دخول بعض المزارات الاختيارية', 'المصاريف الشخصية والإكراميات'],
      en: ['Domestic airfare unless explicitly added', 'Optional site entry upgrades', 'Personal expenses and gratuities'],
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى الأقصر والبر الشرقي', en: 'Arrival in Luxor & East Bank' },
        description: {
          ar: 'استقبال خاص وتسكين، ثم جولة مسائية في معبدي الكرنك والأقصر.',
          en: 'Private meet-and-greet, check-in, and late-afternoon visits to Karnak and Luxor temples.',
        },
      },
      {
        day: 2,
        title: { ar: 'البر الغربي وبداية الإبحار', en: 'West Bank & Start of Sailing' },
        description: {
          ar: 'زيارة وادي الملوك ومعبد حتشبسوت ثم بدء الإبحار الهادئ نحو إدفو.',
          en: 'Explore the Valley of the Kings and Hatshepsut Temple before sailing south toward Edfu.',
        },
      },
      {
        day: 3,
        title: { ar: 'إدفو وكوم أمبو', en: 'Edfu & Kom Ombo' },
        description: {
          ar: 'جولة صباحية لمعبد إدفو ومتابعة الإبحار لزيارة معبد كوم أمبو وقت الغروب.',
          en: 'Morning stop at Edfu Temple followed by sunset exploration at Kom Ombo overlooking the river.',
        },
      },
      {
        day: 4,
        title: { ar: 'معالم أسوان وجولة الفلوكة', en: 'Aswan Highlights & Felucca Sail' },
        description: {
          ar: 'زيارة معبد فيلة والسد العالي ثم الاستمتاع برحلة فلوكة هادئة حول الجزر النيلية.',
          en: 'Visit Philae Temple and enjoy a golden-hour felucca drift around Elephantine Island.',
        },
      },
      {
        day: 5,
        title: { ar: 'المغادرة', en: 'Departure' },
        description: {
          ar: 'وجبة الإفطار وتسجيل المغادرة والتوصيل إلى مطار أسوان أو محطة القطار.',
          en: 'Breakfast, check-out, and private transfer to Aswan Airport or rail station.',
        },
      },
    ],
    cancellationPolicy: {
      ar: 'تخضع سياسة التعديل والإلغاء لشروط الباخرة أو الفندق وتذكرة الطيران المختارة، ويتم توضيحها مكتوبة ضمن عرض السعر النهائي قبل الدفع.',
      en: 'Amendment and cancellation terms depend on the selected vessel/hotel and airfare class and are detailed in writing inside your final quote.',
    },
  },
  {
    id: 'trip-maldives-retreat',
    slug: 'maldives-overwater-escape',
    title: {
      ar: 'هدوء المالديف: إقامة الفلل فوق الماء',
      en: 'Maldives Lagoon: Overwater Villa Escape',
    },
    destination: { ar: 'جزر المالديف', en: 'Maldives' },
    country: { ar: 'المالديف', en: 'Maldives' },
    summary: {
      ar: 'منتجعات خاصة فوق المياه الفيروزية مثالية لشهر العسل والاستجمام التام.',
      en: 'Secluded overwater sanctuaries above crystal lagoons crafted for honeymoons and quiet restoration.',
    },
    description: {
      ar: 'تجربة استوائية فاخرة تجمع بين الخصوصية المطلقة والمياه الصافية مع إمكانية اختيار فيلا شاطئية أو فوق الماء وتنسيق الانتقالات بالقارب السريع أو الطائرة المائية.',
      en: 'An island retreat combining complete privacy, turquoise coral lagoons, and seamless seaplane or speedboat transfers between Male and your chosen resort.',
    },
    categories: ['maldives', 'international', 'honeymoon'],
    styles: ['honeymoon', 'family'],
    duration: { ar: '6 أيام / 5 ليالٍ', en: '6 Days / 5 Nights' },
    nights: 5,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.maldivesVilla,
    gallery: [RIHAL_IMAGES.maldivesVilla, RIHAL_IMAGES.heroCoast],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: 'فيلا شاطئية أو فوق الماء (نصف إقامة أو شاملة كلياً) يتم اختيارها وفق الميزانية وتوفر الموسم.',
      en: 'Beach or overwater villa (half-board or all-inclusive) matched to your season and budget.',
    },
    transportDetails: {
      ar: 'استقبال في مطار ماليه وتنسيق القارب السريع أو الطائرة المائية إلى المنتجع.',
      en: 'Airport greeting in Male with coordinated speedboat or seaplane resort transfers.',
    },
    included: {
      ar: ['الإقامة المختارة في المنتجع', 'التنقلات البحرية أو الجوية الداخلية بالمالديف', 'دعم ترتيبات شهر العسل عند الطلب'],
      en: ['Selected resort villa stay', 'Round-trip speedboat or seaplane transfers', 'Optional honeymoon suite touches'],
    },
    excluded: {
      ar: ['تذاكر الطيران الدولية (تُضاف حسب الموعد)', 'الأنشطة البحرية الخاصة والسبا', 'الضرائب المحلية غير المذكورة في العرض'],
      en: ['International flights (quoted per travel dates)', 'Optional spa and private diving excursions', 'Local fees not itemized in quote'],
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول إلى ماليه والانتقال للجزيرة', en: 'Arrival in Male & Island Transfer' },
        description: {
          ar: 'استقبال في المطار والانتقال المباشر إلى المنتجع للاستقرار ومشاهدة الغروب.',
          en: 'Greeting at Male Airport followed by scenic transfer to your island sanctuary.',
        },
      },
      {
        day: 2,
        title: { ar: 'استجمام واستكشاف اللاجون', en: 'Lagoon Relaxation & Snorkeling' },
        description: {
          ar: 'يوم حر للسباحة والغطس السطحي بين الشعاب المرجانية القريبة من الفيلا.',
          en: 'Unscheduled day to swim and snorkel coral reefs right below your terrace.',
        },
      },
      {
        day: 3,
        title: { ar: 'رحلة بحرية وقت الغروب (اختياري)', en: 'Sunset Cruise (Optional)' },
        description: {
          ar: 'إمكانية ترتيب جولة بحرية هادئة مع عشاء خاص على الشاطئ.',
          en: 'Optional sunset dhoni sailing and private beachfront dining setup.',
        },
      },
      {
        day: 4,
        title: { ar: 'يوم سبا وعافية', en: 'Spa & Wellness Day' },
        description: {
          ar: 'وقت مخصص للاسترخاء الكامل والاستفادة من مرافق المنتجع.',
          en: 'Slow island living with spa treatments and ocean-view leisure.',
        },
      },
      {
        day: 5,
        title: { ar: 'يوم حر للتصوير والأنشطة المائية', en: 'Water Sports & Leisure' },
        description: {
          ar: 'تجربة التجديف أو الاستمتاع بأجواء الجزيرة قبل ليلة الختام.',
          en: 'Kayaking, lagoon paddleboarding, and relaxed final evening by the water.',
        },
      },
      {
        day: 6,
        title: { ar: 'العودة إلى مطار ماليه', en: 'Departure to Male Airport' },
        description: {
          ar: 'تسجيل المغادرة والانتقال إلى المطار وفق موعد الرحلة الدولية.',
          en: 'Check-out and timed transfer back to Male for your outbound flight.',
        },
      },
    ],
    cancellationPolicy: {
      ar: 'تطبق سياسات المنتجعات الفاخرة في المالديف حسب الموسم (ذروة أو عادي)، وتُرسل كافة الشروط مكتوبة قبل التأكيد.',
      en: 'Maldives resort cancellation windows vary by season and are confirmed in writing prior to payment.',
    },
  },
  {
    id: 'trip-europe-alps',
    slug: 'swiss-austrian-alps-tour',
    title: {
      ar: 'بحيرات وقمم أوروبا: النمسا وسويسرا',
      en: 'Alpine Lakes: Austria & Switzerland',
    },
    destination: { ar: 'هالشتات · سالزبورغ · إنترلاكن', en: 'Hallstatt · Salzburg · Interlaken' },
    country: { ar: 'النمسا وسويسرا', en: 'Austria & Switzerland' },
    summary: {
      ar: 'رحلة أوروبية هادئة بين القرى الجبلية والبحيرات الفيروزية والقطارات البانورامية.',
      en: 'A scenic European circuit uniting historic lakeside towns, granite peaks, and panoramic trains.',
    },
    description: {
      ar: 'برنامج مصمم لعشاق الطبيعة والهدوء الأوروبي يشمل الإقامة قرب البحيرات الجبلية في النمسا وسويسرا مع تنظيم التنقلات عبر القطارات أو السيارة الخاصة والمساعدة في ملف تأشيرة شنغن.',
      en: 'Tailored for lovers of refined alpine scenery, linking Austrian lake villages and Swiss mountain panoramas with rail passes or private chauffeur options and Schengen documentation guidance.',
    },
    categories: ['europe', 'international'],
    styles: ['honeymoon', 'family', 'group'],
    duration: { ar: '8 أيام / 7 ليالٍ', en: '8 Days / 7 Nights' },
    nights: 7,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.europeAlps,
    gallery: [RIHAL_IMAGES.europeAlps, RIHAL_IMAGES.heroCoast],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: 'فنادق مختارة قريبة من وسط المدن أو البحيرات مع وجبة إفطار يومية.',
      en: 'Selected centrally located or lakeside hotels with daily breakfast.',
    },
    transportDetails: {
      ar: 'خيار تذاكر القطارات الأوروبية السريعة أو سائق خاص للمجموعات والعائلات.',
      en: 'Choice of panoramic European rail tickets or private chauffeur-driven van.',
    },
    included: {
      ar: ['الإقامة الفندقية مع الإفطار', 'مراجعة وتجهيز ملف المساعدة لتأشيرة شنغن', 'مخطط يومي تفصيلي لأهم المزارات والمطاعم', 'تنسيق الانتقالات بين المدن'],
      en: ['Hotel accommodation with breakfast', 'Schengen visa documentation assistance', 'Detailed daily sightseeing guide', 'Inter-city transfer coordination'],
    },
    excluded: {
      ar: ['رسوم السفارة وإصدار التأشيرة', 'تذاكر الطيران الدولية', 'تذاكر التلفريك والمتاحف الاختيارية'],
      en: ['Official embassy visa fees', 'International airfare', 'Optional cable car and museum passes'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول إلى سالزبورغ', en: 'Arrival in Salzburg' }, description: { ar: 'استقبال وتسكين وجولة حرة في المدينة القديمة.', en: 'Check-in and relaxed evening stroll through Old Town.' } },
      { day: 2, title: { ar: 'يوم هالشتات وبحيرة ولفغانغ', en: 'Hallstatt & Lake Wolfgang' }, description: { ar: 'زيارة القرية الجبلية الشهيرة والتمتع بالإطلالات البانورامية.', en: 'Scenic excursion to Hallstatt village and lakeside viewpoints.' } },
      { day: 3, title: { ar: 'الانتقال إلى سويسرا', en: 'Transfer to Switzerland' }, description: { ar: 'رحلة بالقطار البانورامي عبر الوديان الجبلية.', en: 'Panoramic train journey across alpine valleys.' } },
      { day: 4, title: { ar: 'إنترلاكن وبحيرة برينز', en: 'Interlaken & Lake Brienz' }, description: { ar: 'جولة بحرية هادئة ومشاهدة القمم الثلجية.', en: 'Lake cruise and alpine viewpoints around Interlaken.' } },
      { day: 5, title: { ar: 'قمة جبلية اختيارية', en: 'Optional Alpine Peak Excursion' }, description: { ar: 'رحلة بالتلفريك لمشاهدة بانوراما الألب.', en: 'Cable-car ascent to snow-capped mountain panoramas.' } },
      { day: 6, title: { ar: 'لوسيرن وجسر تشابل', en: 'Lucerne & Chapel Bridge' }, description: { ar: 'يوم ثقافي في لوسيرن واستكشاف الأسواق المحلية.', en: 'Cultural day exploring Lucerne old quarter and waterfront.' } },
      { day: 7, title: { ar: 'زيورخ للتسوق والختام', en: 'Zurich Leisure & Shopping' }, description: { ar: 'وقت حر على ضفاف البحيرة والاستعداد للعودة.', en: 'Free afternoon by Lake Zurich before departure.' } },
      { day: 8, title: { ar: 'المغادرة', en: 'Departure' }, description: { ar: 'التوصيل إلى مطار زيورخ والعودة.', en: 'Private transfer to Zurich Airport.' } },
    ],
    cancellationPolicy: {
      ar: 'نوصي بحجز مرن للتأشيرة؛ يتم إيضاح شروط الفنادق والقطارات قبل أي سداد.',
      en: 'Visa-flexible booking options are available; exact supplier terms are provided before payment.',
    },
  },
  {
    id: 'trip-turkey-cappadocia',
    slug: 'istanbul-cappadocia-signature',
    title: {
      ar: 'إسطنبول وكابادوكيا: مزيج التاريخ والسماء',
      en: 'Istanbul & Cappadocia Signature',
    },
    destination: { ar: 'إسطنبول وكابادوكيا', en: 'Istanbul & Cappadocia' },
    country: { ar: 'تركيا', en: 'Turkey' },
    summary: {
      ar: 'إطلالات البوسفور العثمانية تلتقي بسحر الكهوف ومناطيد الفجر في كابادوكيا.',
      en: 'Historic Bosphorus avenues paired with sculpted valleys and sunrise hot air balloons.',
    },
    description: {
      ar: 'أحد أكثر البرامج تنوعاً يجمع بين الحيوية الثقافية لإسطنبول وهدوء الفنادق الحجرية والوديان الذهبية في كابادوكيا مع مرونة كاملة في اختيار الأنشطة.',
      en: 'A balanced Turkish escape uniting Ottoman heritage in Istanbul with cave-hotel tranquility across Cappadocia’s dramatic valleys.',
    },
    categories: ['turkey', 'international', 'honeymoon'],
    styles: ['honeymoon', 'family', 'group'],
    duration: { ar: '7 أيام / 6 ليالٍ', en: '7 Days / 6 Nights' },
    nights: 6,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.turkeyCappadocia,
    gallery: [RIHAL_IMAGES.turkeyCappadocia, RIHAL_IMAGES.heroCoast],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: '4 ليالٍ في إسطنبول (تقسيم أو السلطان أحمد) وليلتان في فندق كهفي مميز بكابادوكيا.',
      en: '4 nights in Istanbul plus 2 nights in a boutique Cappadocia stone or cave hotel.',
    },
    transportDetails: {
      ar: 'سيارة خاصة من وإلى المطارات، وتنسيق الطيران الداخلي بين إسطنبول وكابادوكيا.',
      en: 'Private airport transfers and domestic flight coordination between Istanbul and Cappadocia.',
    },
    included: {
      ar: ['الإقامة الفندقية مع وجبة الإفطار', 'انتقالات المطار الخاصة', 'جولات إرشادية اختيارية في إسطنبول وكابادوكيا'],
      en: ['Hotel stays with daily breakfast', 'Private airport transfers', 'Optional guided tours in both regions'],
    },
    excluded: {
      ar: ['رحلة المنطاد الهوائي (اختيارية وحسب الطقس)', 'تذاكر الطيران الدولية', 'المساعدة برسوم التأشيرة عند الحاجة'],
      en: ['Hot air balloon flight (optional, weather-dependent)', 'International flights', 'Visa government fees if applicable'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول إلى إسطنبول', en: 'Arrival in Istanbul' }, description: { ar: 'استقبال خاص وتسكين بالفندق.', en: 'Private airport pickup and hotel check-in.' } },
      { day: 2, title: { ar: 'إسطنبول التاريخية', en: 'Historic Peninsula' }, description: { ar: 'جولة السلطان أحمد، آيا صوفيا، والسوق المسقوف.', en: 'Explore Sultanahmet, Hagia Sophia, and the Grand Bazaar.' } },
      { day: 3, title: { ar: 'جولة البوسفور والجانب الآسيوي', en: 'Bosphorus Cruise' }, description: { ar: 'رحلة بحرية في مضيق البوسفور ووقت حر للأسواق.', en: 'Scenic Bosphorus cruise and cafe afternoon.' } },
      { day: 4, title: { ar: 'الطيران إلى كابادوكيا', en: 'Fly to Cappadocia' }, description: { ar: 'الوصول والتسكين بفندق حجري مع إطلالة على الوديان.', en: 'Domestic flight and check-in to a boutique valley hotel.' } },
      { day: 5, title: { ar: 'مناطيد الفجر والوديان الحمراء', en: 'Sunrise Balloons & Valleys' }, description: { ar: 'إمكانية حجز المنطاد فجراً ثم جولة المداخن والقرى الصخرية.', en: 'Optional dawn balloon ride followed by sculpted valley exploration.' } },
      { day: 6, title: { ar: 'العودة إلى إسطنبول', en: 'Return to Istanbul' }, description: { ar: 'وقت حر للتسوق في أحياء المدينة الراقية.', en: 'Final evening for shopping and dining in Istanbul.' } },
      { day: 7, title: { ar: 'المغادرة', en: 'Departure' }, description: { ar: 'التوصيل للمطار.', en: 'Transfer to Istanbul Airport.' } },
    ],
    cancellationPolicy: {
      ar: 'يتم تأكيد شروط رحلات الطيران الداخلي والفنادق وكذلك سياسة الطقس لرحلة المنطاد ضمن عرض السعر.',
      en: 'Domestic flight, hotel, and balloon weather refund rules are clearly outlined in your quote.',
    },
  },
  {
    id: 'trip-gulf-desert',
    slug: 'dubai-alula-desert-escape',
    title: {
      ar: 'الخليج والصحراء: دبي والعلا الفاخرة',
      en: 'Gulf Retreats: Dubai & AlUla Desert',
    },
    destination: { ar: 'الإمارات والسعودية', en: 'UAE & Saudi Arabia' },
    country: { ar: 'السعودية والإمارات', en: 'Saudi & UAE' },
    summary: {
      ar: 'إقامة عصرية في دبي أو هدوء المنتجعات الصحراوية المضيئة بين كثبان العلا وتكويناتها الصخرية.',
      en: 'Contemporary luxury stays in Dubai or lantern-lit desert sanctuaries framed by golden dunes.',
    },
    description: {
      ar: 'خيار مرن يتيح لك الجمع بين التسوق والترفيه العائلي في دبي، أو تجربة الاسترخاء الصحراوي الفريدة في منتجعات العلا وصحراء الخليج.',
      en: 'A flexible Gulf itinerary pairing modern coastal hospitality in Dubai with serene architectural desert camps and canyon heritage.',
    },
    categories: ['gulf', 'safari', 'international'],
    styles: ['adventure', 'family', 'honeymoon'],
    duration: { ar: '5 أيام / 4 ليالٍ', en: '5 Days / 4 Nights' },
    nights: 4,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.arabianDesert,
    gallery: [RIHAL_IMAGES.arabianDesert, RIHAL_IMAGES.heroCoast],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: 'إقامة في فندق 5 نجوم بدبي أو منتجع صحراوي مختار حسب الوجهة المطلوبة.',
      en: 'Curated 5-star city hotel in Dubai or boutique desert retreat.',
    },
    transportDetails: {
      ar: 'استقبال مطار وسيارات دفع رباعي مجهزة للرحلات الصحراوية.',
      en: 'Private airport transfers and 4x4 vehicles for desert excursions.',
    },
    included: {
      ar: ['الإقامة الفندقية مع الإفطار', 'انتقالات المطار', 'رحلة سفاري مسائية أو جولة مدينة اختيارية'],
      en: ['Hotel or camp stay with breakfast', 'Airport transfers', 'Evening desert safari or city tour option'],
    },
    excluded: {
      ar: ['تذاكر الطيران الدولية', 'تذاكر المعالم والأنشطة الترفيهية الإضافية', 'رسوم التأشيرة السياحية'],
      en: ['International airfare', 'Optional attraction tickets', 'Tourist visa fees'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول والتسكين', en: 'Arrival & Check-in' }, description: { ar: 'استقبال خاص ومساء حر لاكتشاف أجواء المدينة أو المنتجع.', en: 'Private welcome and relaxed evening at leisure.' } },
      { day: 2, title: { ar: 'معالم المدينة والواجهة البحرية', en: 'Modern Landmarks & Marina' }, description: { ar: 'جولة بانورامية لأبرز المعالم المعمارية والمناطق الساحلية.', en: 'Architectural sightseeing and waterfront dining.' } },
      { day: 3, title: { ar: 'سفاري الصحراء وتأمل النجوم', en: 'Desert Safari & Stargazing' }, description: { ar: 'رحلة دفع رباعي بين الكثبان وعشاء صحراوي هادئ تحت السماء.', en: '4x4 dune adventure and lantern-lit desert dinner under twilight skies.' } },
      { day: 4, title: { ar: 'يوم حر للتسوق والأنشطة', en: 'Leisure & Shopping' }, description: { ar: 'خيارات متنوعة للعائلات والأزواج.', en: 'Flexible leisure day for shopping or spa.' } },
      { day: 5, title: { ar: 'المغادرة', en: 'Departure' }, description: { ar: 'توصيل خاص إلى المطار.', en: 'Private airport drop-off.' } },
    ],
    cancellationPolicy: {
      ar: 'توضح شروط الإلغاء والتعديل بدقة حسب تواريخ الفعاليات والمواسم في الخليج.',
      en: 'Exact policy terms reflect seasonal Gulf event calendars and are shared in writing.',
    },
  },
  {
    id: 'trip-med-cruise',
    slug: 'mediterranean-yacht-cruise',
    title: {
      ar: 'رحلة بحرية فاخرة: سواحل المتوسط',
      en: 'Mediterranean Coastal Cruise & Yacht',
    },
    destination: { ar: 'جزر وسواحل المتوسط', en: 'Mediterranean Coast' },
    country: { ar: 'أوروبا والبحر المتوسط', en: 'Mediterranean' },
    summary: {
      ar: 'أبحر بين الخلجان الفيروزية والمدن الساحلية مع إقامة متكاملة على متن السفن السياحية أو اليخوت.',
      en: 'Island-hop calm turquoise coves and historic harbors aboard selected cruise liners or private yachts.',
    },
    description: {
      ar: 'تجربة بحرية مثالية للعائلات والمجموعات والأزواج الباحثين عن زيارة عدة موانئ ساحلية دون عناء التنقل بين الفنادق.',
      en: 'Wake up to a new Mediterranean harbor each morning with seamless dining, sea views, and zero daily unpacking.',
    },
    categories: ['cruise', 'europe', 'international'],
    styles: ['honeymoon', 'family', 'group'],
    duration: { ar: '8 أيام / 7 ليالٍ', en: '8 Days / 7 Nights' },
    nights: 7,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.heroCoast,
    gallery: [RIHAL_IMAGES.heroCoast, RIHAL_IMAGES.maldivesVilla, RIHAL_IMAGES.europeAlps],
    featured: true,
    isDemo: true,
    hotelDetails: {
      ar: 'كابينة بحرية أو شرفة خاصة حسب الفئة المختارة بنظام إقامة كاملة على متن السفينة.',
      en: 'Interior, oceanview, or balcony stateroom on full-board cruise terms.',
    },
    transportDetails: {
      ar: 'انتقالات من وإلى الميناء والمطار مع إمكانية إضافة جولات ساحلية في كل محطة.',
      en: 'Airport-to-port transfers and optional curated shore excursions.',
    },
    included: {
      ar: ['الإقامة والوجبات الرئيسية على متن السفينة', 'الأنشطة والترفيه العام على متن الكروز', 'تنسيق الحجز ومتابعة المستندات المطلوبة'],
      en: ['Cabin stay and main dining onboard', 'Standard shipboard entertainment and amenities', 'Full itinerary and document coordination'],
    },
    excluded: {
      ar: ['تذاكر الطيران والتأشيرات', 'الجولات البرية الاختيارية في الموانئ', 'رسوم الخدمة والمشروبات الخاصة إن لم تُضف'],
      en: ['Airfare and required visas', 'Optional shore excursions', 'Service charges and specialty beverage packages'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول والصعود للميناء', en: 'Port Embarkation' }, description: { ar: 'استقبال وتسجيل الدخول إلى الكابينة وبداية الإبحار.', en: 'Check-in, cabin settle, and evening sail-away.' } },
      { day: 2, title: { ar: 'يوم بحري للاستجمام', en: 'Relaxing Day at Sea' }, description: { ar: 'الاستمتاع بمرافق السفينة والمطاعم البحرية.', en: 'Enjoy decks, pools, and ocean views.' } },
      { day: 3, title: { ar: 'محطة الجزيرة الأولى', en: 'First Coastal Port' }, description: { ar: 'جولة اختيارية بالقرى الساحلية القديمة.', en: 'Optional walk through historic whitewashed waterfronts.' } },
      { day: 4, title: { ar: 'خلجان وموانئ المتوسط', en: 'Hidden Coves & Harbor' }, description: { ar: 'سباحة أو استكشاف الأسواق المحلية.', en: 'Cove swimming or quiet seaside dining.' } },
      { day: 5, title: { ar: 'مدينة تاريخية ساحلية', en: 'Heritage Port Town' }, description: { ar: 'جولة ثقافية متكاملة ومأكولات متوسطية.', en: 'Guided coastal heritage walk and local cuisine.' } },
      { day: 6, title: { ar: 'جزيرة الطبيعة والغروب', en: 'Scenic Sunset Island' }, description: { ar: 'أجمل مشاهد الغروب البحري.', en: 'Dramatic cliffside views and golden hour sailing.' } },
      { day: 7, title: { ar: 'العودة تدريجياً نحو الميناء', en: 'Sailing Return' }, description: { ar: 'أمسية ختامية على سطح السفينة.', en: 'Final evening dining at sea.' } },
      { day: 8, title: { ar: 'النزول والمغادرة', en: 'Disembarkation' }, description: { ar: 'إجراءات النزول والتوصيل للمطار.', en: 'Smooth disembarkation and airport transfer.' } },
    ],
    cancellationPolicy: {
      ar: 'تطبق سياسات خطوط الكروز البحرية حسب موعد المغادرة ونوع الكابينة المحجوزة.',
      en: 'Cruise line refund schedules apply depending on departure window and fare class.',
    },
  },
  {
    id: 'trip-umrah-spiritual',
    slug: 'umrah-spiritual-program',
    title: {
      ar: 'برامج العمرة: مكة المكرمة والمدينة المنورة',
      en: 'Umrah Spiritual Journey: Makkah & Madinah',
    },
    destination: { ar: 'مكة المكرمة والمدينة المنورة', en: 'Makkah & Madinah' },
    country: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' },
    summary: {
      ar: 'تنسيق هادئ ومريح للإقامة القريبة من الحرمين والتنقلات الداخلية والمزارات الإسلامية.',
      en: 'Calmly coordinated stays near the Two Holy Mosques with seamless ground transfers and guided visits.',
    },
    description: {
      ar: 'نرتب برامج العمرة الفردية والعائلية والمجموعات مع خيارات متعددة من الفنادق القريبة من الحرمين الشريفين وتنظيم التنقلات بقطار الحرمين أو السيارات الخاصة.',
      en: 'Individual, family, and group Umrah arrangements tailored with flexible hotel distances, Haramain high-speed rail or private transfers.',
    },
    categories: ['umrah', 'gulf'],
    styles: ['family', 'group'],
    duration: { ar: '7 أيام / 6 ليالٍ (قابل للتخصيص)', en: '7 Days / 6 Nights (Flexible)' },
    nights: 6,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.arabianDesert,
    gallery: [RIHAL_IMAGES.arabianDesert],
    featured: false,
    isDemo: true,
    hotelDetails: {
      ar: 'فنادق مختارة في مكة والمدينة (من 4 إلى 5 نجوم أو قريبة من الحرم حسب الطلب).',
      en: 'Selected 4- or 5-star hotels near the Haram in both Makkah and Madinah.',
    },
    transportDetails: {
      ar: 'خيار قطار الحرمين السريع أو باصات حديثة أو سيارة عائلية خاصة.',
      en: 'Haramain high-speed rail, modern coach, or private family SUV.',
    },
    included: {
      ar: ['الإقامة الفندقية في مكة والمدينة', 'تنسيق الانتقالات الداخلية', 'المساعدة في إجراءات السفر والتأشيرة وفق الأنظمة السارية'],
      en: ['Makkah & Madinah hotel stays', 'Inter-city transfers', 'Travel and visa coordination as per current regulations'],
    },
    excluded: {
      ar: ['تذاكر الطيران الدولية (تُحدد حسب الموعد)', 'الوجبات الإضافية غير المذكورة في العرض'],
      en: ['International flights (quoted per dates)', 'Meals not specified in the quote'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول إلى جدة أو المدينة', en: 'Arrival in Jeddah or Madinah' }, description: { ar: 'الاستقبال والانتقال المباشر إلى الفندق.', en: 'Greeting and smooth transfer to your hotel.' } },
      { day: 2, title: { ar: 'أداء العمرة والزيارات الروحانية', en: 'Umrah & Spiritual Time' }, description: { ar: 'وقت ميسر للعبادة والطمأنينة قرب الحرم.', en: 'Unhurried schedule focused on prayer and reflection.' } },
      { day: 3, title: { ar: 'مزارات المدينة المنورة أو مكة', en: 'Guided Heritage Visits' }, description: { ar: 'زيارة المعالم الإسلامية التاريخية برفقة مرافق.', en: 'Optional visits to historic Islamic landmarks.' } },
      { day: 4, title: { ar: 'الانتقال بين مكة والمدينة', en: 'Makkah–Madinah Transfer' }, description: { ar: 'رحلة مريحة بقطار الحرمين أو النقل الخاص.', en: 'Comfortable transit via rail or private vehicle.' } },
    ],
    cancellationPolicy: {
      ar: 'يتم تأكيد جميع برامج العمرة والتأشيرات وفق التوافر الفعلي واللوائح التنظيمية السارية دون أي ادعاء بتوفر مقاعد مؤكدة قبل التعاقد الرسمي.',
      en: 'All Umrah packages and visas are subject to live availability and official regulations; no guaranteed seats are claimed prior to formal confirmation.',
    },
  },
  {
    id: 'trip-asia-bali',
    slug: 'asia-tropical-islands-escape',
    title: {
      ar: 'جزر آسيا الاستوائية: الطبيعة والثقافة',
      en: 'Asia Tropical Islands: Nature & Culture',
    },
    destination: { ar: 'بالي · ماليزيا · تايلاند', en: 'Bali · Malaysia · Thailand' },
    country: { ar: 'جنوب شرق آسيا', en: 'Southeast Asia' },
    summary: {
      ar: 'توازن مثالي بين الغابات الاستوائية والمنتجعات الساحلية والمدن الحيوية.',
      en: 'An evocative blend of lush terraces, serene island resorts, and vibrant Asian cities.',
    },
    description: {
      ar: 'صمم رحلتك إلى جنوب شرق آسيا مع اختيارات مرنة بين بالي الإندونيسية، كوالالمبور ولنكاوي، أو جزر تايلاند الهادئة مع تنقلات خاصة.',
      en: 'Customize a Southeast Asia journey linking Ubud and Bali coastlines, Kuala Lumpur and Langkawi, or quiet Thai island bays.',
    },
    categories: ['asia', 'international', 'honeymoon'],
    styles: ['honeymoon', 'adventure', 'family'],
    duration: { ar: '8 أيام / 7 ليالٍ', en: '8 Days / 7 Nights' },
    nights: 7,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.maldivesVilla,
    gallery: [RIHAL_IMAGES.maldivesVilla, RIHAL_IMAGES.europeAlps],
    featured: false,
    isDemo: true,
    hotelDetails: {
      ar: 'مزيج من منتجع غابات أو مدينة حيوية ومنتجع ساحلي فاخر.',
      en: 'Dual-stay combining a highland/city hotel with a serene beach resort.',
    },
    transportDetails: {
      ar: 'سائق خاص خلال الجولات اليومية وتنسيق الرحلات الداخلية.',
      en: 'Private driver for sightseeing days plus domestic flight support.',
    },
    included: {
      ar: ['الإقامة الفندقية مع الإفطار', 'استقبال وتوصيل المطارات', 'مقترحات يومية لأفضل الأنشطة والمطاعم'],
      en: ['Hotel stays with breakfast', 'Airport transfers', 'Curated daily activity and dining recommendations'],
    },
    excluded: {
      ar: ['الطيران الدولي', 'التأشيرات إن وجدت', 'تذاكر المزارات والأنشطة الاختيارية'],
      en: ['International airfare', 'Applicable visas', 'Optional excursion fees'],
    },
    itinerary: [
      { day: 1, title: { ar: 'الوصول والاسترخاء', en: 'Arrival & Unwind' }, description: { ar: 'الانتقال إلى الفندق ووقت حر.', en: 'Check-in and relaxed evening.' } },
      { day: 2, title: { ar: 'المرتفعات والشلالات الاستوائية', en: 'Highlands & Terraces' }, description: { ar: 'جولة طبيعية في أحضان الغابات والمزارع الخضراء.', en: 'Explore lush valleys, waterfalls, and local craft villages.' } },
      { day: 3, title: { ar: 'الانتقال إلى المنتجع الساحلي', en: 'Transfer to the Coast' }, description: { ar: 'بداية أيام البحر والاستجمام.', en: 'Settle into a coastal resort by calm waters.' } },
      { day: 4, title: { ar: 'جولة بحرية أو يوم حر', en: 'Island Hopping or Leisure' }, description: { ar: 'خيارات غطس أو استرخاء على الشاطئ.', en: 'Optional snorkeling trip or quiet beach day.' } },
    ],
    cancellationPolicy: {
      ar: 'تخضع حجوزات آسيا لسياسة الموسم السياحي لكل فندق وخط طيران، وتُوضح مكتوبة قبل الاعتماد.',
      en: 'Supplier cancellation rules vary by season and airline and are sent in writing prior to booking.',
    },
  },
];

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'offer-honeymoon',
    slug: 'honeymoon-curation',
    title: { ar: 'عرض شهر العسل المصمم خصيصاً', en: 'Bespoke Honeymoon Curation' },
    subtitle: { ar: 'المالديف · كابادوكيا · سواحل المتوسط', en: 'Maldives · Cappadocia · Mediterranean' },
    description: {
      ar: 'تصميم رحلة رومانسية متكاملة تشمل ترقيات الغرف عند توفرها، استقبالاً خاصاً، وجدولاً مريحاً خالياً من التوتر.',
      en: 'Relaxed romantic itineraries featuring subject-to-availability room touches, private airport welcomes, and seamless pacing.',
    },
    linkedTripSlug: 'maldives-overwater-escape',
    seasonLabel: { ar: 'متاح حسب التوفر', en: 'Available on Request' },
    priceNote: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    image: RIHAL_IMAGES.maldivesVilla,
    active: true,
  },
  {
    id: 'offer-egypt-winter',
    slug: 'winter-nile-escape',
    title: { ar: 'الموسم الشتوي في الأقصر وأسوان', en: 'Winter Nile Heritage Escape' },
    subtitle: { ar: 'السياحة الداخلية — مصر', en: 'Domestic Egypt' },
    description: {
      ar: 'أجواء دافئة ومثالية للإبحار النيلي بين المعابد مع خيارات إقامة عائلية وفردية.',
      en: 'Ideal winter climate for unhurried Nile sailing between Luxor and Aswan temples.',
    },
    linkedTripSlug: 'luxor-aswan-nile-journey',
    seasonLabel: { ar: 'نموذج موسمي', en: 'Seasonal Template' },
    priceNote: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    image: RIHAL_IMAGES.egyptNile,
    active: true,
  },
  {
    id: 'offer-europe-summer',
    slug: 'summer-alpine-circuit',
    title: { ar: 'جولة الصيف الأوروبية الهادئة', en: 'Summer Alpine Lakes Circuit' },
    subtitle: { ar: 'النمسا وسويسرا', en: 'Austria & Switzerland' },
    description: {
      ar: 'هروب منعش نحو البحيرات الجبلية والقطارات البانورامية مع دعم ملف تأشيرة شنغن.',
      en: 'Refreshing lakeside escapes connected by panoramic rail with Schengen file guidance.',
    },
    linkedTripSlug: 'swiss-austrian-alps-tour',
    seasonLabel: { ar: 'احجز التخطيط مبكراً', en: 'Early Planning Open' },
    priceNote: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    image: RIHAL_IMAGES.europeAlps,
    active: true,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-flights',
    slug: 'flights',
    index: '01',
    title: { ar: 'حجز الطيران', en: 'Flight Reservations' },
    description: {
      ar: 'البحث عن أفضل خطوط السفر والمسارات المريحة مع مرونة التعديل ومقارنة الأسعار الفعلية وقت الحجز.',
      en: 'Thoughtful route planning, airline comparisons, and flexible ticket options quoted at live availability.',
    },
    details: {
      ar: 'نراجع لك خيارات الطيران المباشر أو الترانزيت المريح، وسياسات الأمتعة والتعديل والإلغاء لكل فئة سعرية قبل الإصدار، حتى تحصل على التذكرة الأنسب لمسارك وميزانيتك بوضوح تام.',
      en: 'We compare direct and well-timed connecting flights, baggage allowances, and fare change rules before ticketing so you choose the route that best fits your schedule and budget.',
    },
    highlights: {
      ar: ['رحلات داخلية ودولية', 'درجة سياحية ورجال أعمال', 'تعديلات ومساعدة بالمواعيد'],
      en: ['Domestic & international', 'Economy & business cabins', 'Schedule assistance'],
    },
    steps: {
      ar: ['إرسال المدن والتواريخ المقترحة وعدد المسافرين', 'مراجعة الخيارات والأسعار الفعلية وقت الطلب', 'اعتماد المسار وإصدار التذاكر بعد التأكيد'],
      en: ['Share routes, preferred dates, and traveler count', 'Review live airline options and fare rules', 'Confirm your route prior to ticket issuance'],
    },
  },
  {
    id: 'srv-hotels',
    slug: 'hotels',
    index: '02',
    title: { ar: 'حجز الفنادق والمنتجعات', en: 'Hotel & Resort Stays' },
    description: {
      ar: 'اختيار دقيق للفنادق حسب الموقع الحقيقي، مستوى الراحة، وطبيعة الرحلة العائلية أو الفردية.',
      en: 'Carefully matched properties selected for location, quiet comfort, and family or couple needs.',
    },
    details: {
      ar: 'بدلاً من الاختيار العشوائي، نرشح لك فنادق ومنتجعات مختارة بناءً على قربها من المعالم أو البحر، تقييم الهدوء والنظافة، وسياسة الإقامة والإفطار أو الإلغاء المرن.',
      en: 'Rather than overwhelming listings, we shortlist properties based on true location, room layouts, dining plans, and flexible cancellation options.',
    },
    highlights: {
      ar: ['فنادق مدن ومنتجعات بحرية', 'فلل خاصة وشقق فندقية', 'خيارات إفطار وإقامة كاملة'],
      en: ['City hotels & beach resorts', 'Private villas & suites', 'Flexible meal plans'],
    },
    steps: {
      ar: ['تحديد الوجهة والميزانية التقديرية ونوع الغرف', 'ترشيح 2–3 خيارات فندقية واضحة للمقارنة', 'تثبيت الحجز وفق سياسة الإلغاء المتفق عليها'],
      en: ['Define destination, room needs, and comfort tier', 'Compare 2–3 tailored property options', 'Confirm reservation under agreed terms'],
    },
  },
  {
    id: 'srv-visa',
    slug: 'visas',
    index: '03',
    title: { ar: 'المساعدة في استخراج التأشيرات', en: 'Visa Assistance' },
    description: {
      ar: 'تجهيز ومراجعة الأوراق المطلوبة وحجوزات المواعيد الإرشادية لتسهيل التقديم على تأشيرات السفر.',
      en: 'Document checklists, file reviews, and appointment guidance to streamline visa submissions.',
    },
    details: {
      ar: 'نساعدك في إعداد قائمة المستندات المطلوبة بدقة، ومراجعة نماذج الطلب، وتنظيم خطة الرحلة المبدئية. علماً بأن قرار قبول أو رفض التأشيرة يعود حصرياً للسفارة أو الجهة الرسمية المختصة.',
      en: 'We prepare accurate document checklists, review forms, and organize supporting itineraries. Final visa decisions remain exclusively with the respective embassy or official authority.',
    },
    highlights: {
      ar: ['مراجعة متطلبات شنغن وغيرها', 'تجهيز خطة الرحلة المبدئية', 'متابعة خطوات التقديم'],
      en: ['Schengen & global checklists', 'Preliminary itinerary preparation', 'Application follow-through'],
    },
    steps: {
      ar: ['تحديد الدولة وموعد السفر المستهدف', 'إرسال قائمة الأوراق المطلوبة ومراجعة ملفك', 'توجيهك لخطوات الموعد والتقديم الرسمي'],
      en: ['Confirm destination country and target date', 'Review required paperwork checklist', 'Guide submission and appointment scheduling'],
    },
  },
  {
    id: 'srv-private',
    slug: 'private-tours',
    index: '04',
    title: { ar: 'تنظيم الرحلات الخاصة', en: 'Private Custom Tours' },
    description: {
      ar: 'تصميم جدول سفر فريد بالكامل بناءً على اهتماماتك: ثقافة، بحر، تسوق، أو استرخاء كامل.',
      en: 'Bespoke itineraries tailored around your interests — culture, coastline, gastronomy, or pure rest.',
    },
    details: {
      ar: 'مثالية للأسر والأفراد الذين يفضلون وتيرة سفر هادئة دون الالتزام بجدول مجموعة كبيرة. نبني لك برنامجاً يومياً واضحاً يشمل التوصيات والجولات الخاصة.',
      en: 'Designed for travelers preferring unhurried schedules free from large tour buses — complete with curated daily pacing and private guiding.',
    },
    highlights: {
      ar: ['مرونة كاملة بالتواريخ', 'أنشطة مختارة حسب الذوق', 'دعم تنسيق شخصي'],
      en: ['Flexible pacing & dates', 'Curated experiences', 'Dedicated coordination'],
    },
    steps: {
      ar: ['مشاركة اهتماماتك وأسلوب السفر المفضل', 'إعداد مسودة برنامج يومي قابلة للتعديل', 'تأكيد التفاصيل والانتقالات والأنشطة المختارة'],
      en: ['Share interests and preferred travel rhythm', 'Receive an editable day-by-day draft', 'Finalize stays, drivers, and excursions'],
    },
  },
  {
    id: 'srv-transfers',
    slug: 'transfers',
    index: '05',
    title: { ar: 'استقبال وتوصيل المطارات', en: 'Airport Transfers' },
    description: {
      ar: 'تنسيق سيارات خاصة وسائقين موثوقين للانتقال السلس من المطار إلى الفندق أو الميناء دون انتظار.',
      en: 'Reliable private pickups connecting airports, hotels, rail stations, and cruise ports.',
    },
    details: {
      ar: 'سواء كنت تسافر بمفردك أو مع عائلة وأمتعة متعددة، ننسق لك مركبة مناسبة بانتظارك في المطار أو محطة القطار أو ميناء الرحلات البحرية.',
      en: 'Whether arriving solo or with family luggage, we schedule appropriately sized private vehicles linking airports, stations, hotels, and ports.',
    },
    highlights: {
      ar: ['سيارات عائلية وخاصة', 'استقبال بالاسم عند الطلب', 'مواعيد دقيقة'],
      en: ['Sedans & family vans', 'Meet-and-greet option', 'Timed coordination'],
    },
    steps: {
      ar: ['تزويدنا برقم الرحلة وعدد الركاب والأمتعة', 'تحديد نوع المركبة المناسبة ونقطة التوصيل', 'تأكيد تفاصيل الاستقبال وموعد الانتظار'],
      en: ['Send flight details, passengers, and luggage', 'Select sedan, SUV, or family van', 'Receive clear pickup confirmation details'],
    },
  },
  {
    id: 'srv-honeymoon',
    slug: 'honeymoon',
    index: '06',
    title: { ar: 'برامج شهر العسل', en: 'Honeymoon Planning' },
    description: {
      ar: 'تنسيق وجهات هادئة وإقامات رومانسية مع الاهتمام بالتفاصيل التي تصنع بداية رحلة مميزة.',
      en: 'Romantic destinations and peaceful stays thoughtfully shaped for newlywed escapes.',
    },
    details: {
      ar: 'نختار لك المنتجعات الهادئة ذات الخصوصية العالية في المالديف، أوروبا، تركيا أو جزر المتوسط، مع طلب لمسات شهر العسل الخاصة من الفندق عند توفرها.',
      en: 'We match newlyweds with serene resorts and boutique villas across the Maldives, Europe, Turkey, and Mediterranean coves — requesting special touches subject to resort availability.',
    },
    highlights: {
      ar: ['المالديف، أوروبا، وتركيا', 'ترتيبات غرف خاصة عند التوفر', 'جلسات عشاء وإبحار'],
      en: ['Maldives, Europe & Turkey', 'Suite touches where available', 'Private dining options'],
    },
    steps: {
      ar: ['تحديد الطابع المفضل (بحر، طبيعة، أم مزيج)', 'اختيار الفندق والأنشطة الخاصة المناسبة', 'تنسيق كافة التفاصيل لتجربة مريحة دون توتر'],
      en: ['Pick beach, alpine, or dual-destination style', 'Match villas and quiet experiences', 'Coordinate seamless arrival-to-departure flow'],
    },
  },
  {
    id: 'srv-corporate',
    slug: 'group-travel',
    index: '07',
    title: { ar: 'رحلات الشركات والمجموعات', en: 'Corporate & Group Travel' },
    description: {
      ar: 'تنظيم سفر الفرق والمؤتمرات والرحلات الجماعية بإدارة واضحة للميزانية والتنقلات.',
      en: 'Structured logistics for executive teams, retreats, and coordinated group departures.',
    },
    details: {
      ar: 'نخدم المجموعات العائلية الكبيرة والشركات بتوفير حجوزات جماعية للفنادق وحافلات حديثة وتنسيق جدول واضح لكل مشارك.',
      en: 'Coordinated room blocks, private coach logistics, meeting spaces, and clear manifests for corporate teams and extended families.',
    },
    highlights: {
      ar: ['إدارة قوائم المسافرين', 'فنادق وقاعات اجتماعات', 'حافلات وتنقلات جماعية'],
      en: ['Passenger manifest care', 'Group stays & meeting spaces', 'Private coach logistics'],
    },
    steps: {
      ar: ['استلام عدد المشاركين وتواريخ الفعالية أو الرحلة', 'تجهيز عرض سعر جماعي مفصل بالخيارات', 'متابعة التنفيذ وتأكيد الجداول الزمنية'],
      en: ['Share headcount, dates, and objectives', 'Prepare a structured group quotation', 'Manage execution and on-ground schedules'],
    },
  },
  {
    id: 'srv-guides',
    slug: 'tour-guides',
    index: '08',
    title: { ar: 'خدمات الإرشاد السياحي', en: 'Tour Guiding Services' },
    description: {
      ar: 'تنسيق مرشدين متخصصين باللغة العربية أو الإنجليزية لإثراء الجولات الثقافية والأثرية.',
      en: 'Arranging Arabic- or English-speaking local guides for richer cultural and historical tours.',
    },
    details: {
      ar: 'اكتشف القصة الحقيقية وراء كل معلم أثري أو مدينة تاريخية برفقة مرشدين ذوي خبرة ومعرفة عميقة بالتراث والثقافة المحلية.',
      en: 'Explore the deeper history of Egypt’s monuments and international capitals with knowledgeable Arabic- or English-speaking local guides.',
    },
    highlights: {
      ar: ['جولات أثرية في مصر', 'مرافقة ثقافية بالخارج', 'لغة عربية وإنجليزية'],
      en: ['Egypt heritage specialists', 'International city guides', 'Arabic & English options'],
    },
    steps: {
      ar: ['تحديد المدينة والمعالم واللغة المطلوبة', 'اختيار جدول الجولات المناسبة لوقتكم', 'تأكيد موعد الالتقاء ونقطة البداية'],
      en: ['Choose city, sites, and preferred language', 'Align tour pacing with your daily schedule', 'Confirm meeting point and timing'],
    },
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'tst-1',
    author: { ar: 'نموذج عميل — رحلة عائلية', en: 'Sample Entry — Family Journey' },
    tripLabel: { ar: 'الأقصر وأسوان', en: 'Luxor & Aswan' },
    quote: {
      ar: '«مساحة مخصصة لنقل تجربة عائلة سافرت معنا في جولة النيل، مع إمكانية إبراز تفاصيل التنظيم والراحة.»',
      en: '“Placeholder slot reserved for a verified family review describing Nile itinerary pacing and hospitality.”',
    },
    isSample: true,
  },
  {
    id: 'tst-2',
    author: { ar: 'نموذج عميل — شهر عسل', en: 'Sample Entry — Honeymoon' },
    tripLabel: { ar: 'جزر المالديف', en: 'Maldives' },
    quote: {
      ar: '«مساحة مخصصة لشهادة حقيقية من زوجين حول تنسيق الإقامة والتنقلات في المنتجع.»',
      en: '“Placeholder slot reserved for an authentic couple testimonial on resort selection and transfers.”',
    },
    isSample: true,
  },
  {
    id: 'tst-3',
    author: { ar: 'نموذج عميل — رحلة دولية', en: 'Sample Entry — Europe Tour' },
    tripLabel: { ar: 'النمسا وسويسرا', en: 'Austria & Switzerland' },
    quote: {
      ar: '«مساحة مخصصة لتقييم فعلي حول تجهيز ملف التأشيرة وجدول القطارات اليومي.»',
      en: '“Placeholder slot reserved for a real traveler note on Schengen prep and scenic rail logistics.”',
    },
    isSample: true,
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: {
      ar: 'هل إرسال نموذج الحجز يعني تأكيد الرحلة فوراً؟',
      en: 'Does submitting the inquiry form confirm my booking immediately?',
    },
    answer: {
      ar: 'لا. إرسال النموذج هو طلب استفسار وحجز مبدئي فقط. يتواصل معك فريقنا لمراجعة التوفر الفعلي للطيران والفنادق وإرسال عرض السعر النهائي والشروط مكتوبة قبل أي دفع.',
      en: 'No. Submitting the form registers a preliminary inquiry only. Our advisors verify live flight and hotel availability and send a written quote before any payment.',
    },
  },
  {
    id: 'faq-2',
    question: {
      ar: 'لماذا يظهر «اطلب عرض سعر» بدلاً من سعر ثابت؟',
      en: 'Why do packages show "Request Quote" instead of fixed prices?',
    },
    answer: {
      ar: 'تتغير أسعار الطيران والفنادق باستمرار حسب تاريخ السفر، عدد المسافرين، وفئة الإقامة. نفضل تزويدك بسعر دقيق وفعلي بدلاً من أرقام تقديرية غير مؤكدة.',
      en: 'Airfare and hotel rates fluctuate daily with season, party size, and room category. We provide accurate live quotes rather than misleading fixed placeholders.',
    },
  },
  {
    id: 'faq-3',
    question: {
      ar: 'هل يمكن تعديل عدد الليالي أو الفندق داخل أي برنامج؟',
      en: 'Can I customize the duration or hotel inside any itinerary?',
    },
    answer: {
      ar: 'نعم بكل تأكيد. جميع البرامج المعروضة قابلة للتعديل الكامل من حيث عدد الأيام، مستوى الفنادق، والأنشطة المضافة.',
      en: 'Yes. Every itinerary on our site is a flexible starting template that can be adjusted for nights, hotel tier, and excursions.',
    },
  },
  {
    id: 'faq-4',
    question: {
      ar: 'هل تقدمون ضماناً لقبول التأشيرات السياحية؟',
      en: 'Do you guarantee tourist visa approval?',
    },
    answer: {
      ar: 'قرار منح التأشيرة يعود حصرياً للسفارة أو الجهة الرسمية المختصة. دورنا هو تقديم المساعدة المهنية في تجهيز ومراجعة المستندات والالتزام بالمتطلبات بدقة.',
      en: 'Visa approval decisions remain solely with the respective embassy or official authority. Our role is accurate file preparation, checklists, and guidance.',
    },
  },
];
