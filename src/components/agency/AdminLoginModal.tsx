import { useEffect, useState } from 'react';
import { Lock, ShieldAlert, X } from 'lucide-react';
import { DEFAULT_ADMIN_CREDENTIALS } from '../../data/siteData';
import type { Language } from '../../types/site';

interface AdminLoginModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onLogin: (identifier: string, password: string) => boolean;
}

export function AdminLoginModal({ open, language, onClose, onLogin }: AdminLoginModalProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setError(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const ar = language === 'ar';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError(ar ? 'يرجى إدخال البريد الإلكتروني أو اسم المستخدم وكلمة المرور.' : 'Please enter username/email and password.');
      return;
    }
    const ok = onLogin(identifier, password);
    if (!ok) {
      setError(ar ? 'بيانات الدخول غير صحيحة. تحقق من اسم المستخدم وكلمة المرور.' : 'Invalid credentials. Please check your username and password.');
      return;
    }
    setIdentifier('');
    setPassword('');
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1B2B]/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={ar ? 'تسجيل دخول الإدارة' : 'Admin Login'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#E5E1D8] rounded-sm max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-[#0B1B2B] text-[#E2C28B] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0B1B2B]">
                {ar ? 'دخول إدارة الموقع' : 'Admin Console Login'}
              </h2>
              <p className="text-xs text-[#5A6570]">
                {ar ? 'إدارة الرحلات والأسعار وإعدادات التواصل' : 'Manage tours, pricing, and contact settings'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ar ? 'إغلاق' : 'Close'}
            className="w-8 h-8 border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Honest static hosting security note */}
        <div className="p-3.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm flex items-start gap-2.5 text-xs text-[#5A6570] leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-[#946F38] shrink-0 mt-0.5" />
          <p>
            {ar
              ? 'تنبيه أمني: هذه حماية واجهة مناسبة للنشر الثابت (Vercel / Cloudflare Pages) وتُعدَّل بيانات الدخول من ملف src/data/siteData.ts. لا تُستخدم لحفظ بيانات حساسة.'
              : 'Notice: This is client-side UI protection tailored for static hosting (Vercel / Cloudflare Pages). Edit credentials in src/data/siteData.ts before publishing.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-identifier" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
              {ar ? 'البريد الإلكتروني أو اسم المستخدم' : 'Email or Username'}
            </label>
            <input
              id="admin-identifier"
              type="text"
              dir="ltr"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (error) setError(null);
              }}
              placeholder={DEFAULT_ADMIN_CREDENTIALS.username}
              className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#0B1B2B] mb-1">
              {ar ? 'كلمة المرور' : 'Password'}
            </label>
            <input
              id="admin-password"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-sm outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-[#8C2D19] bg-[#8C2D19]/8 border border-[#8C2D19]/25 rounded-sm px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full h-10 bg-[#0B1B2B] hover:bg-[#132A40] text-white text-sm font-bold rounded-sm transition-colors cursor-pointer"
          >
            {ar ? 'تسجيل الدخول' : 'Sign In'}
          </button>
        </form>

        {/* Demo hint so the site owner can test immediately */}
        <p className="text-[11px] text-[#5A6570] border-t border-[#E5E1D8] pt-3 text-center" dir="ltr">
          Default: {DEFAULT_ADMIN_CREDENTIALS.username} / {DEFAULT_ADMIN_CREDENTIALS.password}
        </p>
      </div>
    </div>
  );
}
