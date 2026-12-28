export type Language = 'ar' | 'en';

export type TourCategory = 'beach' | 'historical' | 'family' | 'honeymoon';

export type BudgetFilter = 'all' | 'under_800' | '800_1500' | 'over_1500';

export type PriceSort = 'featured' | 'price_asc' | 'price_desc' | 'rating_desc';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedList {
  ar: string[];
  en: string[];
}

export interface TourItineraryDay {
  day: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: LocalizedText;
  destination: LocalizedText;
  country: LocalizedText;
  category: TourCategory;
  duration: LocalizedText;
  nights: number;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  featured: boolean;
  summary: LocalizedText;
  included: LocalizedList;
  excluded: LocalizedList;
  cancellationPolicy: LocalizedText;
  itinerary: TourItineraryDay[];
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  tripTitle: LocalizedText;
  rating: number;
  comment: LocalizedText;
}

export interface FaqEntry {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface AdminCredentials {
  email: string;
  username: string;
  password: string;
}

export interface SiteSettings {
  brandName: LocalizedText;
  tagline: LocalizedText;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  facebookUrl: string;
  instagramUrl: string;
  currencyCode: string;
  currencySymbol: string;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
}

export interface CartItem {
  tourId: string;
  travelers: number;
}

export interface SiteStoreState {
  settings: SiteSettings;
  tours: TourPackage[];
  testimonials: TestimonialItem[];
  faqs: FaqEntry[];
  cart: CartItem[];
  language: Language;
}

export interface SiteExportPayload {
  version: number;
  exportedAt: string;
  settings: SiteSettings;
  tours: TourPackage[];
  testimonials: TestimonialItem[];
  faqs: FaqEntry[];
}
