import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useRihal } from '../context/RihalContext';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  const { state } = useRihal();
  const { language, contact } = state;
  const [noticeOpen, setNoticeOpen] = useState(false);

  const welcomeMsg =
    language === 'ar'
      ? 'مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL'
      : 'Hello, I would like to inquire about RIHAL TRAVEL tours and services.';

  const waHref = buildWhatsappUrl(contact.whatsapp, welcomeMsg);
  const posClass = language === 'ar' ? 'left-4 sm:left-6' : 'right-4 sm:right-6';

  return (
    <div className={`fixed bottom-4 sm:bottom-6 ${posClass} z-40 flex flex-col items-end gap-2.5`}>
      {noticeOpen && !waHref && (
        <div
          role="dialog"
          aria-label={language === 'ar' ? 'إعداد رقم واتساب' : 'WhatsApp configuration'}
          className="w-72 sm:w-80 bg-white border border-[#E5E1D8] shadow-xl rounded-sm p-4 text-start space-y-3"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'رقم واتساب الرسمي غير مضاف بعد' : 'Official WhatsApp Not Set Yet'}
            </p>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Close"
              className="text-[#5A6570] hover:text-[#0B1B2B] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[#5A6570]">
            {language === 'ar'
              ? 'لحماية العملاء ومنع استخدام أرقام وهمية، يمكنك فتح صفحة الحجز أو إضافة رقم واتساب الرسمي من إعدادات الموقع.'
              : 'No placeholder phone number is used. Open the booking page or add your official WhatsApp number in Admin Settings.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/booking"
              onClick={() => setNoticeOpen(false)}
              className="px-3 py-1.5 text-xs font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm"
            >
              {language === 'ar' ? 'صفحة الحجز' : 'Booking Page'}
            </Link>
            <Link
              to="/admin?tab=contact"
              onClick={() => setNoticeOpen(false)}
              className="px-3 py-1.5 text-xs font-medium border border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B] rounded-sm"
            >
              {language === 'ar' ? 'إعداد الرقم' : 'Set Number'}
            </Link>
          </div>
        </div>
      )}

      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={language === 'ar' ? 'تواصل معنا عبر واتساب' : 'Chat with us on WhatsApp'}
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_-6px_rgba(11,27,43,0.4)] flex items-center justify-center transition-transform duration-150 hover:scale-105"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setNoticeOpen((prev) => !prev)}
          aria-label={language === 'ar' ? 'زر واتساب الرسمي' : 'Official WhatsApp contact'}
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_-6px_rgba(11,27,43,0.4)] flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>
      )}
    </div>
  );
}
