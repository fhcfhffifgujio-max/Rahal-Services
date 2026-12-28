import { Suspense, lazy } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useRihal } from '../context/RihalContext';

const AdminDashboard = lazy(() =>
  import('../components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

export function AdminPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    state,
    upsertTrip,
    deleteTrip,
    updateBookingStatus,
    deleteBooking,
    markMessageRead,
    deleteContactMessage,
    upsertOffer,
    deleteOffer,
    updateContact,
    updateHomepage,
    resetAllDemoData,
    toggleLanguage,
  } = useRihal();

  const tabParam = searchParams.get('tab');
  const initialTab = tabParam === 'contact' || tabParam === 'messages' ? tabParam : 'overview';

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-sm text-[#5A6570]">
          {state.language === 'ar' ? 'جاري تحميل لوحة الإدارة...' : 'Loading admin console...'}
        </div>
      }
    >
      <AdminDashboard
        key={initialTab}
        language={state.language}
        trips={state.trips}
        offers={state.offers}
        bookings={state.bookings}
        messages={state.messages}
        accountsCount={state.accounts.length}
        contact={state.contact}
        homepage={state.homepage}
        initialTab={initialTab}
        onBack={() => navigate('/')}
        onUpsertTrip={upsertTrip}
        onDeleteTrip={deleteTrip}
        onUpdateBookingStatus={updateBookingStatus}
        onDeleteBooking={deleteBooking}
        onMarkMessageRead={markMessageRead}
        onDeleteMessage={deleteContactMessage}
        onUpsertOffer={upsertOffer}
        onDeleteOffer={deleteOffer}
        onUpdateContact={updateContact}
        onUpdateHomepage={updateHomepage}
        onResetAll={resetAllDemoData}
        onToggleLanguage={toggleLanguage}
      />
    </Suspense>
  );
}
