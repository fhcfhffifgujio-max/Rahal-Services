import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl, isValidHttpUrl } from '../hooks/useRihalStore';
import type { ContactSettings, Language, PublicUser } from '../types/travel';
import { BrandMark } from './BrandMark';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

export type AppView = 'home' | 'trip' | 'admin' | 'auth' | 'profile' | 'privacy' | 'terms';

interface HeaderProps {
  language: Language;
  activeView: AppView;
  contact: ContactSettings;
  currentUser: PublicUser | null;
  onNavigateHome: (sectionId?: string) => void;
  onOpenAdmin: () => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenBooking: () => void;
  onToggleLanguage: () => void;
}

export function Header({
  language,
  activeView,
  contact,
  currentUser,
  onNavigateHome,
  onOpenAdmin,
  onOpenAuth,
  onOpenProfile,
  onOpenBooking,
  onToggleLanguage,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TEXT[language];
  const isOverHero = activeView === 'home';

  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? 'مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL'
      : 'Hello, I would like to inquire about RIHAL TRAVEL tours and services.'
  );
  const fbHref = isValidHttpUrl(contact.facebookUrl) ? contact.facebookUrl.trim() : null;

  const shortUserName = currentUser ? currentUser.fullName.split(' ')[0] : '';

  const handleLink = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        isOverHero
          ? 'bg-[#0B1B2B]/94 backdrop-blur-md border-white/10 text-[#F8F7F4]'
          : 'bg-[#F8F7F4]/96 backdrop-blur-md border-[#E5E1D8] text-[#0B1B2B]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLink();
          }}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap shrink-0"
        >
          <BrandMark className="w-7 h-7 shrink-0" />
          <span className={language === 'en' ? 'font-editorial text-2xl font-semibold tracking-wider' : ''}>
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Organized primary navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleLink('destinations')}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navDestinations}
          </button>
          <button
            type="button"
            onClick={() => handleLink('offers')}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navPackages}
          </button>
          <button
            type="button"
            onClick={() => handleLink('services')}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.navServices}
          </button>
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {language === 'ar' ? 'تواصل معنا' : 'Contact'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'admin' ? 'text-[#B38A4C]' : 'hover:text-[#B38A4C]'
            }`}
          >
            {t.navAdmin}
          </button>
          <button
            type="button"
            onClick={onToggleLanguage}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={language === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
          >
            {t.navSwitchLang}
          </button>
        </nav>

        {/* Zone 3: Social icons + Sign In + Book Now */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5 pe-1">
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-sm hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleLink('contact')}
                aria-label={language === 'ar' ? 'إعداد واتساب' : 'WhatsApp contact'}
                className="p-2 rounded-sm hover:text-[#25D366] transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </button>
            )}
            {fbHref ? (
              <a
                href={fbHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-sm hover:text-[#1877F2] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleLink('contact')}
                aria-label={language === 'ar' ? 'صفحة فيسبوك' : 'Facebook page'}
                className="p-2 rounded-sm hover:text-[#1877F2] transition-colors cursor-pointer"
              >
                <FacebookIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              if (currentUser) onOpenProfile();
              else onOpenAuth();
            }}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isOverHero
                ? 'border-white/25 hover:border-[#E2C28B] text-[#F8F7F4]'
                : 'border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B]'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>
              {currentUser ? shortUserName : language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {language === 'ar' ? 'احجز رحلتك' : 'Book Now'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 flex flex-col gap-2 text-sm font-medium ${
            isOverHero
              ? 'bg-[#0B1B2B] border-white/10 text-[#F8F7F4]'
              : 'bg-[#F8F7F4] border-[#E5E1D8] text-[#0B1B2B]'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              if (currentUser) onOpenProfile();
              else onOpenAuth();
            }}
            className="text-start py-2.5 border-b border-current/10 inline-flex items-center gap-2 text-[#B38A4C] font-semibold"
          >
            <User className="w-4 h-4" />
            <span>
              {currentUser
                ? `${language === 'ar' ? 'حسابي:' : 'Account:'} ${currentUser.fullName}`
                : language === 'ar'
                  ? 'تسجيل الدخول / حساب جديد'
                  : 'Sign In / Create Account'}
            </span>
          </button>
          <button type="button" onClick={() => handleLink('destinations')} className="text-start py-2.5 border-b border-current/10">
            {t.navDestinations}
          </button>
          <button type="button" onClick={() => handleLink('offers')} className="text-start py-2.5 border-b border-current/10">
            {t.navPackages}
          </button>
          <button type="button" onClick={() => handleLink('services')} className="text-start py-2.5 border-b border-current/10">
            {t.navServices}
          </button>
          <button type="button" onClick={() => handleLink('contact')} className="text-start py-2.5 border-b border-current/10">
            {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </button>
          <button type="button" onClick={() => handleLink('faq')} className="text-start py-2.5 border-b border-current/10">
            {t.faqTitle}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
            className="text-start py-2.5 border-b border-current/10"
          >
            {t.navAdmin}
          </button>
          <div className="pt-2 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onToggleLanguage();
              }}
              className="text-[#B38A4C] font-semibold"
            >
              {t.navSwitchLang}
            </button>
            <div className="flex items-center gap-3">
              {waHref ? (
                <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              ) : (
                <button type="button" onClick={() => handleLink('contact')} aria-label="WhatsApp" className="p-2 text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </button>
              )}
              {fbHref ? (
                <a href={fbHref} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 text-[#1877F2]">
                  <FacebookIcon className="w-5 h-5" />
                </a>
              ) : (
                <button type="button" onClick={() => handleLink('contact')} aria-label="Facebook" className="p-2 text-[#1877F2]">
                  <FacebookIcon className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
