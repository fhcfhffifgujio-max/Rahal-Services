import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_ADMIN_CREDENTIALS,
  DEFAULT_FAQS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TOURS,
} from '../data/siteData';
import type {
  CartItem,
  Language,
  SiteExportPayload,
  SiteSettings,
  SiteStoreState,
  TourPackage,
} from '../types/site';
import {
  readLocalStorage,
  removeLocalStorage,
  sanitizeCart,
  sanitizeSettings,
  sanitizeTours,
  validateImportPayload,
  writeLocalStorage,
} from '../utils/safeHelpers';

export const SITE_STORAGE_KEY = 'rihal_agency_static_v1';
const ADMIN_SESSION_KEY = 'rihal_agency_admin_session_v1';

function buildInitialState(): SiteStoreState {
  const saved = readLocalStorage<Partial<SiteStoreState>>(SITE_STORAGE_KEY);
  const tours = sanitizeTours(saved?.tours, DEFAULT_TOURS);
  const validTourIds = new Set(tours.map((t) => t.id));
  const settings = sanitizeSettings(saved?.settings, DEFAULT_SITE_SETTINGS);
  const cart = sanitizeCart(saved?.cart, validTourIds);
  const language: Language = saved?.language === 'en' ? 'en' : 'ar';

  return {
    settings,
    tours,
    testimonials:
      Array.isArray(saved?.testimonials) && saved.testimonials.length > 0
        ? saved.testimonials
        : [...DEFAULT_TESTIMONIALS],
    faqs:
      Array.isArray(saved?.faqs) && saved.faqs.length > 0
        ? saved.faqs
        : [...DEFAULT_FAQS],
    cart,
    language,
  };
}

