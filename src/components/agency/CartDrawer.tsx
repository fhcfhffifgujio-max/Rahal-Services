import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Language, SiteSettings, TourPackage } from '../../types/site';
import { buildWhatsAppLink, formatPrice, getText } from '../../utils/safeHelpers';
import { SafeImage } from '../SafeImage';
import { WhatsAppIcon } from '../SocialIcons';

export interface HydratedCartItem {
  tourId: string;
  travelers: number;
  tour: TourPackage;
  subtotal: number;
}

interface CartDrawerProps {
  open: boolean;
  language: Language;
  settings: SiteSettings;
  items: HydratedCartItem[];
  total: number;
  onClose: () => void;
  onUpdateTravelers: (tourId: string, travelers: number) => void;
  onRemoveItem: (tourId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  language,
  settings,
  items,
  total,
  onClose,
  onUpdateTravelers,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const ar = language === 'ar';
  const safeItems = Array.isArray(items) ? items : [];
  const symbol = settings?.currencySymbol ?? '$';
  const code = settings?.currencyCode ?? 'USD';
  const formattedTotal = formatPrice(total, symbol, code);
  const brand = getText(settings?.brandName, language, 'RIHAL TRAVEL');

  const buildOrderMessage = (): string => {
    const lines: string[] = [
      ar ? `مرحباً، أرغب في تأكيد حجز الباقات التالية عبر ${brand}:` : `Hello, I would like to book the following tours with ${brand}:`,
      '',
    ];

    for (let i = 0; i < safeItems.length; i += 1) {
      const entry = safeItems[i];
      if (!entry) continue;
      const tourTitle = getText(entry.tour?.title, language);
      const sub = formatPrice(entry.subtotal, symbol, code);
      lines.push(
        ar
          ? `${i + 1}. ${tourTitle} — ${entry.travelers} أفراد — ${sub}`
          : `${i + 1}. ${tourTitle} — ${entry.travelers} travelers — ${sub}`
      );
    }

    lines.push('');
    lines.push(ar ? `الإجمالي التقديري: ${formattedTotal}` : `Estimated Grand Total: ${formattedTotal}`);
    if (customerName.trim()) {
      lines.push(ar ? `الاسم: ${customerName.trim()}` : `Name: ${customerName.trim()}`);
    }
    if (customerPhone.trim()) {
      lines.push(ar ? `الهاتف: ${customerPhone.trim()}` : `Phone: ${customerPhone.trim()}`);
    }
    if (notes.trim()) {
      lines.push(ar ? `ملاحظات: ${notes.trim()}` : `Notes: ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const waHref = buildWhatsAppLink(settings?.whatsappNumber ?? '', buildOrderMessage());

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1B2B]/65 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={ar ? 'سلة الرحلات' : 'Booking Cart'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-s border-[#E5E1D8]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E1D8] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#946F38]" />
            <h2 className="text-lg font-bold text-[#0B1B2B]">
              {ar ? 'سلة الحجوزات' : 'Booking Cart'}
            </h2>
            <span className="text-xs font-mono font-semibold text-[#5A6570] tabular-nums">
              ({safeItems.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ar ? 'إغلاق السلة' : 'Close cart'}
            className="w-9 h-9 border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {safeItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#E5E1D8]" strokeWidth={1.4} />
              <p className="text-sm font-semibold text-[#0B1B2B]">
                {ar ? 'سلة الرحلات فارغة حالياً' : 'Your booking cart is empty'}
              </p>
              <p className="text-xs text-[#5A6570]">
                {ar
                  ? 'أضف رحلة أو أكثر لحساب التكلفة وإرسال طلب الحجز دفعة واحدة عبر واتساب.'
                  : 'Add one or more tours to calculate your total and send a single WhatsApp inquiry.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-5 bg-[#0B1B2B] text-white text-xs font-semibold rounded-sm cursor-pointer"
              >
                {ar ? 'تصفح الرحلات' : 'Browse Tours'}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {safeItems.map((entry) => {
                  const title = getText(entry.tour?.title, language);
                  const unitFormatted = formatPrice(entry.tour?.price ?? 0, symbol, code);
                  const subFormatted = formatPrice(entry.subtotal, symbol, code);
                  return (
                    <div
                      key={entry.tourId}
                      className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm flex gap-3"
                    >
                      <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0 bg-[#0B1B2B]">
                        <SafeImage
                          src={entry.tour?.image ?? ''}
                          alt={title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#0B1B2B] leading-snug line-clamp-2">
                            {title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.tourId)}
                            aria-label={ar ? 'حذف من السلة' : 'Remove item'}
                            className="p-1 text-[#8C2D19] hover:bg-white rounded-sm shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[11px] text-[#5A6570] tabular-nums">
                          {unitFormatted} / {ar ? 'للفرد' : 'person'}
                        </p>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center bg-white border border-[#E5E1D8] rounded-sm">
                            <button
                              type="button"
                              onClick={() => onUpdateTravelers(entry.tourId, Math.max(1, entry.travelers - 1))}
                              className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F1EFEA] cursor-pointer"
                              aria-label={ar ? 'تقليل الأفراد' : 'Decrease travelers'}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold font-mono tabular-nums">
                              {entry.travelers}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateTravelers(entry.tourId, Math.min(30, entry.travelers + 1))}
                              className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F1EFEA] cursor-pointer"
                              aria-label={ar ? 'زيادة الأفراد' : 'Increase travelers'}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#0B1B2B] font-mono tabular-nums">
                            {subFormatted}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Optional client info attached to WhatsApp message */}
              <div className="pt-4 border-t border-[#E5E1D8] space-y-3">
                <h4 className="text-xs font-bold text-[#0B1B2B]">
                  {ar ? 'بيانات إضافية لرسالة الحجز (اختياري)' : 'Optional details for WhatsApp request'}
                </h4>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={ar ? 'الاسم الكامل' : 'Full name'}
                  className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs outline-none focus:border-[#B38A4C]"
                />
                <input
                  type="tel"
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={ar ? 'رقم التواصل' : 'Phone number'}
                  className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs outline-none focus:border-[#B38A4C]"
                />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={ar ? 'موعد السفر المفضل أو ملاحظات خاصة...' : 'Preferred dates or special requests...'}
                  className="w-full p-2.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs outline-none focus:border-[#B38A4C]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {safeItems.length > 0 && (
          <div className="p-5 bg-[#F8F7F4] border-t border-[#E5E1D8] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#5A6570]">
                {ar ? 'الإجمالي التقديري' : 'Estimated Total'}
              </span>
              <span className="text-xl font-bold text-[#0B1B2B] font-mono tabular-nums">
                {formattedTotal}
              </span>
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 bg-[#1F8A55] hover:bg-[#176E43] text-white text-sm font-bold rounded-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{ar ? 'إرسال طلب الحجز عبر واتساب' : 'Send Booking via WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={onClearCart}
              className="w-full h-9 text-xs font-semibold text-[#8C2D19] hover:underline cursor-pointer"
            >
              {ar ? 'إفراغ السلة' : 'Clear Cart'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
