import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Edit3,
  Mail,
  MessageCircle,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { IMAGE_OPTIONS, RIHAL_IMAGES } from '../data/assets';
import { BOOKING_STATUS_LABELS, CATEGORY_LABELS, UI_TEXT } from '../data/i18n';
import { buildWhatsappUrl } from '../hooks/useRihalStore';
import type {
  BookingRequest,
  BookingStatus,
  ContactMessage,
  ContactSettings,
  HomepageContent,
  Language,
  Offer,
  Trip,
  TripCategory,
} from '../types/travel';
import { SafeImage } from './SafeImage';

type AdminTab = 'overview' | 'trips' | 'bookings' | 'messages' | 'clients' | 'offers' | 'contact' | 'homepage';

interface AdminDashboardProps {
  language: Language;
  trips: Trip[];
  offers: Offer[];
  bookings: BookingRequest[];
  messages: ContactMessage[];
  accountsCount: number;
  contact: ContactSettings;
  homepage: HomepageContent;
  initialTab?: AdminTab;
  onBack: () => void;
  onUpsertTrip: (trip: Trip) => void;
  onDeleteTrip: (id: string) => void;
  onUpdateBookingStatus: (id: string, status: BookingStatus, note?: string) => void;
  onDeleteBooking: (id: string) => void;
  onMarkMessageRead: (id: string, read: boolean) => void;
  onDeleteMessage: (id: string) => void;
  onUpsertOffer: (offer: Offer) => void;
  onDeleteOffer: (id: string) => void;
  onUpdateContact: (contact: ContactSettings) => void;
  onUpdateHomepage: (homepage: HomepageContent) => void;
  onResetAll: () => void;
  onToggleLanguage: () => void;
}

const BOOKING_STATUSES: BookingStatus[] = ['new', 'contacted', 'quoted', 'confirmed', 'cancelled'];

function createEmptyTrip(): Trip {
  const id = `trip-${Date.now()}`;
  return {
    id,
    slug: id,
    title: { ar: '', en: '' },
    destination: { ar: '', en: '' },
    country: { ar: '', en: '' },
    summary: { ar: '', en: '' },
    description: { ar: '', en: '' },
    categories: ['international'],
    styles: ['family'],
    duration: { ar: '5 أيام / 4 ليالٍ', en: '5 Days / 4 Nights' },
    nights: 4,
    priceLabel: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
    heroImage: RIHAL_IMAGES.heroCoast,
    gallery: [RIHAL_IMAGES.heroCoast],
    featured: false,
    isDemo: true,
    hotelDetails: { ar: 'فندق مختار حسب الفئة المطلوبة', en: 'Curated hotel tier matched to request' },
    transportDetails: { ar: 'استقبال وتوصيل من وإلى المطار', en: 'Airport transfers coordinated on request' },
    included: { ar: ['الإقامة الفندقية'], en: ['Hotel accommodation'] },
    excluded: { ar: ['تذاكر الطيران الدولية'], en: ['International airfare'] },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول والتسكين', en: 'Arrival & Check-in' },
        description: { ar: 'الاستقبال والانتقال إلى الفندق.', en: 'Airport greeting and hotel check-in.' },
      },
    ],
    cancellationPolicy: {
      ar: 'تطبق شروط الفندق وشركة الطيران وتوضح مكتوبة قبل التأكيد.',
      en: 'Supplier terms are confirmed in writing prior to booking.',
    },
  };
}

