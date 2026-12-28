import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AgencyFooter } from './components/agency/AgencyFooter';
import { AgencyHeader } from './components/agency/AgencyHeader';
import { AdminDashboardModal } from './components/agency/AdminDashboardModal';
import { AdminLoginModal } from './components/agency/AdminLoginModal';
import { CartDrawer } from './components/agency/CartDrawer';
import { CustomTripSection } from './components/agency/CustomTripSection';
import { FaqSection } from './components/agency/FaqSection';
import { FloatingWhatsAppButton } from './components/agency/FloatingWhatsAppButton';
import { HeroSection } from './components/agency/HeroSection';
import { TestimonialsSection } from './components/agency/TestimonialsSection';
import { TourDetailsModal } from './components/agency/TourDetailsModal';
import { ToursSection } from './components/agency/ToursSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useSiteStore } from './hooks/useSiteStore';
import type { BudgetFilter, PriceSort, TourCategory, TourPackage } from './types/site';
import { getText } from './utils/safeHelpers';

function AgencyApp() {
  const {
    state,
    isAdmin,
    cartDetails,
    toggleLanguage,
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
  } = useSiteStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<TourCategory | 'all'>('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [budget, setBudget] = useState<BudgetFilter>('all');
  const [sortBy, setSortBy] = useState<PriceSort>('featured');

  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  // Keep selectedTour synchronized if edited in Admin Dashboard
  const activeTour = selectedTour
    ? state.tours.find((t) => t.id === selectedTour.id) ?? null
    : null;

  const handleScrollToTours = () => {
    if (typeof document === 'undefined') return;
    const section = document.getElementById('tours');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setCountryFilter('all');
    setBudget('all');
    setSortBy('featured');
  };

  const handleAddToCart = (tour: TourPackage, travelers = 1) => {
    addToCart(tour.id, travelers);
    const title = getText(tour.title, state.language);
    showToast(
      state.language === 'ar'
        ? `تمت إضافة «${title}» إلى السلة`
        : `Added "${title}" to cart`
    );
  };

  const handleOpenAdmin = () => {
    if (isAdmin) {
      setDashboardOpen(true);
    } else {
      setLoginOpen(true);
    }
  };

  const handleAdminLogin = (identifier: string, password: string): boolean => {
    const ok = loginAdmin(identifier, password);
    if (ok) {
      setLoginOpen(false);
      setDashboardOpen(true);
      showToast(
        state.language === 'ar'
          ? 'تم تسجيل الدخول إلى لوحة الإدارة بنجاح'
          : 'Signed in to Admin Dashboard'
      );
    }
    return ok;
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    setDashboardOpen(false);
    showToast(
      state.language === 'ar' ? 'تم تسجيل الخروج من لوحة الإدارة' : 'Signed out of Admin Dashboard'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C252E]">
      <AgencyHeader
        language={state.language}
        settings={state.settings}
        cartCount={cartDetails.count}
        isAdmin={isAdmin}
        onToggleLanguage={toggleLanguage}
        onOpenCart={() => setCartOpen(true)}
        onOpenAdmin={handleOpenAdmin}
        onLogoutAdmin={handleAdminLogout}
      />

      <main className="flex-1">
        <HeroSection
          language={state.language}
          settings={state.settings}
          searchQuery={searchQuery}
          category={category}
          budget={budget}
          onSearchChange={setSearchQuery}
          onCategoryChange={setCategory}
          onBudgetChange={setBudget}
          onSubmitSearch={handleScrollToTours}
        />

        <ToursSection
          language={state.language}
          settings={state.settings}
          tours={state.tours}
          searchQuery={searchQuery}
          category={category}
          countryFilter={countryFilter}
          budget={budget}
          sortBy={sortBy}
          onSearchChange={setSearchQuery}
          onCategoryChange={setCategory}
          onCountryChange={setCountryFilter}
          onBudgetChange={setBudget}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onViewDetails={(tour) => setSelectedTour(tour)}
          onAddToCart={(tour) => handleAddToCart(tour, 1)}
        />

        <CustomTripSection language={state.language} settings={state.settings} />

        <TestimonialsSection language={state.language} testimonials={state.testimonials} />

        <FaqSection language={state.language} faqs={state.faqs} />
      </main>

      <AgencyFooter
        language={state.language}
        settings={state.settings}
        onOpenAdmin={handleOpenAdmin}
      />

      <FloatingWhatsAppButton language={state.language} settings={state.settings} />

      <TourDetailsModal
        tour={activeTour}
        language={state.language}
        settings={state.settings}
        onClose={() => setSelectedTour(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        language={state.language}
        settings={state.settings}
        items={cartDetails.items}
        total={cartDetails.total}
        onClose={() => setCartOpen(false)}
        onUpdateTravelers={updateCartTravelers}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />

      <AdminLoginModal
        open={loginOpen}
        language={state.language}
        onClose={() => setLoginOpen(false)}
        onLogin={handleAdminLogin}
      />

      {isAdmin && (
        <AdminDashboardModal
          open={dashboardOpen}
          language={state.language}
          settings={state.settings}
          tours={state.tours}
          cartCount={cartDetails.count}
          onClose={() => setDashboardOpen(false)}
          onLogout={handleAdminLogout}
          onUpsertTour={upsertTour}
          onUpdateTourPrice={updateTourPrice}
          onDeleteTour={deleteTour}
          onUpdateSettings={updateSettings}
          onExportPayload={exportBackupPayload}
          onImportJson={importBackupJson}
          onResetDefaults={resetToDefaults}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#0B1B2B] text-white border border-[#B38A4C] rounded-sm shadow-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E2C28B] shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AgencyApp />
    </ErrorBoundary>
  );
}
