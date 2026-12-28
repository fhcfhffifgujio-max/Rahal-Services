import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CONTACT,
  INITIAL_FAQS,
  INITIAL_HOMEPAGE,
  INITIAL_OFFERS,
  INITIAL_TRIPS,
} from '../data/seedData';
import type {
  BookingRequest,
  BookingStatus,
  ContactMessage,
  ContactSettings,
  HomepageContent,
  Language,
  Offer,
  PublicUser,
  RihalStoreState,
  Trip,
  UserAccount,
} from '../types/travel';

const STORAGE_KEY = 'rihal_travel_state_v2';

const DEFAULT_STATE: RihalStoreState = {
  language: 'ar',
  trips: INITIAL_TRIPS,
  offers: INITIAL_OFFERS,
  bookings: [],
  messages: [],
  accounts: [],
  activeUserId: null,
  contact: INITIAL_CONTACT,
  homepage: INITIAL_HOMEPAGE,
};

const KNOWN_LEGACY_PLACEHOLDERS = new Set([
  '+20 100 000 0000',
  '201000000000',
  'reservations@rihaltravel.example',
  'https://instagram.com',
  'https://facebook.com',
]);

function sanitizeContact(contact?: Partial<ContactSettings>): ContactSettings {
  if (!contact) return INITIAL_CONTACT;
  const clean = (val?: string) => {
    const trimmed = (val ?? '').trim();
    return KNOWN_LEGACY_PLACEHOLDERS.has(trimmed) ? '' : trimmed;
  };
  return {
    phone: clean(contact.phone),
    whatsapp: clean(contact.whatsapp),
    email: clean(contact.email),
    address: contact.address ?? INITIAL_CONTACT.address,
    workingHours: contact.workingHours ?? INITIAL_CONTACT.workingHours,
    instagramUrl: clean(contact.instagramUrl),
    facebookUrl: clean(contact.facebookUrl),
  };
}

