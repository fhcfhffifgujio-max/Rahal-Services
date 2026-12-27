import { Suspense, lazy, useEffect, useState } from 'react';
import { AuthView } from './components/AuthView';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header, type AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import { LegalView } from './components/LegalView';
import { ProfileView } from './components/ProfileView';
import { TripDetailView } from './components/TripDetailView';
import { useRihalStore } from './hooks/useRihalStore';
import type { Trip } from './types/travel';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

export default function App() {
  const {
    state,
    currentUser,
    currentUserBookings,
    faqs,
    toggleLanguage,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateCurrentUserProfile,
    resetLocalPassword,
    addBooking,
    updateBookingStatus,
    deleteBooking,
    upsertTrip,
    deleteTrip,
    upsertOffer,
    deleteOffer,
    updateContact,
    updateHomepage,
    resetAllDemoData,
  } = useRihalStore();

  const [activeView, setActiveView] = useState<AppView>('home');
  const [adminInitialTab, setAdminInitialTab] = useState<'overview' | 'contact'>('overview');
  const [selectedTripSlug, setSelectedTripSlug] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTrip, setBookingTrip] = useState<Trip | undefined>(undefined);
  const [bookingTravelers, setBookingTravelers] = useState<number>(2);

  const selectedTrip = selectedTripSlug
    ? state.trips.find((tr) => tr.slug === selectedTripSlug) ?? null
    : null;

  // Sync RTL/LTR direction and document language
  useEffect(() => {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  }, [state.language]);

  // Dynamic SEO title & meta description per view and trip
  useEffect(() => {
    let title =
      state.language === 'ar'
        ? 'RIHAL TRAVEL | رِحال للسياحة والسفر'
        : 'RIHAL TRAVEL — Luxury Tours & Travel Concierge';
    let desc =
      state.language === 'ar'
        ? 'اكتشف العالم مع رِحال للسياحة والسفر: رحلات داخلية في مصر وخارجية إلى أوروبا، تركيا، المالديف، الخليج وآسيا، شهر العسل، العمرة، وحجوزات الطيران والفنادق.'
        : 'Discover tailored domestic Egypt and international travel programs, honeymoon escapes, cruises, Umrah arrangements, flights, and hotel reservations.';

    if (activeView === 'trip' && selectedTrip) {
      title = `${selectedTrip.title[state.language]} | RIHAL TRAVEL`;
      desc = selectedTrip.summary[state.language];
    } else if (activeView === 'admin') {
      title = state.language === 'ar' ? 'لوحة الإدارة | RIHAL TRAVEL' : 'Admin Console | RIHAL TRAVEL';
    } else if (activeView === 'auth') {
      title = state.language === 'ar' ? 'تسجيل الدخول | RIHAL TRAVEL' : 'Sign In | RIHAL TRAVEL';
    } else if (activeView === 'profile') {
      title = state.language === 'ar' ? 'حسابي وحجوزاتي | RIHAL TRAVEL' : 'My Profile | RIHAL TRAVEL';
    } else if (activeView === 'privacy') {
      title = state.language === 'ar' ? 'سياسة الخصوصية | RIHAL TRAVEL' : 'Privacy Policy | RIHAL TRAVEL';
    } else if (activeView === 'terms') {
      title = state.language === 'ar' ? 'الشروط والأحكام | RIHAL TRAVEL' : 'Terms & Conditions | RIHAL TRAVEL';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
  }, [activeView, selectedTrip, state.language]);

  // Hash-based routing support
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setActiveView('admin');
        setSelectedTripSlug(null);
      } else if (hash === '#auth') {
        setActiveView('auth');
        setSelectedTripSlug(null);
      } else if (hash === '#profile') {
        setActiveView(currentUser ? 'profile' : 'auth');
        setSelectedTripSlug(null);
      } else if (hash === '#privacy') {
        setActiveView('privacy');
        setSelectedTripSlug(null);
      } else if (hash === '#terms') {
        setActiveView('terms');
        setSelectedTripSlug(null);
      } else if (hash.startsWith('#trip/')) {
        const slug = hash.slice('#trip/'.length);
        setSelectedTripSlug(slug);
        setActiveView('trip');
      } else {
        setActiveView('home');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [currentUser]);

  const navigateHome = (sectionId?: string) => {
    setActiveView('home');
    setSelectedTripSlug(null);
    window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateTo = (view: AppView, hash: string) => {
    setActiveView(view);
    setSelectedTripSlug(null);
    window.history.pushState(null, '', hash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTripSlug(trip.slug);
    setActiveView('trip');
    window.history.pushState(null, '', `#trip/${trip.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdmin = (initialTab: 'overview' | 'contact' = 'overview') => {
    setAdminInitialTab(initialTab);
    navigateTo('admin', '#admin');
  };

  const handleOpenBooking = (trip?: Trip, travelersCount?: number) => {
    setBookingTrip(trip);
    setBookingTravelers(travelersCount ?? 2);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C252E]">
      <Header
        language={state.language}
        activeView={activeView}
        contact={state.contact}
        currentUser={currentUser}
        onNavigateHome={navigateHome}
        onOpenAdmin={() => handleOpenAdmin('overview')}
        onOpenAuth={() => navigateTo('auth', '#auth')}
        onOpenProfile={() => navigateTo(currentUser ? 'profile' : 'auth', currentUser ? '#profile' : '#auth')}
        onOpenBooking={() => handleOpenBooking(selectedTrip ?? undefined)}
        onToggleLanguage={toggleLanguage}
      />

      <div className="flex-1">
        {activeView === 'trip' && selectedTrip ? (
          <TripDetailView
            language={state.language}
            trip={selectedTrip}
            allTrips={state.trips}
            contact={state.contact}
            onBack={() => navigateHome('destinations')}
            onSelectTrip={handleSelectTrip}
            onOpenBooking={(trip) => handleOpenBooking(trip)}
          />
        ) : activeView === 'auth' ? (
          <AuthView
            language={state.language}
            onBack={() => navigateHome()}
            onSuccess={() => navigateTo('profile', '#profile')}
            onRegister={registerAccount}
            onLogin={loginAccount}
            onResetPassword={resetLocalPassword}
          />
        ) : activeView === 'profile' && currentUser ? (
          <ProfileView
            language={state.language}
            user={currentUser}
            bookings={currentUserBookings}
            contact={state.contact}
            onBack={() => navigateHome()}
            onLogout={() => {
              logoutAccount();
              navigateHome();
            }}
            onUpdateProfile={updateCurrentUserProfile}
            onOpenBooking={() => handleOpenBooking()}
          />
        ) : activeView === 'privacy' ? (
          <LegalView type="privacy" language={state.language} onBack={() => navigateHome()} />
        ) : activeView === 'terms' ? (
          <LegalView type="terms" language={state.language} onBack={() => navigateHome()} />
        ) : activeView === 'admin' ? (
          <Suspense
            fallback={
              <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-[#5A6570]">
                {state.language === 'ar' ? 'جاري تحميل لوحة الإدارة...' : 'Loading admin console...'}
              </div>
            }
          >
            <AdminDashboard
              key={adminInitialTab}
              language={state.language}
              trips={state.trips}
              offers={state.offers}
              bookings={state.bookings}
              accountsCount={state.accounts.length}
              contact={state.contact}
              homepage={state.homepage}
              initialTab={adminInitialTab}
              onBack={() => navigateHome()}
              onUpsertTrip={upsertTrip}
              onDeleteTrip={deleteTrip}
              onUpdateBookingStatus={updateBookingStatus}
              onDeleteBooking={deleteBooking}
              onUpsertOffer={upsertOffer}
              onDeleteOffer={deleteOffer}
              onUpdateContact={updateContact}
              onUpdateHomepage={updateHomepage}
              onResetAll={resetAllDemoData}
              onToggleLanguage={toggleLanguage}
            />
          </Suspense>
        ) : (
          <HomeView
            language={state.language}
            trips={state.trips}
            offers={state.offers}
            faqs={faqs}
            contact={state.contact}
            homepage={state.homepage}
            onSelectTrip={handleSelectTrip}
            onOpenBooking={handleOpenBooking}
          />
        )}
      </div>

      <Footer
        language={state.language}
        contact={state.contact}
        onNavigateHome={navigateHome}
        onOpenAdmin={() => handleOpenAdmin('overview')}
        onOpenPrivacy={() => navigateTo('privacy', '#privacy')}
        onOpenTerms={() => navigateTo('terms', '#terms')}
        onToggleLanguage={toggleLanguage}
      />

      <FloatingWhatsApp
        language={state.language}
        contact={state.contact}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdminContact={() => handleOpenAdmin('contact')}
      />

      <BookingModal
        open={bookingOpen}
        language={state.language}
        trips={state.trips}
        contact={state.contact}
        currentUser={currentUser}
        preselectedTrip={bookingTrip}
        defaultTravelers={bookingTravelers}
        onClose={() => setBookingOpen(false)}
        onSubmitBooking={addBooking}
      />
    </div>
  );
}