export function AdminDashboard({
  language,
  trips,
  offers,
  bookings,
  messages,
  accountsCount,
  contact,
  homepage,
  initialTab = 'overview',
  onBack,
  onUpsertTrip,
  onDeleteTrip,
  onUpdateBookingStatus,
  onDeleteBooking,
  onMarkMessageRead,
  onDeleteMessage,
  onUpsertOffer,
  onDeleteOffer,
  onUpdateContact,
  onUpdateHomepage,
  onResetAll,
  onToggleLanguage,
}: AdminDashboardProps) {
  const t = UI_TEXT[language];
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;

  const [tab, setTab] = useState<AdminTab>(initialTab);
  const [bookingFilter, setBookingFilter] = useState<BookingStatus | 'all'>('all');
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [contactDraft, setContactDraft] = useState<ContactSettings>(contact);
  const [homepageDraft, setHomepageDraft] = useState<HomepageContent>(homepage);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const flashSaved = (msgAr: string, msgEn: string) => {
    setSavedBanner(language === 'ar' ? msgAr : msgEn);
    window.setTimeout(() => setSavedBanner(null), 2600);
  };

  const filteredBookings = useMemo(
    () => (bookingFilter === 'all' ? bookings : bookings.filter((b) => b.status === bookingFilter)),
    [bookings, bookingFilter]
  );

  const clients = useMemo(() => {
    const map = new Map<
      string,
      { name: string; email: string; phone: string; count: number; lastDestination: string; lastDate: string }
    >();
    for (const bk of bookings) {
      const key = bk.email.toLowerCase() || bk.phone;
      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          name: bk.customerName,
          email: bk.email,
          phone: bk.phone,
          count: 1,
          lastDestination: bk.destination,
          lastDate: bk.createdAt,
        });
      } else {
        existing.count += 1;
      }
    }
    return Array.from(map.values());
  }, [bookings]);

  const unreadMessagesCount = useMemo(() => messages.filter((m) => !m.read).length, [messages]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ trips, offers, bookings, messages, contact, homepage }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rihal-travel-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: Array<{ key: AdminTab; ar: string; en: string; count?: number }> = [
    { key: 'overview', ar: 'نظرة عامة', en: 'Overview' },
    { key: 'trips', ar: 'الرحلات والوجهات', en: 'Trips & Destinations' },
    { key: 'bookings', ar: 'طلبات الحجز', en: 'Booking Inquiries' },
    { key: 'messages', ar: 'رسائل التواصل', en: 'Messages', count: unreadMessagesCount || undefined },
    { key: 'clients', ar: 'العملاء', en: 'Clients' },
    { key: 'offers', ar: 'العروض', en: 'Offers' },
    { key: 'contact', ar: 'بيانات التواصل', en: 'Contact Details' },
    { key: 'homepage', ar: 'محتوى الرئيسية', en: 'Homepage Content' },
  ];

  const handleSaveTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTrip) return;
    if (!editingTrip.title.ar.trim() && !editingTrip.title.en.trim()) return;
    const slug =
      editingTrip.slug.trim() ||
      (editingTrip.title.en || editingTrip.id)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    onUpsertTrip({
      ...editingTrip,
      slug,
      title: {
        ar: editingTrip.title.ar.trim() || editingTrip.title.en.trim(),
        en: editingTrip.title.en.trim() || editingTrip.title.ar.trim(),
      },
      gallery: [editingTrip.heroImage],
    });
    setEditingTrip(null);
    flashSaved('تم حفظ بيانات الرحلة محلياً.', 'Trip saved locally.');
  };

  const handleSaveOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOffer) return;
    onUpsertOffer(editingOffer);
    setEditingOffer(null);
    flashSaved('تم حفظ العرض محلياً.', 'Offer saved locally.');
  };

  return (
    <div className="min-h-[82vh] bg-[#F1EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6570] hover:text-[#0B1B2B] mb-1 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{t.backToHome}</span>
            </button>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1B2B]">
              {t.adminTitle}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-[#E5E1D8] rounded-sm hover:border-[#0B1B2B] cursor-pointer"
            >
              {t.navSwitchLang}
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-[#E5E1D8] rounded-sm hover:border-[#0B1B2B] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تصدير نسخة احتياطية' : 'Export JSON'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onResetAll();
                flashSaved('تمت إعادة تعيين البيانات التجريبية.', 'Sample data reset.');
              }}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-[#E5E1D8] rounded-sm hover:border-[#8C2D19] text-[#8C2D19] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {/* Honest local preview security banner */}
        <div className="bg-[#0B1B2B] text-[#F8F7F4] rounded-sm p-4 sm:p-5 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#E2C28B] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#F8F7F4]/90">{t.adminLocalNotice}</p>
        </div>

        {savedBanner && (
          <div className="bg-[#0F5257] text-white text-sm font-medium px-4 py-2.5 rounded-sm">
            {savedBanner}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-[#E5E1D8] rounded-sm p-2 flex lg:flex-col overflow-x-auto gap-1">
            {tabs.map((item) => {
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`flex items-center justify-between gap-2 text-start px-3.5 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'bg-[#0B1B2B] text-white' : 'text-[#1C252E] hover:bg-[#F1EFEA]'
                  }`}
                >
                  <span>{language === 'ar' ? item.ar : item.en}</span>
                  {item.count ? (
                    <span className="font-mono text-[11px] tabular-nums opacity-90">({item.count})</span>
                  ) : null}
                </button>
              );
            })}
          </aside>

          {/* Main panel */}
          <main className="lg:col-span-9 bg-white border border-[#E5E1D8] rounded-sm p-5 sm:p-7">
            {/* Overview */}
            {tab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
                    <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'إجمالي البرامج' : 'Total Trips'}</p>
                    <p className="text-2xl font-semibold text-[#0B1B2B] tabular-nums mt-1">{trips.length}</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
                    <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'طلبات الحجز' : 'Inquiries'}</p>
                    <p className="text-2xl font-semibold text-[#0B1B2B] tabular-nums mt-1">{bookings.length}</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
                    <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'رسائل غير مقروءة' : 'Unread Messages'}</p>
                    <p className="text-2xl font-semibold text-[#0F5257] tabular-nums mt-1">{unreadMessagesCount}</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
                    <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'العملاء المسجلون' : 'Clients'}</p>
                    <p className="text-2xl font-semibold text-[#0B1B2B] tabular-nums mt-1">{clients.length}</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
                    <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'الحسابات المسجلة' : 'Accounts'}</p>
                    <p className="text-2xl font-semibold text-[#0B1B2B] tabular-nums mt-1">{accountsCount}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-lg font-semibold text-[#0B1B2B]">
                    {language === 'ar' ? 'أحدث طلبات الحجز المبدئي' : 'Latest Preliminary Inquiries'}
                  </h2>
                  {bookings.length === 0 ? (
                    <p className="text-sm text-[#5A6570] py-6 border-t border-[#E5E1D8]">
                      {language === 'ar'
                        ? 'لا توجد طلبات حجز مسجلة بعد. أي طلب يُرسل من نموذج الحجز سيظهر هنا فوراً.'
                        : 'No booking inquiries recorded yet. Requests submitted via the booking form appear here.'}
                    </p>
                  ) : (
                    <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                      {bookings.slice(0, 5).map((bk) => (
                        <div key={bk.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
                          <div>
                            <span className="font-mono text-xs text-[#946F38] me-2 tabular-nums">{bk.referenceCode}</span>
                            <span className="font-semibold text-[#0B1B2B]">{bk.customerName}</span>
                            <span className="text-[#5A6570]"> · {bk.destination}</span>
                          </div>
                          <span className="text-xs text-[#0F5257] font-medium">
                            {BOOKING_STATUS_LABELS[bk.status][language]}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Trips CRUD */}
            {tab === 'trips' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-[#0B1B2B]">
                    {language === 'ar' ? 'إدارة الرحلات والوجهات' : 'Manage Trips & Destinations'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingTrip(createEmptyTrip())}
                    className="px-4 py-2 text-xs font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'إضافة رحلة جديدة' : 'Add Trip'}</span>
                  </button>
                </div>

                {editingTrip && (
                  <form onSubmit={handleSaveTrip} className="p-5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'}</label>
                        <input
                          required
                          value={editingTrip.title.ar}
                          onChange={(e) => setEditingTrip({ ...editingTrip, title: { ...editingTrip.title, ar: e.target.value } })}
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'}</label>
                        <input
                          value={editingTrip.title.en}
                          onChange={(e) => setEditingTrip({ ...editingTrip, title: { ...editingTrip.title, en: e.target.value } })}
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'الوجهة (عربي)' : 'Destination (Arabic)'}</label>
                        <input
                          value={editingTrip.destination.ar}
                          onChange={(e) =>
                            setEditingTrip({ ...editingTrip, destination: { ...editingTrip.destination, ar: e.target.value } })
                          }
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'الوجهة (إنجليزي)' : 'Destination (English)'}</label>
                        <input
                          value={editingTrip.destination.en}
                          onChange={(e) =>
                            setEditingTrip({ ...editingTrip, destination: { ...editingTrip.destination, en: e.target.value } })
                          }
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'القسم الرئيسي' : 'Primary Category'}</label>
                        <select
                          value={editingTrip.categories[0] ?? 'international'}
                          onChange={(e) => setEditingTrip({ ...editingTrip, categories: [e.target.value as TripCategory] })}
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        >
                          {(Object.keys(CATEGORY_LABELS) as Array<TripCategory | 'all' | 'custom'>)
                            .filter((k) => k !== 'all' && k !== 'custom')
                            .map((cat) => (
                              <option key={cat} value={cat}>
                                {CATEGORY_LABELS[cat][language]}
                              </option>
                            ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'الصورة' : 'Photo'}</label>
                        <select
                          value={editingTrip.heroImage}
                          onChange={(e) => setEditingTrip({ ...editingTrip, heroImage: e.target.value })}
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        >
                          {IMAGE_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.src}>
                              {language === 'ar' ? opt.labelAr : opt.labelEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'المدة (عربي)' : 'Duration (Arabic)'}</label>
                        <input
                          value={editingTrip.duration.ar}
                          onChange={(e) => setEditingTrip({ ...editingTrip, duration: { ...editingTrip.duration, ar: e.target.value } })}
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'السعر (اتركه فارغاً لطلب عرض سعر)' : 'Numeric Price (optional)'}</label>
                        <input
                          type="number"
                          min={0}
                          value={editingTrip.numericPrice ?? ''}
                          onChange={(e) =>
                            setEditingTrip({
                              ...editingTrip,
                              numericPrice: e.target.value ? Number(e.target.value) : undefined,
                              currency: e.target.value ? editingTrip.currency || 'USD' : undefined,
                            })
                          }
                          className="w-full h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm tabular-nums"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'وصف مختصر (عربي)' : 'Summary (Arabic)'}</label>
                      <textarea
                        rows={2}
                        value={editingTrip.summary.ar}
                        onChange={(e) => setEditingTrip({ ...editingTrip, summary: { ...editingTrip.summary, ar: e.target.value } })}
                        className="w-full p-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                      />
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingTrip.featured}
                        onChange={(e) => setEditingTrip({ ...editingTrip, featured: e.target.checked })}
                      />
                      <span>{language === 'ar' ? 'عرض ضمن الوجهات المميزة بالرئيسية' : 'Feature on homepage'}</span>
                    </label>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2 text-xs font-semibold bg-[#0B1B2B] text-white rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{language === 'ar' ? 'حفظ' : 'Save'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingTrip(null)}
                        className="px-5 py-2 text-xs font-medium border border-[#E5E1D8] bg-white rounded-sm cursor-pointer"
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                  {trips.map((trip) => (
                    <div key={trip.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-20 h-14 rounded-sm overflow-hidden shrink-0 bg-[#E5E1D8]">
                          <SafeImage src={trip.heroImage} alt={trip.title[language]} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#0B1B2B] truncate">{trip.title[language]}</h3>
                          <p className="text-xs text-[#5A6570]">
                            {trip.destination[language]} · {trip.duration[language]}
                            {trip.featured ? (language === 'ar' ? ' · مميز' : ' · Featured') : ''}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingTrip(trip)}
                          className="p-2 border border-[#E5E1D8] rounded-sm hover:border-[#0B1B2B] cursor-pointer"
                          aria-label="Edit trip"
                        >
                          <Edit3 className="w-4 h-4 text-[#0B1B2B]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTrip(trip.id)}
                          className="p-2 border border-[#E5E1D8] rounded-sm hover:border-[#8C2D19] cursor-pointer"
                          aria-label="Delete trip"
                        >
                          <Trash2 className="w-4 h-4 text-[#8C2D19]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bookings */}
            {tab === 'bookings' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-[#0B1B2B]">
                    {language === 'ar' ? 'إدارة طلبات الحجز المبدئي' : 'Booking Inquiries'}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', ...BOOKING_STATUSES] as Array<BookingStatus | 'all'>).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setBookingFilter(st)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer ${
                          bookingFilter === st
                            ? 'bg-[#0B1B2B] text-white'
                            : 'bg-[#F8F7F4] border border-[#E5E1D8] text-[#1C252E]'
                        }`}
                      >
                        {st === 'all' ? (language === 'ar' ? 'الكل' : 'All') : BOOKING_STATUS_LABELS[st][language]}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredBookings.length === 0 ? (
                  <p className="text-sm text-[#5A6570] py-8 text-center border-y border-[#E5E1D8]">
                    {language === 'ar' ? 'لا توجد طلبات ضمن هذه الحالة.' : 'No inquiries in this status.'}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {filteredBookings.map((bk) => (
                      <div key={bk.id} className="p-4 sm:p-5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="text-xs font-mono text-[#946F38] tabular-nums">
                              {bk.referenceCode} · {bk.travelDate}
                            </p>
                            <h3 className="text-base font-semibold text-[#0B1B2B]">{bk.customerName}</h3>
                            <p className="text-xs text-[#5A6570]">
                              {bk.destination} · {bk.adults} {language === 'ar' ? 'بالغين' : 'adults'} / {bk.children}{' '}
                              {language === 'ar' ? 'أطفال' : 'children'}
                            </p>
                            <p className="text-xs text-[#1C252E]" dir="ltr">
                              {bk.phone} · {bk.email}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={bk.status}
                              onChange={(e) => onUpdateBookingStatus(bk.id, e.target.value as BookingStatus)}
                              className="h-9 px-2.5 text-xs bg-white border border-[#E5E1D8] rounded-sm"
                            >
                              {BOOKING_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {BOOKING_STATUS_LABELS[st][language]}
                                </option>
                              ))}
                            </select>
                            {(() => {
                              const clientWa = buildWhatsappUrl(
                                bk.phone,
                                language === 'ar'
                                  ? `مرحباً ${bk.customerName}، نتواصل معك من رِحال بخصوص طلبك رقم ${bk.referenceCode}`
                                  : `Hello ${bk.customerName}, following up from RIHAL TRAVEL regarding ${bk.referenceCode}`
                              );
                              return clientWa ? (
                                <a
                                  href={clientWa}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-[#0F5257] text-white rounded-sm"
                                  aria-label="WhatsApp client"
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </a>
                              ) : null;
                            })()}
                            <button
                              type="button"
                              onClick={() => onDeleteBooking(bk.id)}
                              className="p-2 bg-white border border-[#E5E1D8] text-[#8C2D19] rounded-sm cursor-pointer"
                              aria-label="Delete inquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {bk.additionalServices.length > 0 && (
                          <p className="text-xs text-[#0F5257]">
                            {bk.additionalServices.join(' · ')}
                          </p>
                        )}
                        {bk.notes && <p className="text-xs text-[#5A6570]">{bk.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Contact Messages */}
            {tab === 'messages' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-[#0B1B2B]">
                    {language === 'ar' ? 'رسائل نموذج التواصل' : 'Contact Messages'}
                  </h2>
                  <span className="text-xs text-[#5A6570] font-mono tabular-nums">
                    {language === 'ar'
                      ? `${messages.length} رسالة · ${unreadMessagesCount} غير مقروءة`
                      : `${messages.length} total · ${unreadMessagesCount} unread`}
                  </span>
                </div>

                {messages.length === 0 ? (
                  <p className="text-sm text-[#5A6570] py-8 text-center border-y border-[#E5E1D8]">
                    {language === 'ar'
                      ? 'لا توجد رسائل واردة بعد. أي رسالة تُرسل عبر صفحة /contact ستظهر هنا.'
                      : 'No contact messages yet. Messages submitted from /contact appear here.'}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg) => {
                      const replyWa = buildWhatsappUrl(
                        msg.phone,
                        language === 'ar'
                          ? `مرحباً ${msg.name}، نتواصل معك من رِحال للسياحة بخصوص رسالتك: ${msg.subject}`
                          : `Hello ${msg.name}, following up from RIHAL TRAVEL regarding: ${msg.subject}`
                      );
                      return (
                        <div
                          key={msg.id}
                          className={`p-4 sm:p-5 border rounded-sm space-y-3 ${
                            msg.read
                              ? 'bg-white border-[#E5E1D8]'
                              : 'bg-[#F8F7F4] border-[#B38A4C]'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0">
                              <p className="text-xs font-mono text-[#946F38] tabular-nums">
                                {new Date(msg.createdAt).toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')}
                                {!msg.read ? (language === 'ar' ? ' · جديدة' : ' · Unread') : ''}
                              </p>
                              <h3 className="text-base font-semibold text-[#0B1B2B]">{msg.subject}</h3>
                              <p className="text-xs text-[#5A6570]">
                                <span className="font-medium text-[#1C252E]">{msg.name}</span>
                                {' · '}
                                <span dir="ltr">
                                  {msg.email}
                                  {msg.phone ? ` · ${msg.phone}` : ''}
                                </span>
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onMarkMessageRead(msg.id, !msg.read)}
                                className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5257]" />
                                <span>
                                  {msg.read
                                    ? language === 'ar'
                                      ? 'تحديد كغير مقروءة'
                                      : 'Mark unread'
                                    : language === 'ar'
                                    ? 'تحديد كمقروءة'
                                    : 'Mark read'}
                                </span>
                              </button>
                              {msg.email && (
                                <a
                                  href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                                  className="p-2 bg-white border border-[#E5E1D8] hover:border-[#0B1B2B] text-[#0B1B2B] rounded-sm"
                                  aria-label={language === 'ar' ? 'الرد عبر البريد الإلكتروني' : 'Reply via email'}
                                >
                                  <Mail className="w-4 h-4" />
                                </a>
                              )}
                              {replyWa && (
                                <a
                                  href={replyWa}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-[#0F5257] text-white rounded-sm"
                                  aria-label={language === 'ar' ? 'الرد عبر واتساب' : 'Reply via WhatsApp'}
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onDeleteMessage(msg.id)}
                                className="p-2 bg-white border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] rounded-sm cursor-pointer"
                                aria-label={language === 'ar' ? 'حذف الرسالة' : 'Delete message'}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed text-[#1C252E] whitespace-pre-line border-t border-[#E5E1D8] pt-3">
                            {msg.message}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Clients */}
            {tab === 'clients' && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-[#0B1B2B]">
                  {language === 'ar' ? 'سجل العملاء' : 'Client Directory'}
                </h2>
                {clients.length === 0 ? (
                  <p className="text-sm text-[#5A6570] py-8 text-center border-y border-[#E5E1D8]">
                    {language === 'ar' ? 'سيظهر العملاء تلقائياً عند وصول أول طلب حجز.' : 'Clients appear automatically from submitted inquiries.'}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-[#E5E1D8] text-xs text-[#5A6570]">
                          <th className="py-2.5 px-2 text-start font-semibold">{language === 'ar' ? 'الاسم' : 'Name'}</th>
                          <th className="py-2.5 px-2 text-start font-semibold">{language === 'ar' ? 'التواصل' : 'Contact'}</th>
                          <th className="py-2.5 px-2 text-start font-semibold">{language === 'ar' ? 'آخر وجهة' : 'Latest Destination'}</th>
                          <th className="py-2.5 px-2 text-start font-semibold">{language === 'ar' ? 'الطلبات' : 'Requests'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E1D8]">
                        {clients.map((cl) => (
                          <tr key={`${cl.email}-${cl.phone}`}>
                            <td className="py-3 px-2 font-medium text-[#0B1B2B]">{cl.name}</td>
                            <td className="py-3 px-2 text-xs text-[#5A6570]" dir="ltr">{cl.phone} · {cl.email}</td>
                            <td className="py-3 px-2 text-[#1C252E]">{cl.lastDestination}</td>
                            <td className="py-3 px-2 tabular-nums font-mono text-xs">{cl.count}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Offers */}
            {tab === 'offers' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-[#0B1B2B]">
                    {language === 'ar' ? 'إدارة العروض الموسمية' : 'Seasonal Offers'}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingOffer({
                        id: `offer-${Date.now()}`,
                        title: { ar: '', en: '' },
                        subtitle: { ar: '', en: '' },
                        description: { ar: '', en: '' },
                        linkedTripSlug: trips[0]?.slug ?? '',
                        seasonLabel: { ar: 'متاح حسب التوفر', en: 'Available on Request' },
                        priceNote: { ar: 'اطلب عرض سعر', en: 'Request Quote' },
                        image: RIHAL_IMAGES.maldivesVilla,
                        active: true,
                      })
                    }
                    className="px-4 py-2 text-xs font-semibold bg-[#B38A4C] text-white rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'إضافة عرض' : 'Add Offer'}</span>
                  </button>
                </div>

                {editingOffer && (
                  <form onSubmit={handleSaveOffer} className="p-4 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        placeholder={language === 'ar' ? 'عنوان العرض (عربي)' : 'Title (Arabic)'}
                        value={editingOffer.title.ar}
                        onChange={(e) => setEditingOffer({ ...editingOffer, title: { ...editingOffer.title, ar: e.target.value } })}
                        className="h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                      />
                      <input
                        placeholder={language === 'ar' ? 'عنوان العرض (إنجليزي)' : 'Title (English)'}
                        value={editingOffer.title.en}
                        onChange={(e) => setEditingOffer({ ...editingOffer, title: { ...editingOffer.title, en: e.target.value } })}
                        className="h-10 px-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder={language === 'ar' ? 'تفاصيل العرض' : 'Offer description'}
                      value={editingOffer.description.ar}
                      onChange={(e) =>
                        setEditingOffer({ ...editingOffer, description: { ...editingOffer.description, ar: e.target.value } })
                      }
                      className="w-full p-3 text-sm bg-white border border-[#E5E1D8] rounded-sm"
                    />
                    <div className="flex items-center gap-2">
                      <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#0B1B2B] text-white rounded-sm cursor-pointer">
                        {language === 'ar' ? 'حفظ' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingOffer(null)}
                        className="px-4 py-2 text-xs bg-white border border-[#E5E1D8] rounded-sm cursor-pointer"
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
                  {offers.map((offer) => (
                    <div key={offer.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#0B1B2B]">{offer.title[language]}</p>
                        <p className="text-xs text-[#5A6570]">
                          {offer.active ? (language === 'ar' ? 'نشط' : 'Active') : (language === 'ar' ? 'مخفي' : 'Hidden')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpsertOffer({ ...offer, active: !offer.active })}
                          className="px-3 py-1.5 text-xs bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm cursor-pointer"
                        >
                          {offer.active ? (language === 'ar' ? 'إخفاء' : 'Hide') : (language === 'ar' ? 'تفعيل' : 'Activate')}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteOffer(offer.id)}
                          className="p-1.5 border border-[#E5E1D8] rounded-sm text-[#8C2D19] cursor-pointer"
                          aria-label="Delete offer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact */}
            {tab === 'contact' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateContact(contactDraft);
                  flashSaved('تم تحديث بيانات التواصل.', 'Contact settings saved.');
                }}
                className="space-y-4"
              >
                <h2 className="text-lg font-semibold text-[#0B1B2B]">
                  {language === 'ar' ? 'تعديل بيانات التواصل' : 'Update Contact Details'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'الهاتف' : 'Phone'}</label>
                    <input
                      dir="ltr"
                      value={contactDraft.phone}
                      onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'رقم واتساب (أرقام دولية فقط)' : 'WhatsApp Digits'}</label>
                    <input
                      dir="ltr"
                      value={contactDraft.whatsapp}
                      onChange={(e) => setContactDraft({ ...contactDraft, whatsapp: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
                    <input
                      dir="ltr"
                      type="email"
                      value={contactDraft.email}
                      onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'رابط صفحة فيسبوك الرسمية' : 'Official Facebook Page URL'}</label>
                    <input
                      dir="ltr"
                      type="url"
                      placeholder="https://facebook.com/your-page"
                      value={contactDraft.facebookUrl}
                      onChange={(e) => setContactDraft({ ...contactDraft, facebookUrl: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'رابط إنستغرام (اختياري)' : 'Instagram URL (optional)'}</label>
                    <input
                      dir="ltr"
                      type="url"
                      placeholder="https://instagram.com/your-page"
                      value={contactDraft.instagramUrl}
                      onChange={(e) => setContactDraft({ ...contactDraft, instagramUrl: e.target.value })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'ساعات العمل (عربي)' : 'Working Hours (Arabic)'}</label>
                    <input
                      value={contactDraft.workingHours.ar}
                      onChange={(e) =>
                        setContactDraft({ ...contactDraft, workingHours: { ...contactDraft.workingHours, ar: e.target.value } })
                      }
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'ساعات العمل (إنجليزي)' : 'Working Hours (English)'}</label>
                    <input
                      value={contactDraft.workingHours.en}
                      onChange={(e) =>
                        setContactDraft({ ...contactDraft, workingHours: { ...contactDraft.workingHours, en: e.target.value } })
                      }
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'العنوان (عربي)' : 'Address (Arabic)'}</label>
                    <input
                      value={contactDraft.address.ar}
                      onChange={(e) => setContactDraft({ ...contactDraft, address: { ...contactDraft.address, ar: e.target.value } })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'العنوان (إنجليزي)' : 'Address (English)'}</label>
                    <input
                      value={contactDraft.address.en}
                      onChange={(e) => setContactDraft({ ...contactDraft, address: { ...contactDraft.address, en: e.target.value } })}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm cursor-pointer"
                >
                  {language === 'ar' ? 'حفظ بيانات التواصل' : 'Save Contact Settings'}
                </button>
              </form>
            )}

            {/* Homepage Content */}
            {tab === 'homepage' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onUpdateHomepage(homepageDraft);
                  flashSaved('تم تحديث محتوى الصفحة الرئيسية.', 'Homepage content updated.');
                }}
                className="space-y-4"
              >
                <h2 className="text-lg font-semibold text-[#0B1B2B]">
                  {language === 'ar' ? 'تعديل نصوص الواجهة الرئيسية' : 'Edit Homepage Copy'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'عنوان Hero (عربي)' : 'Hero Headline (Arabic)'}</label>
                    <input
                      value={homepageDraft.heroHeadline.ar}
                      onChange={(e) =>
                        setHomepageDraft({ ...homepageDraft, heroHeadline: { ...homepageDraft.heroHeadline, ar: e.target.value } })
                      }
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'عنوان Hero (إنجليزي)' : 'Hero Headline (English)'}</label>
                    <input
                      value={homepageDraft.heroHeadline.en}
                      onChange={(e) =>
                        setHomepageDraft({ ...homepageDraft, heroHeadline: { ...homepageDraft.heroHeadline, en: e.target.value } })
                      }
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'النص التعريفي (عربي)' : 'Hero Subheadline (Arabic)'}</label>
                  <textarea
                    rows={2}
                    value={homepageDraft.heroSubheadline.ar}
                    onChange={(e) =>
                      setHomepageDraft({
                        ...homepageDraft,
                        heroSubheadline: { ...homepageDraft.heroSubheadline, ar: e.target.value },
                      })
                    }
                    className="w-full p-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{language === 'ar' ? 'النص التعريفي (إنجليزي)' : 'Hero Subheadline (English)'}</label>
                  <textarea
                    rows={2}
                    value={homepageDraft.heroSubheadline.en}
                    onChange={(e) =>
                      setHomepageDraft({
                        ...homepageDraft,
                        heroSubheadline: { ...homepageDraft.heroSubheadline, en: e.target.value },
                      })
                    }
                    className="w-full p-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm cursor-pointer"
                >
                  {language === 'ar' ? 'حفظ محتوى الرئيسية' : 'Save Homepage Copy'}
                </button>
              </form>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