export function useSiteStore() {
  const [state, setState] = useState<SiteStoreState>(() => buildInitialState());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    const session = readLocalStorage<{ loggedIn?: boolean }>(ADMIN_SESSION_KEY);
    return Boolean(session?.loggedIn);
  });

  // Persist state safely to localStorage on every update
  useEffect(() => {
    writeLocalStorage(SITE_STORAGE_KEY, state);
  }, [state]);

  // Keep <html lang> and <html dir> synchronized with active language
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = state.language;
      document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
      const brand = state.settings?.brandName?.[state.language] ?? 'RIHAL TRAVEL';
      document.title =
        state.language === 'ar'
          ? `${brand} | وكالة سياحة وسفر`
          : `${brand} — Tourism & Travel Agency`;
    }
  }, [state.language, state.settings?.brandName]);

  const toggleLanguage = useCallback(() => {
    setState((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({ ...prev, language: lang }));
  }, []);

  // Cart actions
  const addToCart = useCallback((tourId: string, travelers = 1) => {
    const safeCount = Math.max(1, Math.min(30, Math.round(travelers)));
    setState((prev) => {
      const exists = prev.tours.some((t) => t.id === tourId);
      if (!exists) return prev;
      const idx = prev.cart.findIndex((item) => item.tourId === tourId);
      if (idx >= 0) {
        const nextCart = prev.cart.map((item, i) =>
          i === idx
            ? { ...item, travelers: Math.min(30, item.travelers + safeCount) }
            : item
        );
        return { ...prev, cart: nextCart };
      }
      return { ...prev, cart: [...prev.cart, { tourId, travelers: safeCount }] };
    });
  }, []);

  const updateCartTravelers = useCallback((tourId: string, travelers: number) => {
    const safeCount = Math.max(1, Math.min(30, Math.round(travelers)));
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item) =>
        item.tourId === tourId ? { ...item, travelers: safeCount } : item
      ),
    }));
  }, []);

  const removeFromCart = useCallback((tourId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.tourId !== tourId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  // Derived hydrated cart items so price updates in Admin reflect immediately
  const cartDetails = useMemo(() => {
    const tourMap = new Map<string, TourPackage>();
    for (let i = 0; i < state.tours.length; i += 1) {
      const tour = state.tours[i];
      if (tour?.id) tourMap.set(tour.id, tour);
    }

    const hydrated: Array<CartItem & { tour: TourPackage; subtotal: number }> = [];
    let total = 0;
    let totalTravelers = 0;

    for (let i = 0; i < state.cart.length; i += 1) {
      const item = state.cart[i];
      if (!item) continue;
      const tour = tourMap.get(item.tourId);
      if (!tour) continue;
      const safeTravelers = Math.max(1, Math.round(item.travelers));
      const subtotal = Math.max(0, tour.price) * safeTravelers;
      total += subtotal;
      totalTravelers += safeTravelers;
      hydrated.push({
        tourId: item.tourId,
        travelers: safeTravelers,
        tour,
        subtotal,
      });
    }

    return {
      items: hydrated,
      count: hydrated.length,
      totalTravelers,
      total,
    };
  }, [state.cart, state.tours]);

  // Admin auth (client-side static protection)
  const loginAdmin = useCallback((identifier: string, password: string): boolean => {
    const normalizedId = (identifier ?? '').trim().toLowerCase();
    const expectedEmail = DEFAULT_ADMIN_CREDENTIALS.email.trim().toLowerCase();
    const expectedUsername = DEFAULT_ADMIN_CREDENTIALS.username.trim().toLowerCase();
    const matchesUser = normalizedId === expectedEmail || normalizedId === expectedUsername;
    const matchesPass = password === DEFAULT_ADMIN_CREDENTIALS.password;

    if (matchesUser && matchesPass) {
      setIsAdmin(true);
      writeLocalStorage(ADMIN_SESSION_KEY, { loggedIn: true, at: new Date().toISOString() });
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
    removeLocalStorage(ADMIN_SESSION_KEY);
  }, []);

  // Admin CRUD actions
  const upsertTour = useCallback((tour: TourPackage) => {
    setState((prev) => {
      const idx = prev.tours.findIndex((t) => t.id === tour.id);
      const nextTours =
        idx >= 0
          ? prev.tours.map((t, i) => (i === idx ? tour : t))
          : [tour, ...prev.tours];
      return { ...prev, tours: nextTours };
    });
  }, []);

  const updateTourPrice = useCallback((tourId: string, price: number) => {
    const safePrice = Math.max(0, Math.round(Number.isFinite(price) ? price : 0));
    setState((prev) => ({
      ...prev,
      tours: prev.tours.map((t) => (t.id === tourId ? { ...t, price: safePrice } : t)),
    }));
  }, []);

  const deleteTour = useCallback((tourId: string) => {
    setState((prev) => ({
      ...prev,
      tours: prev.tours.filter((t) => t.id !== tourId),
      cart: prev.cart.filter((item) => item.tourId !== tourId),
    }));
  }, []);

  const updateSettings = useCallback((nextSettings: SiteSettings) => {
    setState((prev) => ({
      ...prev,
      settings: sanitizeSettings(nextSettings, DEFAULT_SITE_SETTINGS),
    }));
  }, []);

  const exportBackupPayload = useCallback((): SiteExportPayload => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      tours: state.tours,
      testimonials: state.testimonials,
      faqs: state.faqs,
    };
  }, [state]);

  const importBackupJson = useCallback((rawJson: string): { ok: boolean; count: number } => {
    try {
      const parsed: unknown = JSON.parse(rawJson);
      const validated = validateImportPayload(parsed, DEFAULT_SITE_SETTINGS);
      if (!validated || !Array.isArray(validated.tours) || validated.tours.length === 0) {
        return { ok: false, count: 0 };
      }
      const nextTours = validated.tours;
      const validIds = new Set(nextTours.map((t) => t.id));
      setState((prev) => ({
        ...prev,
        settings: validated.settings ?? prev.settings,
        tours: nextTours,
        cart: prev.cart.filter((item) => validIds.has(item.tourId)),
      }));
      return { ok: true, count: nextTours.length };
    } catch {
      return { ok: false, count: 0 };
    }
  }, []);

  const resetToDefaults = useCallback(() => {
    removeLocalStorage(SITE_STORAGE_KEY);
    setState((prev) => ({
      settings: { ...DEFAULT_SITE_SETTINGS },
      tours: [...DEFAULT_TOURS],
      testimonials: [...DEFAULT_TESTIMONIALS],
      faqs: [...DEFAULT_FAQS],
      cart: [],
      language: prev.language,
    }));
  }, []);

  return {
    state,
    isAdmin,
    cartDetails,
    toggleLanguage,
    setLanguage,
    addToCart,
    updateCartTravelers,
    removeFromCart,
    clearCart,
    loginAdmin,
    logoutAdmin,
    upsertTour,
    updateTourPrice,
    deleteTour,
    updateSettings,
    exportBackupPayload,
    importBackupJson,
    resetToDefaults,
  };
}
