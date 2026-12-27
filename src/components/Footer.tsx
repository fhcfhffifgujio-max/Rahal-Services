import { UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl, isValidHttpUrl } from '../hooks/useRihalStore';
import type { ContactSettings, Language } from '../types/travel';
import { BrandMark } from './BrandMark';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

interface FooterProps {
  language: Language;
  contact: ContactSettings;
  onNavigateHome: (sectionId?: string) => void;
  onOpenAdmin: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onToggleLanguage: () => void;
}

export function Footer({
  language,
  contact,
  onNavigateHome,
  onOpenAdmin,
  onOpenPrivacy,
  onOpenTerms,
  onToggleLanguage,
}: FooterProps) {
  const t = UI_TEXT[language];
  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? 'مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL'
      : 'Hello, I would like to inquire about RIHAL TRAVEL tours and services.'
  );
  const fbHref = isValidHttpUrl(contact.facebookUrl) ? contact.facebookUrl.trim() : null;

  return (
    <footer className="bg-[#0B1B2B] text-[#F8F7F4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <BrandMark className="w-8 h-8 text-[#F8F7F4]" />
              <span className="font-editorial text-2xl font-semibold tracking-wider">
                {language === 'ar' ? 'رِحال للسياحة والسفر' : 'RIHAL TRAVEL'}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#F8F7F4]/72 max-w-md">
              {t.footerNotice}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm bg-[#25D366]/15 text-[#7AF0A6] hover:bg-[#25D366]/25 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm bg-white/10 text-[#F8F7F4]/80 hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </button>
              )}

              {fbHref ? (
                <a
                  href={fbHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm bg-[#1877F2]/20 text-[#9CC5FF] hover:bg-[#1877F2]/30 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تابعنا على فيسبوك' : 'Follow on Facebook'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm bg-white/10 text-[#F8F7F4]/80 hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تابعنا على فيسبوك' : 'Follow on Facebook'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#B38A4C]">
              {language === 'ar' ? 'روابط سريعة' : 'Navigation'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F7F4]/80">
              <li>
                <button type="button" onClick={() => onNavigateHome('destinations')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navDestinations}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateHome('offers')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navPackages}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateHome('services')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navServices}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateHome('contact')} className="hover:text-white transition-colors cursor-pointer">
                  {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateHome('faq')} className="hover:text-white transition-colors cursor-pointer">
                  {t.faqTitle}
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenAdmin} className="hover:text-white transition-colors cursor-pointer">
                  {t.adminTitle}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#B38A4C]">
              {language === 'ar' ? 'بيانات التواصل' : 'Contact'}
            </h3>
            <ul className="space-y-2 text-sm text-[#F8F7F4]/80">
              <li dir="ltr" className={language === 'ar' ? 'text-right font-mono tabular-nums' : 'font-mono tabular-nums'}>
                {contact.phone || (language === 'ar' ? 'رقم الهاتف: يتم إضافته من الإعدادات' : 'Phone: configure in Admin')}
              </li>
              <li dir="ltr" className={language === 'ar' ? 'text-right break-all' : 'break-all'}>
                {contact.email || (language === 'ar' ? 'البريد الإلكتروني: يتم إضافته من الإعدادات' : 'Email: configure in Admin')}
              </li>
              <li>
                {contact.address[language] || (language === 'ar' ? 'العنوان: يُحدَّث من لوحة الإدارة' : 'Address: configure in Admin')}
              </li>
              <li>{contact.workingHours[language]}</li>
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-[#F8F7F4]/75 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={onOpenTerms}
                className="text-[#F8F7F4]/75 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </button>
              <button
                type="button"
                onClick={onToggleLanguage}
                className="text-[#B38A4C] hover:text-white transition-colors cursor-pointer"
              >
                {t.navSwitchLang}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8F7F4]/60">
          <p>{t.footerRights}</p>
          <p>RIHAL TRAVEL · {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
