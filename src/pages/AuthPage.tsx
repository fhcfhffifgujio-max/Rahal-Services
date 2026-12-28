import { useNavigate } from 'react-router-dom';
import { AuthView } from '../components/AuthView';
import { useRihal } from '../context/RihalContext';

export function AuthPage() {
  const navigate = useNavigate();
  const { state, registerAccount, loginAccount, resetLocalPassword } = useRihal();

  return (
    <AuthView
      language={state.language}
      onBack={() => navigate('/')}
      onSuccess={() => navigate('/account')}
      onRegister={registerAccount}
      onLogin={loginAccount}
      onResetPassword={resetLocalPassword}
    />
  );
}
