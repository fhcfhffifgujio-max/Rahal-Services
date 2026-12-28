import { useState } from 'react';
import {
  Globe,
  LogOut,
  Menu,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandMark } from '../BrandMark';
import type { Language, SiteSettings } from '../../types/site';
import { getText } from '../../utils/safeHelpers';

interface AgencyHeaderProps {
  language: Language;
  settings: SiteSettings;
  cartCount: number;
  isAdmin: boolean;
  onToggleLanguage: () => void;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  onLogoutAdmin: () => void;
}

const NAV_ITEMS: ReadonlyArray<{ id: string; ar: string; en: string }> = [
  { id: 'home', ar: 'الرئيسية', en: 'Home' },
  { id: 'tours', ar: 'الرحلات', en: 'Tours' },
  { id: 'custom-trip', ar: 'رحلة مخصصة', en: 'Custom Trip' },
  { id: 'testimonials', ar: 'آراء العملاء', en: 'Reviews' },
  { id: 'faq', ar: 'الأسئلة الشائعة', en: 'FAQ' },
  { id: 'contact', ar: 'تواصل معنا', en: 'Contact' },
];

export function AgencyHeader({
  language,
  settings,
  cartCount,
  isAdmin,
  onToggleLanguage,
  onOpenCart,
  onOpenAdmin,
  onLogoutAdmin,
}: AgencyHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const ar = language === 'ar';
  const brand = getText(settings?.brandName, language, ar ? 'رِحال للسياحة' : 'RIHAL TRAVEL');

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (typeof document === 'undefined') return;
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2.5 text-[#0B1B2B] shrink-0 cursor-pointer text-start"
          aria-label={brand}
        >
          <BrandMark className="w-8 h-8 text-[#0B1B2B] shrink-0" />
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-bold tracking-tight text-[#0B1B2B]">
              {brand}
            </span>
            <span className="block text-[10px] font-medium text-[#946F38] tracking-widest uppercase">
              {ar ? 'RIHAL TRAVEL' : 'TOURISM & CONCIERGE'}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-[#1C252E] hover:text-[#946F38] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ar ? item.ar : item.en}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="h-9 px-2.5 sm:px-3 border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm text-xs font-semibold text-[#0B1B2B] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={ar ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'}
          >
            <Globe className="w-3.5 h-3.5 text-[#946F38]" />
            <span>{ar ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative h-9 px-2.5 sm:px-3.5 bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={ar ? 'فتح سلة الرحلات' : 'Open booking cart'}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{ar ? 'السلة' : 'Cart'}</span>
            <span className="min-w-5 h-5 px-1 rounded-sm bg-[#B38A4C] text-[#0B1B2B] font-mono text-[11px] font-bold tabular-nums inline-flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className={`hidden md:inline-flex h-9 px-3 border rounded-sm text-xs font-semibold items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAdmin
                ? 'bg-[#0F5257] border-[#0F5257] text-white hover:bg-[#0B3F43]'
                : 'border-[#E5E1D8] text-[#0B1B2B] hover:border-[#0B1B2B] bg-[#F8F7F4]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAdmin ? (ar ? 'لوحة الإدارة' : 'Dashboard') : ar ? 'دخول الإدارة' : 'Admin'}</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={onLogoutAdmin}
              className="hidden md:inline-flex h-9 w-9 border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] rounded-sm items-center justify-center transition-colors cursor-pointer"
              aria-label={ar ? 'تسجيل خروج الإدارة' : 'Admin logout'}
              title={ar ? 'تسجيل خروج الإدارة' : 'Admin logout'}
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden h-9 w-9 border border-[#E5E1D8] rounded-sm inline-flex items-center justify-center text-[#0B1B2B] cursor-pointer"
            aria-label={ar ? 'القائمة' : 'Menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E1D8] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="block w-full text-start px-3 py-2.5 text-sm font-medium text-[#1C252E] hover:bg-[#F8F7F4] rounded-sm cursor-pointer"
            >
              {ar ? item.ar : item.en}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E5E1D8] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="flex-1 min-w-[140px] h-10 px-4 bg-[#0F5257] text-white rounded-sm text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdmin ? (ar ? 'لوحة الإدارة' : 'Dashboard') : ar ? 'دخول الإدارة' : 'Admin Login'}</span>
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLogoutAdmin();
                }}
                className="h-10 px-4 border border-[#E5E1D8] text-[#8C2D19] rounded-sm text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{ar ? 'خروج' : 'Logout'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
