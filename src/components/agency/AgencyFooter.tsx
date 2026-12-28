import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../BrandMark';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../SocialIcons';
import type { Language, SiteSettings } from '../../types/site';
import { buildWhatsAppLink, getText, isValidHttpUrl } from '../../utils/safeHelpers';

interface AgencyFooterProps {
  language: Language;
  settings: SiteSettings;
  onOpenAdmin: () => void;
}

export function AgencyFooter({ language, settings, onOpenAdmin }: AgencyFooterProps) {
  const ar = language === 'ar';
  const brand = getText(settings?.brandName, language, 'RIHAL TRAVEL');
  const tagline = getText(settings?.tagline, language);
  const year = new Date().getFullYear();

  const waHref = buildWhatsAppLink(
    settings?.whatsappNumber ?? '',
    ar ? `مرحباً، أريد التواصل مع ${brand}` : `Hello, I would like to reach ${brand}`
  );
  const fbValid = isValidHttpUrl(settings?.facebookUrl ?? '');
  const igValid = isValidHttpUrl(settings?.instagramUrl ?? '');

  return (
    <footer id="contact" className="bg-[#0B1B2B] text-[#F8F7F4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <BrandMark className="w-9 h-9 text-white shrink-0" />
            <div>
              <p className="text-base font-bold text-white">{brand}</p>
              <p className="text-[10px] tracking-[0.2em] text-[#E2C28B] uppercase">RIHAL TRAVEL</p>
            </div>
          </div>
          {tagline && <p className="text-sm text-[#F8F7F4]/75 leading-relaxed max-w-sm">{tagline}</p>}

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="h-10 px-3.5 bg-[#1F8A55] hover:bg-[#176E43] text-white rounded-sm inline-flex items-center gap-2 text-xs font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{ar ? 'واتساب' : 'WhatsApp'}</span>
            </a>

            {fbValid ? (
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-10 w-10 bg-white/10 hover:bg-[#B38A4C] hover:text-[#0B1B2B] rounded-sm inline-flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenAdmin}
                title={ar ? 'أضف رابط فيسبوك من لوحة الإدارة' : 'Add Facebook URL in Admin Settings'}
                aria-label={ar ? 'إعداد رابط فيسبوك' : 'Configure Facebook URL'}
                className="h-10 w-10 bg-white/10 hover:bg-white/20 text-[#F8F7F4]/70 rounded-sm inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <FacebookIcon className="w-4 h-4" />
              </button>
            )}

            {igValid ? (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-10 w-10 bg-white/10 hover:bg-[#B38A4C] hover:text-[#0B1B2B] rounded-sm inline-flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenAdmin}
                title={ar ? 'أضف رابط إنستغرام من لوحة الإدارة' : 'Add Instagram URL in Admin Settings'}
                aria-label={ar ? 'إعداد رابط إنستغرام' : 'Configure Instagram URL'}
                className="h-10 w-10 bg-white/10 hover:bg-white/20 text-[#F8F7F4]/70 rounded-sm inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-sm font-bold text-[#E2C28B]">
            {ar ? 'روابط سريعة' : 'Quick Links'}
          </h3>
          <ul className="space-y-2 text-sm text-[#F8F7F4]/80">
            <li>
              <a href="#home" className="hover:text-[#E2C28B] transition-colors">
                {ar ? 'الرئيسية' : 'Home'}
              </a>
            </li>
            <li>
              <a href="#tours" className="hover:text-[#E2C28B] transition-colors">
                {ar ? 'الرحلات والباقات' : 'Tours & Packages'}
              </a>
            </li>
            <li>
              <a href="#custom-trip" className="hover:text-[#E2C28B] transition-colors">
                {ar ? 'اطلب رحلة مخصصة' : 'Custom Trip'}
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-[#E2C28B] transition-colors">
                {ar ? 'آراء العملاء' : 'Reviews'}
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#E2C28B] transition-colors">
                {ar ? 'الأسئلة الشائعة' : 'FAQ'}
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-sm font-bold text-[#E2C28B]">
            {ar ? 'بيانات التواصل' : 'Contact Information'}
          </h3>
          <ul className="space-y-3 text-sm text-[#F8F7F4]/85">
            {settings?.email && (
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B38A4C] shrink-0" />
                <a href={`mailto:${settings.email}`} dir="ltr" className="hover:text-[#E2C28B]">
                  {settings.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#B38A4C] shrink-0" />
              {settings?.phone?.trim() ? (
                <a href={`tel:${settings.phone}`} dir="ltr" className="hover:text-[#E2C28B]">
                  {settings.phone}
                </a>
              ) : (
                <span className="text-[#F8F7F4]/60 text-xs">
                  {ar ? 'أضف رقم الهاتف من لوحة الإدارة' : 'Configure phone number in Admin Settings'}
                </span>
              )}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B38A4C] shrink-0 mt-0.5" />
              <span>{getText(settings?.address, language)}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#B38A4C] shrink-0" />
              <span>{getText(settings?.workingHours, language)}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F7F4]/65">
          <p className="tabular-nums">
            © {year} {brand}. {ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 hover:text-[#E2C28B] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{ar ? 'لوحة إدارة الموقع' : 'Admin Dashboard'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
