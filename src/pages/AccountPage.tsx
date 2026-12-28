import { Navigate, useNavigate } from 'react-router-dom';
import { ProfileView } from '../components/ProfileView';
import { useRihal } from '../context/RihalContext';

export function AccountPage() {
  const navigate = useNavigate();
  const { state, currentUser, currentUserBookings, logoutAccount, updateCurrentUserProfile } = useRihal();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProfileView
      language={state.language}
      user={currentUser}
      bookings={currentUserBookings}
      contact={state.contact}
      onBack={() => navigate('/')}
      onLogout={() => {
        logoutAccount();
        navigate('/');
      }}
      onUpdateProfile={updateCurrentUserProfile}
      onOpenBooking={() => navigate('/booking')}
    />
  );
}
