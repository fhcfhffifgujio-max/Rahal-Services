import { useNavigate } from 'react-router-dom';
import { LegalView } from '../components/LegalView';
import { useRihal } from '../context/RihalContext';

export function TermsPage() {
  const navigate = useNavigate();
  const { state } = useRihal();
  return <LegalView type="terms" language={state.language} onBack={() => navigate('/')} />;
}
