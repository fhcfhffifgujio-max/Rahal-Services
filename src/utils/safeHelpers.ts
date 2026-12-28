import type {
  CartItem,
  Language,
  LocalizedList,
  LocalizedText,
  SiteExportPayload,
  SiteSettings,
  TourCategory,
  TourItineraryDay,
  TourPackage,
} from '../types/site';

const VALID_CATEGORIES: ReadonlySet<string> = new Set<TourCategory>([
  'beach',
  'historical',
  'family',
  'honeymoon',
]);

export function formatPrice(amount: number, currencySymbol: string, currencyCode: string): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : 0;
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(safeAmount);
  const symbol = currencySymbol?.trim() || currencyCode?.trim() || '$';
  if (symbol === '$' || symbol === '€') {
    return `${symbol}${formatted}`;
  }
  return `${formatted} ${symbol}`;
}

export function cleanPhoneDigits(raw: string): string {
  return (raw ?? '').replace(/[^\d]/g, '');
}

/**
 * Builds an official WhatsApp Click-to-Chat URL.
 * If a valid owner number (>= 8 digits) is configured, targets it directly.
 * Otherwise opens WhatsApp's official share link with the message pre-filled
 * so the button still functions cleanly without inventing a fake phone number.
 */
export function buildWhatsAppLink(phone: string, message: string): string {
  const digits = cleanPhoneDigits(phone);
  const encoded = encodeURIComponent(message ?? '');
  if (digits.length >= 8) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function hasConfiguredWhatsApp(phone: string): boolean {
  return cleanPhoneDigits(phone).length >= 8;
}

export function isValidHttpUrl(url: string): boolean {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function readLocalStorage<T>(key: string): T | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeLocalStorage<T>(key: string, value: T): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeLocalStorage(key: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function safeString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function safeNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function sanitizeLocalizedText(value: unknown, fallback: LocalizedText): LocalizedText {
  if (!isObject(value)) return { ...fallback };
  return {
    ar: safeString(value.ar, fallback.ar),
    en: safeString(value.en, fallback.en),
  };
}

function sanitizeLocalizedList(value: unknown, fallback: LocalizedList): LocalizedList {
  if (!isObject(value)) return { ar: [...fallback.ar], en: [...fallback.en] };
  const ar = Array.isArray(value.ar)
    ? value.ar.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [...fallback.ar];
  const en = Array.isArray(value.en)
    ? value.en.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    : [...fallback.en];
  return { ar, en };
}

function sanitizeItinerary(value: unknown): TourItineraryDay[] {
  if (!Array.isArray(value)) return [];
  const result: TourItineraryDay[] = [];
  for (let i = 0; i < value.length; i += 1) {
    const entry = value[i];
    if (!isObject(entry)) continue;
    const title = sanitizeLocalizedText(entry.title, {
      ar: `اليوم ${i + 1}`,
      en: `Day ${i + 1}`,
    });
    const description = sanitizeLocalizedText(entry.description, { ar: '', en: '' });
    result.push({
      day: safeNumber(entry.day, i + 1) || i + 1,
      title,
      description,
    });
  }
  return result;
}

export function sanitizeSettings(value: unknown, fallback: SiteSettings): SiteSettings {
  if (!isObject(value)) return { ...fallback };
  return {
    brandName: sanitizeLocalizedText(value.brandName, fallback.brandName),
    tagline: sanitizeLocalizedText(value.tagline, fallback.tagline),
    whatsappNumber: safeString(value.whatsappNumber, fallback.whatsappNumber),
    phone: safeString(value.phone, fallback.phone),
    email: safeString(value.email, fallback.email),
    address: sanitizeLocalizedText(value.address, fallback.address),
    workingHours: sanitizeLocalizedText(value.workingHours, fallback.workingHours),
    facebookUrl: safeString(value.facebookUrl, fallback.facebookUrl),
    instagramUrl: safeString(value.instagramUrl, fallback.instagramUrl),
    currencyCode: safeString(value.currencyCode, fallback.currencyCode) || fallback.currencyCode,
    currencySymbol: safeString(value.currencySymbol, fallback.currencySymbol) || fallback.currencySymbol,
    heroTitle: sanitizeLocalizedText(value.heroTitle, fallback.heroTitle),
    heroSubtitle: sanitizeLocalizedText(value.heroSubtitle, fallback.heroSubtitle),
  };
}

export function sanitizeTour(value: unknown): TourPackage | null {
  if (!isObject(value)) return null;
  const id = safeString(value.id).trim();
  if (!id) return null;

  const rawCategory = safeString(value.category, 'beach');
  const category: TourCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as TourCategory)
    : 'beach';

  const title = sanitizeLocalizedText(value.title, { ar: '', en: '' });
  if (!title.ar.trim() && !title.en.trim()) return null;

  const destination = sanitizeLocalizedText(value.destination, { ar: '', en: '' });
  const country = sanitizeLocalizedText(value.country, { ar: '', en: '' });
  const duration = sanitizeLocalizedText(value.duration, { ar: '5 أيام / 4 ليالٍ', en: '5 Days / 4 Nights' });

  const ratingRaw = safeNumber(value.rating, 4.8);
  const rating = Math.min(5, Math.max(1, Number(ratingRaw.toFixed(1))));

  return {
    id,
    slug: safeString(value.slug, id) || id,
    title: {
      ar: title.ar.trim() || title.en.trim(),
      en: title.en.trim() || title.ar.trim(),
    },
    destination: {
      ar: destination.ar.trim() || destination.en.trim(),
      en: destination.en.trim() || destination.ar.trim(),
    },
    country: {
      ar: country.ar.trim() || country.en.trim(),
      en: country.en.trim() || country.ar.trim(),
    },
    category,
    duration,
    nights: Math.max(1, Math.round(safeNumber(value.nights, 4))),
    price: Math.max(0, Math.round(safeNumber(value.price, 0))),
    rating,
    reviewsCount: Math.max(0, Math.round(safeNumber(value.reviewsCount, 0))),
    image: safeString(value.image, ''),
    featured: Boolean(value.featured),
    summary: sanitizeLocalizedText(value.summary, { ar: '', en: '' }),
    included: sanitizeLocalizedList(value.included, { ar: [], en: [] }),
    excluded: sanitizeLocalizedList(value.excluded, { ar: [], en: [] }),
    cancellationPolicy: sanitizeLocalizedText(value.cancellationPolicy, {
      ar: 'تطبق شروط الفندق وشركة الطيران وتُؤكّد مكتوبة قبل الدفع.',
      en: 'Hotel and airline terms apply and are confirmed in writing prior to payment.',
    }),
    itinerary: sanitizeItinerary(value.itinerary),
  };
}

export function sanitizeTours(value: unknown, fallback: TourPackage[]): TourPackage[] {
  if (!Array.isArray(value)) return [...fallback];
  const tours: TourPackage[] = [];
  for (let i = 0; i < value.length; i += 1) {
    const clean = sanitizeTour(value[i]);
    if (clean) tours.push(clean);
  }
  return tours.length > 0 ? tours : [...fallback];
}

export function sanitizeCart(value: unknown, validTourIds: ReadonlySet<string>): CartItem[] {
  if (!Array.isArray(value)) return [];
  const items: CartItem[] = [];
  for (let i = 0; i < value.length; i += 1) {
    const entry = value[i];
    if (!isObject(entry)) continue;
    const tourId = safeString(entry.tourId);
    const travelers = Math.max(1, Math.min(30, Math.round(safeNumber(entry.travelers, 1))));
    if (tourId && validTourIds.has(tourId)) {
      items.push({ tourId, travelers });
    }
  }
  return items;
}

export function validateImportPayload(
  raw: unknown,
  fallbackSettings: SiteSettings
): Partial<SiteExportPayload> | null {
  if (!isObject(raw)) return null;
  const toursRaw = raw.tours;
  if (!Array.isArray(toursRaw) || toursRaw.length === 0) return null;

  const cleanTours: TourPackage[] = [];
  for (let i = 0; i < toursRaw.length; i += 1) {
    const t = sanitizeTour(toursRaw[i]);
    if (t) cleanTours.push(t);
  }
  if (cleanTours.length === 0) return null;

  return {
    version: safeNumber(raw.version, 1),
    exportedAt: safeString(raw.exportedAt, new Date().toISOString()),
    settings: raw.settings ? sanitizeSettings(raw.settings, fallbackSettings) : fallbackSettings,
    tours: cleanTours,
  };
}

export function getText(text: LocalizedText | undefined, language: Language, fallback = ''): string {
  if (!text) return fallback;
  const primary = text[language]?.trim();
  if (primary) return primary;
  const secondary = text[language === 'ar' ? 'en' : 'ar']?.trim();
  return secondary || fallback;
}
