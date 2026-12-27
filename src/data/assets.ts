export const RIHAL_IMAGES = {
  heroCoast: '/src/assets/images/hero_rihal_coast_1798328795555.jpg',
  maldivesVilla: '/src/assets/images/dest_maldives_villa_1798328795601.jpg',
  egyptNile: '/src/assets/images/dest_egypt_nile_1798328795736.jpg',
  europeAlps: '/src/assets/images/dest_europe_alps_1798328796293.jpg',
  turkeyCappadocia: '/src/assets/images/dest_turkey_cappadocia_1798328796590.jpg',
  arabianDesert: '/src/assets/images/dest_arabian_desert_1798328797251.jpg',
} as const;

export const IMAGE_OPTIONS = [
  { key: 'heroCoast', labelAr: 'ساحل متوسطي ويخت خاص', labelEn: 'Mediterranean Coast & Yacht', src: RIHAL_IMAGES.heroCoast },
  { key: 'maldivesVilla', labelAr: 'فلل المالديف فوق الماء', labelEn: 'Maldives Overwater Villas', src: RIHAL_IMAGES.maldivesVilla },
  { key: 'egyptNile', labelAr: 'النيل والأقصر وأسوان', labelEn: 'Nile River, Luxor & Aswan', src: RIHAL_IMAGES.egyptNile },
  { key: 'europeAlps', labelAr: 'جبال الألب الأوروبية', labelEn: 'European Alpine Lake', src: RIHAL_IMAGES.europeAlps },
  { key: 'turkeyCappadocia', labelAr: 'مناطيد كابادوكيا — تركيا', labelEn: 'Cappadocia Balloons — Turkey', src: RIHAL_IMAGES.turkeyCappadocia },
  { key: 'arabianDesert', labelAr: 'منتجع الصحراء العربية', labelEn: 'Arabian Desert Retreat', src: RIHAL_IMAGES.arabianDesert },
] as const;
