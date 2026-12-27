import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { Language, PublicUser } from '../types/travel';
import { BrandMark } from './BrandMark';

type AuthMode = 'login' | 'register' | 'reset';

interface AuthViewProps {
  language: Language;
  onBack: () => void;
  onSuccess: (user: PublicUser) => void;
  onRegister: (input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<{ ok: true; user: PublicUser } | { ok: false; reason: 'exists' | 'invalid' }>;
  onLogin: (input: {
    email: string;
    password: string;
  }) => Promise<{ ok: true; user: PublicUser } | { ok: false; reason: 'invalid_credentials' }>;
  onResetPassword: (input: {
    email: string;
    newPassword: string;
  }) => Promise<{ ok: true } | { ok: false; reason: 'not_found' | 'invalid' }>;
}

export function AuthView({
  language,
  onBack,
  onSuccess,
  onRegister,
  onLogin,
  onResetPassword,
}: AuthViewProps) {
  const t = UI_TEXT[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;

  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setErrorMsg(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صالح.' : 'Please enter a valid email address.');
      return;
    }

    if (mode === 'login') {
      if (password.length < 6) {
        setErrorMsg(
          language === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.'
        );
        return;
      }
      setBusy(true);
      const res = await onLogin({ email: normalizedEmail, password });
      setBusy(false);
      if (!res.ok) {
        setErrorMsg(
          language === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' : 'Invalid email or password.'
        );
        return;
      }
      onSuccess(res.user);
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 2) {
        setErrorMsg(language === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
        return;
      }
      if (phone.replace(/[^\d]/g, '').length < 7) {
        setErrorMsg(
          language === 'ar' ? 'يرجى إدخال رقم هاتف صالح.' : 'Please enter a valid phone number.'
        );
        return;
      }
      if (password.length < 6) {
        setErrorMsg(
          language === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.' : 'Password must be at least 6 characters.'
        );
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg(
          language === 'ar' ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.'
        );
        return;
      }
      setBusy(true);
      const res = await onRegister({ fullName, email: normalizedEmail, phone, password });
      setBusy(false);
      if (!res.ok) {
        setErrorMsg(
          res.reason === 'exists'
            ? language === 'ar'
              ? 'هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول.'
              : 'This email is already registered. Please sign in.'
            : language === 'ar'
              ? 'يرجى مراجعة الحقول المدخلة.'
              : 'Please check your entered fields.'
        );
        return;
      }
      onSuccess(res.user);
      return;
    }

    // Reset password mode (honest local preview reset)
    if (password.length < 6) {
      setErrorMsg(
        language === 'ar' ? 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.' : 'New password must be at least 6 characters.'
      );
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg(language === 'ar' ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }
    setBusy(true);
    const res = await onResetPassword({ email: normalizedEmail, newPassword: password });
    setBusy(false);
    if (!res.ok) {
      setErrorMsg(
        res.reason === 'not_found'
          ? language === 'ar'
            ? 'لا يوجد حساب مسجل محلياً بهذا البريد الإلكتروني.'
            : 'No local account found for this email address.'
          : language === 'ar'
            ? 'تعذر تحديث كلمة المرور.'
            : 'Could not update password.'
      );
      return;
    }
    setSuccessMsg(
      language === 'ar'
        ? 'تم تحديث كلمة المرور محلياً بنجاح. يمكنك تسجيل الدخول الآن.'
        : 'Password updated locally. You can now sign in.'
    );
    setPassword('');
    setConfirmPassword('');
    setMode('login');
  };

  return (
    <main className="min-h-[76vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#5A6570] hover:text-[#0B1B2B] mb-8 cursor-pointer"
      >
        <BackArrow className="w-4 h-4" />
        <span>{t.backToHome}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E1D8] rounded-sm overflow-hidden bg-white">
        {/* Left editorial Midnight panel */}
        <div className="lg:col-span-5 bg-[#0B1B2B] text-[#F8F7F4] p-8 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <BrandMark className="w-8 h-8 text-[#F8F7F4]" />
              <span className="font-editorial text-2xl font-semibold tracking-wider">RIHAL TRAVEL</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold leading-snug">
              {language === 'ar' ? 'حساب المسافر الشخصي' : 'Your Personal Travel Account'}
            </h1>
            <p className="text-sm leading-relaxed text-[#F8F7F4]/78">
              {language === 'ar'
                ? 'سجل دخولك لمتابعة طلبات الحجز المبدئية الخاصة بك، وتعديل بيانات التواصل الخاصة بك بسهولة وخصوصية.'
                : 'Sign in to track your personal booking inquiries, manage your contact profile, and submit faster quotes.'}
            </p>
          </div>

          <div className="pt-5 border-t border-white/15 space-y-2 text-xs leading-relaxed text-[#F8F7F4]/70">
            <div className="flex items-center gap-2 text-[#E2C28B] font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {language === 'ar' ? 'تنويه وضع المعاينة المحلية' : 'Local Preview Storage Notice'}
              </span>
            </div>
            <p>
              {language === 'ar'
                ? 'لم يتم تفعيل Firebase Authentication بعد. تُحفظ الحسابات محلياً في هذا المتصفح باستخدام تشفير SHA-256 مع salt لكل حساب، ولا يرى أي عميل بيانات عميل آخر.'
                : 'Firebase Authentication is not configured yet. Accounts stay locally in this browser with per-user salted SHA-256 hashes, and every client only sees their own inquiries.'}
            </p>
          </div>
        </div>

        {/* Form column */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-4" role="tablist">
            {(
              [
                { key: 'login', ar: 'تسجيل الدخول', en: 'Sign In' },
                { key: 'register', ar: 'حساب جديد', en: 'Create Account' },
                { key: 'reset', ar: 'استعادة كلمة المرور', en: 'Reset Password' },
              ] as Array<{ key: AuthMode; ar: string; en: string }>
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={mode === item.key}
                onClick={() => switchMode(item.key)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                  mode === item.key
                    ? 'bg-[#0B1B2B] text-white'
                    : 'bg-[#F8F7F4] text-[#1C252E] hover:bg-[#F1EFEA]'
                }`}
              >
                {language === 'ar' ? item.ar : item.en}
              </button>
            ))}
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-[#8C2D19] bg-[#8C2D19]/8 border border-[#8C2D19]/25 rounded-sm px-4 py-3">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p role="status" className="text-sm text-[#0F5257] bg-[#0F5257]/8 border border-[#0F5257]/25 rounded-sm px-4 py-3">
              {successMsg}
            </p>
          )}

          {mode === 'reset' && (
            <p className="text-xs leading-relaxed text-[#5A6570] bg-[#F1EFEA] border border-[#E5E1D8] rounded-sm p-3.5">
              {language === 'ar'
                ? 'ملاحظة شفافة: لا يوجد خادم بريد إلكتروني مربوط حالياً لإرسال رابط استعادة. يمكنك إعادة تعيين كلمة المرور مباشرة للحساب المسجل محلياً على هذا الجهاز.'
                : 'Note: No email server is currently wired to send reset links. You can update the password directly for an account stored locally on this browser.'}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="auth-phone" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                    {language === 'ar' ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'} *
                  </label>
                  <input
                    id="auth-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'} *
              </label>
              <input
                id="auth-email"
                type="email"
                dir="ltr"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                {mode === 'reset'
                  ? language === 'ar'
                    ? 'كلمة المرور الجديدة'
                    : 'New Password'
                  : language === 'ar'
                    ? 'كلمة المرور'
                    : 'Password'}{' '}
                *
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 ps-3 pe-11 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-[#5A6570] hover:text-[#0B1B2B] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {(mode === 'register' || mode === 'reset') && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs font-semibold text-[#1C252E] mb-1.5">
                  {language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'} *
                </label>
                <input
                  id="auth-confirm"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] disabled:opacity-60 text-white rounded-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>
                {mode === 'login'
                  ? language === 'ar'
                    ? 'تسجيل الدخول'
                    : 'Sign In'
                  : mode === 'register'
                    ? language === 'ar'
                      ? 'إنشاء الحساب'
                      : 'Create Account'
                    : language === 'ar'
                      ? 'تحديث كلمة المرور'
                      : 'Update Password'}
              </span>
            </button>
          </form>

          {mode === 'login' && (
            <div className="flex items-center justify-between text-xs text-[#5A6570] pt-1">
              <button
                type="button"
                onClick={() => switchMode('reset')}
                className="hover:text-[#0B1B2B] underline underline-offset-4 cursor-pointer"
              >
                {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className="text-[#946F38] hover:text-[#0B1B2B] font-semibold cursor-pointer"
              >
                {language === 'ar' ? 'ليس لديك حساب؟ سجل الآن' : 'New here? Create an account'}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
