import { useNavigate, useParams } from 'react-router-dom';
import { TripDetailView } from '../components/TripDetailView';
import { useRihal } from '../context/RihalContext';
import { NotFoundPage } from './NotFoundPage';

const SLUG_ALIASES: Record<string, string> = {
  umrah: 'umrah-spiritual-program',
  maldives: 'maldives-overwater-escape',
  nile: 'luxor-aswan-nile-journey',
  europe: 'swiss-austrian-alps-tour',
  turkey: 'istanbul-cappadocia-signature',
  cruise: 'mediterranean-yacht-cruise',
};

export function TripDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { state } = useRihal();

  const resolvedSlug = slug ? SLUG_ALIASES[slug.toLowerCase()] || slug : '';
  const trip = state.trips.find((tr) => tr.slug === resolvedSlug);

  if (!trip) {
    return <NotFoundPage />;
  }

  return (
    <TripDetailView
      language={state.language}
      trip={trip}
      allTrips={state.trips}
      contact={state.contact}
      onBack={() => navigate('/trips')}
      onSelectTrip={(nextTrip) => navigate(`/trips/${nextTrip.slug}`)}
      onOpenBooking={(selected) => navigate(`/booking?trip=${encodeURIComponent(selected.slug)}`)}
    />
  );
}
