export type Language = 'ar' | 'en';

export type TripCategory =
  | 'egypt_domestic'
  | 'international'
  | 'europe'
  | 'turkey'
  | 'gulf'
  | 'maldives'
  | 'asia'
  | 'honeymoon'
  | 'umrah'
  | 'safari'
  | 'cruise';

export type TripStyle = 'honeymoon' | 'family' | 'group' | 'adventure';

export type BookingStatus = 'new' | 'contacted' | 'quoted' | 'confirmed' | 'cancelled';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface ItineraryDay {
  day: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Trip {
  id: string;
  slug: string;
  title: LocalizedText;
  destination: LocalizedText;
  country: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  categories: TripCategory[];
  styles: TripStyle[];
  duration: LocalizedText;
  nights: number;
  priceLabel: LocalizedText;
  numericPrice?: number;
  currency?: string;
  heroImage: string;
  gallery: string[];
  featured: boolean;
  isDemo: boolean;
  hotelDetails: LocalizedText;
  transportDetails: LocalizedText;
  included: {
    ar: string[];
    en: string[];
  };
  excluded: {
    ar: string[];
    en: string[];
  };
  itinerary: ItineraryDay[];
  cancellationPolicy: LocalizedText;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
}

export interface Offer {
  id: string;
  slug?: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  linkedTripSlug: string;
  seasonLabel: LocalizedText;
  priceNote: LocalizedText;
  image: string;
  active: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
  highlights: {
    ar: string[];
    en: string[];
  };
  steps: {
    ar: string[];
    en: string[];
  };
}

export interface DestinationInfo {
  slug: string;
  name: LocalizedText;
  country: LocalizedText;
  regionLabel: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  bestSeason: LocalizedText;
  recommendedDuration: LocalizedText;
  image: string;
  categories: TripCategory[];
  highlights: {
    ar: string[];
    en: string[];
  };
}

export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
}

export interface BookingRequest {
  id: string;
  referenceCode: string;
  createdAt: string;
  userId?: string;
  customerName: string;
  phone: string;
  email: string;
  destination: string;
  tripSlug?: string;
  travelDate: string;
  adults: number;
  children: number;
  tripType: TripCategory | 'custom';
  additionalServices: string[];
  notes: string;
  status: BookingStatus;
  adminNote: string;
  dedupKey: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface ContactSettings {
  phone: string;
  whatsapp: string;
  email: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  instagramUrl: string;
  facebookUrl: string;
}

export interface HomepageContent {
  heroEyebrow: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  heroCta: LocalizedText;
  aboutTitle: LocalizedText;
  aboutBody: LocalizedText;
  ctaTitle: LocalizedText;
  ctaBody: LocalizedText;
}

export interface FAQItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SampleTestimonial {
  id: string;
  author: LocalizedText;
  tripLabel: LocalizedText;
  quote: LocalizedText;
  isSample: true;
}

export interface RihalStoreState {
  language: Language;
  trips: Trip[];
  offers: Offer[];
  bookings: BookingRequest[];
  messages: ContactMessage[];
  accounts: UserAccount[];
  activeUserId: string | null;
  contact: ContactSettings;
  homepage: HomepageContent;
}