function loadInitialState(): RihalStoreState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('rihal_travel_state_v1');
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<RihalStoreState>;
    return {
      language: parsed.language === 'en' ? 'en' : 'ar',
      trips: Array.isArray(parsed.trips) && parsed.trips.length > 0 ? parsed.trips : INITIAL_TRIPS,
      offers: Array.isArray(parsed.offers) ? parsed.offers : INITIAL_OFFERS,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
      activeUserId: typeof parsed.activeUserId === 'string' ? parsed.activeUserId : null,
      contact: sanitizeContact(parsed.contact),
      homepage: parsed.homepage ? { ...INITIAL_HOMEPAGE, ...parsed.homepage } : INITIAL_HOMEPAGE,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function normalizeWhatsappDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function isValidHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildWhatsappUrl(whatsappDigits: string, message: string): string | null {
  const cleanDigits = normalizeWhatsappDigits(whatsappDigits);
  if (cleanDigits.length < 7) return null;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Safe fallback for non-secure contexts
  let hash = 0;
  const combined = `${salt}:${password}`;
  for (let i = 0; i < combined.length; i += 1) {
    hash = (hash * 31 + combined.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16);
}

function generateSalt(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint8Array(12);
    crypto.getRandomValues(arr);
    return Array.from(arr)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function toPublicUser(account: UserAccount): PublicUser {
  return {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    createdAt: account.createdAt,
  };
}

export function useRihalStore() {
  const [state, setState] = useState<RihalStoreState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues cleanly in restricted browsing modes.
    }
  }, [state]);

  const currentUser: PublicUser | null = useMemo(() => {
    if (!state.activeUserId) return null;
    const found = state.accounts.find((a) => a.id === state.activeUserId);
    return found ? toPublicUser(found) : null;
  }, [state.accounts, state.activeUserId]);

  // Strictly isolated bookings for the currently signed-in client only
  const currentUserBookings = useMemo(() => {
    if (!currentUser) return [];
    const normalizedEmail = currentUser.email.toLowerCase();
    return state.bookings.filter(
      (bk) =>
        bk.userId === currentUser.id ||
        (!bk.userId && bk.email.trim().toLowerCase() === normalizedEmail)
    );
  }, [state.bookings, currentUser]);

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setState((prev) => ({ ...prev, language: prev.language === 'ar' ? 'en' : 'ar' }));
  }, []);

  const registerAccount = useCallback(
    async (input: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
    }): Promise<{ ok: true; user: PublicUser } | { ok: false; reason: 'exists' | 'invalid' }> => {
      const email = input.email.trim().toLowerCase();
      const fullName = input.fullName.trim();
      const phone = input.phone.trim();
      if (!email || fullName.length < 2 || input.password.length < 6) {
        return { ok: false, reason: 'invalid' };
      }
      const alreadyExists = state.accounts.some((a) => a.email.toLowerCase() === email);
      if (alreadyExists) {
        return { ok: false, reason: 'exists' };
      }
      const salt = generateSalt();
      const passwordHash = await hashPassword(input.password, salt);
      const account: UserAccount = {
        id: `usr-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        fullName,
        email,
        phone,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        accounts: [account, ...prev.accounts],
        activeUserId: account.id,
      }));
      return { ok: true, user: toPublicUser(account) };
    },
    [state.accounts]
  );

  const loginAccount = useCallback(
    async (input: {
      email: string;
      password: string;
    }): Promise<{ ok: true; user: PublicUser } | { ok: false; reason: 'invalid_credentials' }> => {
      const email = input.email.trim().toLowerCase();
      const found = state.accounts.find((a) => a.email.toLowerCase() === email);
      if (!found) {
        return { ok: false, reason: 'invalid_credentials' };
      }
      const attemptHash = await hashPassword(input.password, found.salt);
      if (attemptHash !== found.passwordHash) {
        return { ok: false, reason: 'invalid_credentials' };
      }
      setState((prev) => ({ ...prev, activeUserId: found.id }));
      return { ok: true, user: toPublicUser(found) };
    },
    [state.accounts]
  );

  const logoutAccount = useCallback(() => {
    setState((prev) => ({ ...prev, activeUserId: null }));
  }, []);

  const updateCurrentUserProfile = useCallback(
    (input: { fullName: string; phone: string }) => {
      if (!state.activeUserId) return;
      const fullName = input.fullName.trim();
      const phone = input.phone.trim();
      if (fullName.length < 2) return;
      setState((prev) => ({
        ...prev,
        accounts: prev.accounts.map((a) =>
          a.id === prev.activeUserId ? { ...a, fullName, phone } : a
        ),
      }));
    },
    [state.activeUserId]
  );

  const resetLocalPassword = useCallback(
    async (input: {
      email: string;
      newPassword: string;
    }): Promise<{ ok: true } | { ok: false; reason: 'not_found' | 'invalid' }> => {
      const email = input.email.trim().toLowerCase();
      if (!email || input.newPassword.length < 6) {
        return { ok: false, reason: 'invalid' };
      }
      const found = state.accounts.find((a) => a.email.toLowerCase() === email);
      if (!found) {
        return { ok: false, reason: 'not_found' };
      }
      const newSalt = generateSalt();
      const newHash = await hashPassword(input.newPassword, newSalt);
      setState((prev) => ({
        ...prev,
        accounts: prev.accounts.map((a) =>
          a.id === found.id ? { ...a, salt: newSalt, passwordHash: newHash } : a
        ),
      }));
      return { ok: true };
    },
    [state.accounts]
  );

  const addBooking = useCallback(
    (
      payload: Omit<
        BookingRequest,
        'id' | 'referenceCode' | 'createdAt' | 'status' | 'adminNote' | 'dedupKey'
      >
    ): { ok: true; booking: BookingRequest } | { ok: false; reason: 'duplicate' } => {
      const normalizedPhone = payload.phone.replace(/[^\d+]/g, '');
      const dedupKey = `${normalizedPhone}|${payload.destination.trim().toLowerCase()}|${payload.travelDate}`;
      const nowMs = Date.now();
      const recentDuplicate = state.bookings.find((b) => {
        if (b.dedupKey !== dedupKey) return false;
        const createdMs = new Date(b.createdAt).getTime();
        return Number.isFinite(createdMs) && nowMs - createdMs < 60_000;
      });
      if (recentDuplicate) {
        return { ok: false, reason: 'duplicate' };
      }

      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const booking: BookingRequest = {
        ...payload,
        userId: payload.userId ?? currentUser?.id,
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        customerName: payload.customerName.trim(),
        destination: payload.destination.trim(),
        notes: payload.notes.trim(),
        id: `bk-${nowMs}-${randomCode}`,
        referenceCode: `RHL-${randomCode}`,
        createdAt: new Date(nowMs).toISOString(),
        status: 'new',
        adminNote: '',
        dedupKey,
      };
      setState((prev) => ({ ...prev, bookings: [booking, ...prev.bookings] }));
      return { ok: true, booking };
    },
    [state.bookings, currentUser?.id]
  );

  const updateBookingStatus = useCallback((id: string, status: BookingStatus, adminNote?: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === id ? { ...b, status, adminNote: adminNote !== undefined ? adminNote : b.adminNote } : b
      ),
    }));
  }, []);

  const deleteBooking = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== id),
    }));
  }, []);

  const upsertTrip = useCallback((trip: Trip) => {
    setState((prev) => {
      const exists = prev.trips.some((t) => t.id === trip.id);
      return {
        ...prev,
        trips: exists ? prev.trips.map((t) => (t.id === trip.id ? trip : t)) : [trip, ...prev.trips],
      };
    });
  }, []);

  const deleteTrip = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      trips: prev.trips.filter((t) => t.id !== id),
    }));
  }, []);

  const upsertOffer = useCallback((offer: Offer) => {
    setState((prev) => {
      const exists = prev.offers.some((o) => o.id === offer.id);
      return {
        ...prev,
        offers: exists ? prev.offers.map((o) => (o.id === offer.id ? offer : o)) : [offer, ...prev.offers],
      };
    });
  }, []);

  const deleteOffer = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      offers: prev.offers.filter((o) => o.id !== id),
    }));
  }, []);

  const updateContact = useCallback((contact: ContactSettings) => {
    setState((prev) => ({ ...prev, contact }));
  }, []);

  const updateHomepage = useCallback((homepage: HomepageContent) => {
    setState((prev) => ({ ...prev, homepage }));
  }, []);

  const addContactMessage = useCallback(
    (payload: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>): ContactMessage => {
      const msg: ContactMessage = {
        ...payload,
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
        id: `msg-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setState((prev) => ({ ...prev, messages: [msg, ...prev.messages] }));
      return msg;
    },
    []
  );

  const markMessageRead = useCallback((id: string, read: boolean) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) => (m.id === id ? { ...m, read } : m)),
    }));
  }, []);

  const deleteContactMessage = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== id),
    }));
  }, []);

  const resetAllDemoData = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      language: prev.language,
      accounts: prev.accounts,
      activeUserId: prev.activeUserId,
    }));
  }, []);

  return {
    state,
    currentUser,
    currentUserBookings,
    faqs: INITIAL_FAQS,
    setLanguage,
    toggleLanguage,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateCurrentUserProfile,
    resetLocalPassword,
    addBooking,
    updateBookingStatus,
    deleteBooking,
    addContactMessage,
    markMessageRead,
    deleteContactMessage,
    upsertTrip,
    deleteTrip,
    upsertOffer,
    deleteOffer,
    updateContact,
    updateHomepage,
    resetAllDemoData,
  };
}
