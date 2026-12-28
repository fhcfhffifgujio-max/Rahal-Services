import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, User, X } from 'lucide-react';
import { useRihal } from '../context/RihalContext';
import { UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl, isValidHttpUrl } from '../hooks/useRihalStore';
import { BrandMark } from './BrandMark';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

export function Header() {
  const { state, currentUser, toggleLanguage } = useRihal();
  const { language, contact } = state;
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = UI_TEXT[language];
  const isHome = location.pathname === '/';

  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? 'مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL'
      : 'Hello, I would like to inquire about RIHAL TRAVEL tours and services.'
  );
  const fbHref = isValidHttpUrl(contact.facebookUrl) ? contact.facebookUrl.trim() : null;
  const shortUserName = currentUser ? currentUser.fullName.split(' ')[0] : '';

  const navItems = [
    { to: '/about', label: language === 'ar' ? 'من نحن' : 'About' },
    { to: '/destinations', label: t.navDestinations },
    { to: '/trips', label: language === 'ar' ? 'الرحلات' : 'Trips' },
    { to: '/offers', label: language === 'ar' ? 'العروض' : 'Offers' },
    { to: '/services', label: t.navServices },
    { to: '/contact', label: language === 'ar' ? 'تواصل معنا' : 'Contact' },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        isHome
          ? 'bg-[#0B1B2B]/94 backdrop-blur-md border-white/10 text-[#F8F7F4]'
          : 'bg-[#F8F7F4]/96 backdrop-blur-md border-[#E5E1D8] text-[#0B1B2B]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={closeMobile}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap shrink-0"
        >
          <BrandMark className="w-7 h-7 shrink-0" />
          <span className={language === 'en' ? 'font-editorial text-2xl font-semibold tracking-wider' : ''}>
            {t.brandName}
          </span>
        </Link>

        {/* Zone 2: Real URL Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#B38A4C] font-semibold' : 'hover:text-[#B38A4C]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={toggleLanguage}
            className="hover:text-[#B38A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={language === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
          >
            {t.navSwitchLang}
          </button>
        </nav>

        {/* Zone 3: Social icons + Auth + Booking CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex items-center gap-1 pe-1">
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
              <Link
                to="/contact"
                aria-label="WhatsApp"
                className="p-2 rounded-sm hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </Link>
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
              <Link
                to="/contact"
                aria-label="Facebook"
                className="p-2 rounded-sm hover:text-[#1877F2] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </Link>
            )}
          </div>

          <Link
            to={currentUser ? '/account' : '/login'}
            onClick={closeMobile}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
              isHome
                ? 'border-white/25 hover:border-[#E2C28B] text-[#F8F7F4]'
                : 'border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B]'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>{currentUser ? shortUserName : language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</span>
          </Link>

          <Link
            to="/booking"
            onClick={closeMobile}
            className="px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {language === 'ar' ? 'احجز الآن' : 'Book Now'}
          </Link>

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
          className={`lg:hidden border-t px-4 py-4 flex flex-col gap-1.5 text-sm font-medium ${
            isHome
              ? 'bg-[#0B1B2B] border-white/10 text-[#F8F7F4]'
              : 'bg-[#F8F7F4] border-[#E5E1D8] text-[#0B1B2B]'
          }`}
        >
          <Link
            to={currentUser ? '/account' : '/login'}
            onClick={closeMobile}
            className="py-2.5 border-b border-current/10 inline-flex items-center gap-2 text-[#B38A4C] font-semibold"
          >
            <User className="w-4 h-4" />
            <span>
              {currentUser
                ? `${language === 'ar' ? 'حسابي:' : 'Account:'} ${currentUser.fullName}`
                : language === 'ar'
                  ? 'تسجيل الدخول / حساب جديد'
                  : 'Sign In / Create Account'}
            </span>
          </Link>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMobile}
              className={({ isActive }) =>
                `py-2.5 border-b border-current/10 ${isActive ? 'text-[#B38A4C]' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/faq" onClick={closeMobile} className="py-2.5 border-b border-current/10">
            {t.faqTitle}
          </NavLink>
          <NavLink to="/admin" onClick={closeMobile} className="py-2.5 border-b border-current/10">
            {t.navAdmin}
          </NavLink>
          <div className="pt-2 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                closeMobile();
                toggleLanguage();
              }}
              className="text-[#B38A4C] font-semibold cursor-pointer"
            >
              {t.navSwitchLang}
            </button>
            <div className="flex items-center gap-3">
              {waHref ? (
                <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              ) : (
                <Link to="/contact" onClick={closeMobile} aria-label="WhatsApp" className="p-2 text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                </Link>
              )}
              {fbHref ? (
                <a href={fbHref} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 text-[#1877F2]">
                  <FacebookIcon className="w-5 h-5" />
                </a>
              ) : (
                <Link to="/contact" onClick={closeMobile} aria-label="Facebook" className="p-2 text-[#1877F2]">
                  <FacebookIcon className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
