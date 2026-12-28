import { useNavigate } from 'react-router-dom';
import { LegalView } from '../components/LegalView';
import { useRihal } from '../context/RihalContext';

export function PrivacyPolicyPage() {
  const navigate = useNavigate();
  const { state } = useRihal();
  return <LegalView type="privacy" language={state.language} onBack={() => navigate('/')} />;
}
