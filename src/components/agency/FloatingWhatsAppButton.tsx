import { WhatsAppIcon } from '../SocialIcons';
import type { Language, SiteSettings } from '../../types/site';
import { buildWhatsAppLink, getText } from '../../utils/safeHelpers';

interface FloatingWhatsAppButtonProps {
  language: Language;
  settings: SiteSettings;
}

export function FloatingWhatsAppButton({ language, settings }: FloatingWhatsAppButtonProps) {
  const ar = language === 'ar';
  const brand = getText(settings?.brandName, language, 'RIHAL TRAVEL');
  const message = ar
    ? `مرحباً، أريد الاستفسار عن رحلات وخدمات ${brand}`
    : `Hello, I would like to inquire about tours and services from ${brand}`;
  const href = buildWhatsAppLink(settings?.whatsappNumber ?? '', message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ar ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      title={ar ? 'تواصل مباشر عبر واتساب' : 'Chat directly on WhatsApp'}
      className="fixed bottom-5 end-5 z-40 h-14 px-4 sm:px-5 rounded-full bg-[#1F8A55] hover:bg-[#176E43] text-white shadow-lg flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">
        {ar ? 'واتساب مباشر' : 'WhatsApp'}
      </span>
    </a>
  );
}
