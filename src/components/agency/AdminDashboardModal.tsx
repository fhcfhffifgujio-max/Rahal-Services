import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Database,
  Download,
  Edit3,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  BUNDLED_TOUR_IMAGES,
  CATEGORY_META,
  CURRENCY_OPTIONS,
} from '../../data/siteData';
import type {
  Language,
  SiteExportPayload,
  SiteSettings,
  TourCategory,
  TourItineraryDay,
  TourPackage,
} from '../../types/site';
import { formatPrice, getText, hasConfiguredWhatsApp } from '../../utils/safeHelpers';
import { SafeImage } from '../SafeImage';

type DashboardTab = 'tours' | 'settings' | 'backup';

interface AdminDashboardModalProps {
  open: boolean;
  language: Language;
  settings: SiteSettings;
  tours: TourPackage[];
  cartCount: number;
  onClose: () => void;
  onLogout: () => void;
  onUpsertTour: (tour: TourPackage) => void;
  onUpdateTourPrice: (tourId: string, price: number) => void;
  onDeleteTour: (tourId: string) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
  onExportPayload: () => SiteExportPayload;
  onImportJson: (rawJson: string) => { ok: boolean; count: number };
  onResetDefaults: () => void;
}

const CATEGORIES: ReadonlyArray<TourCategory> = ['beach', 'historical', 'family', 'honeymoon'];

function createEmptyTour(): TourPackage {
  const id = `tour-${Date.now()}`;
  const defaultImg = BUNDLED_TOUR_IMAGES[0]?.src ?? '';
  return {
    id,
    slug: id,
    title: { ar: '', en: '' },
    destination: { ar: '', en: '' },
    country: { ar: '', en: '' },
    category: 'beach',
    duration: { ar: '5 أيام / 4 ليالٍ', en: '5 Days / 4 Nights' },
    nights: 4,
    price: 500,
    rating: 4.8,
    reviewsCount: 0,
    image: defaultImg,
    featured: true,
    summary: { ar: '', en: '' },
    included: { ar: [], en: [] },
    excluded: { ar: [], en: [] },
    cancellationPolicy: {
      ar: 'إلغاء مجاني حتى 10 أيام قبل موعد السفر.',
      en: 'Free cancellation up to 10 days before departure.',
    },
    itinerary: [
      {
        day: 1,
        title: { ar: 'الوصول والتسكين', en: 'Arrival & Check-in' },
        description: { ar: 'استقبال في المطار والانتقال للفندق.', en: 'Airport greeting and hotel transfer.' },
      },
    ],
  };
}

export function AdminDashboardModal({
  open,
  language,
  settings,
  tours,
  cartCount,
  onClose,
  onLogout,
  onUpsertTour,
  onUpdateTourPrice,
  onDeleteTour,
  onUpdateSettings,
  onExportPayload,
  onImportJson,
  onResetDefaults,
}: AdminDashboardModalProps) {
  const [tab, setTab] = useState<DashboardTab>('tours');
  const [editingTour, setEditingTour] = useState<TourPackage | null>(null);
  const [includedTextAr, setIncludedTextAr] = useState('');
  const [excludedTextAr, setExcludedTextAr] = useState('');
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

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
  const safeTours = Array.isArray(tours) ? tours : [];

  const flashNotice = (kind: 'success' | 'error', textAr: string, textEn: string) => {
    setNotice({ kind, text: ar ? textAr : textEn });
    window.setTimeout(() => setNotice(null), 3200);
  };

  const openEditor = (tour: TourPackage) => {
    setEditingTour({
      ...tour,
      title: { ...tour.title },
      destination: { ...tour.destination },
      country: { ...tour.country },
      duration: { ...tour.duration },
      summary: { ...tour.summary },
      cancellationPolicy: { ...tour.cancellationPolicy },
      itinerary: Array.isArray(tour.itinerary)
        ? tour.itinerary.map((d) => ({
            ...d,
            title: { ...d.title },
            description: { ...d.description },
          }))
        : [],
    });
    setIncludedTextAr((Array.isArray(tour.included?.ar) ? tour.included.ar : []).join('\n'));
    setExcludedTextAr((Array.isArray(tour.excluded?.ar) ? tour.excluded.ar : []).join('\n'));
  };

  const handleSaveTour = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingTour) return;
    const arTitle = editingTour.title.ar.trim();
    const enTitle = editingTour.title.en.trim();
    if (!arTitle && !enTitle) {
      flashNotice('error', 'يرجى كتابة اسم الرحلة أولاً.', 'Please enter a tour title.');
      return;
    }

    const incLines = includedTextAr
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const excLines = excludedTextAr
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const normalizedItinerary: TourItineraryDay[] = (
      Array.isArray(editingTour.itinerary) ? editingTour.itinerary : []
    ).map((d, idx) => ({
      day: idx + 1,
      title: {
        ar: d.title.ar.trim() || d.title.en.trim() || `اليوم ${idx + 1}`,
        en: d.title.en.trim() || d.title.ar.trim() || `Day ${idx + 1}`,
      },
      description: {
        ar: d.description.ar.trim() || d.description.en.trim(),
        en: d.description.en.trim() || d.description.ar.trim(),
      },
    }));

    const finalTour: TourPackage = {
      ...editingTour,
      title: {
        ar: arTitle || enTitle,
        en: enTitle || arTitle,
      },
      destination: {
        ar: editingTour.destination.ar.trim() || editingTour.destination.en.trim(),
        en: editingTour.destination.en.trim() || editingTour.destination.ar.trim(),
      },
      country: {
        ar: editingTour.country.ar.trim() || editingTour.country.en.trim(),
        en: editingTour.country.en.trim() || editingTour.country.ar.trim(),
      },
      duration: {
        ar: editingTour.duration.ar.trim() || editingTour.duration.en.trim(),
        en: editingTour.duration.en.trim() || editingTour.duration.ar.trim(),
      },
      price: Math.max(0, Math.round(Number(editingTour.price) || 0)),
      rating: Math.min(5, Math.max(1, Number(editingTour.rating) || 4.8)),
      included: {
        ar: incLines,
        en: Array.isArray(editingTour.included?.en) && editingTour.included.en.length > 0
          ? editingTour.included.en
          : incLines,
      },
      excluded: {
        ar: excLines,
        en: Array.isArray(editingTour.excluded?.en) && editingTour.excluded.en.length > 0
          ? editingTour.excluded.en
          : excLines,
      },
      itinerary: normalizedItinerary,
    };

    onUpsertTour(finalTour);
    setEditingTour(null);
    flashNotice('success', 'تم حفظ الرحلة وتحديث الموقع فوراً.', 'Tour saved and applied live.');
  };

  const handleSaveInlinePrice = (tourId: string, fallback: number) => {
    const raw = priceDrafts[tourId];
    const parsed = raw !== undefined ? Number(raw) : fallback;
    if (!Number.isFinite(parsed) || parsed < 0) {
      flashNotice('error', 'أدخل سعراً صحيحاً.', 'Enter a valid non-negative price.');
      return;
    }
    onUpdateTourPrice(tourId, parsed);
    setPriceDrafts((prev) => {
      const next = { ...prev };
      delete next[tourId];
      return next;
    });
    flashNotice('success', 'تم تحديث السعر في الموقع والسلة فوراً.', 'Price updated in site and cart.');
  };

  const handleExport = () => {
    try {
      const payload = onExportPayload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rihal-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      flashNotice('success', 'تم تصدير النسخة الاحتياطية بنجاح.', 'Backup exported successfully.');
    } catch {
      flashNotice('error', 'تعذّر تصدير الملف.', 'Could not export backup.');
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(text);
      if (result.ok) {
        flashNotice(
          'success',
          `تم استيراد ${result.count} رحلة وإعدادات الموقع بنجاح.`,
          `Imported ${result.count} tours successfully.`
        );
      } else {
        flashNotice(
          'error',
          'صيغة ملف JSON غير صالحة أو لا تحتوي على رحلات.',
          'Invalid JSON file or missing tours list.'
        );
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.onerror = () => {
      flashNotice('error', 'تعذّرت قراءة الملف المختار.', 'Failed to read the selected file.');
    };
    reader.readAsText(file);
  };

  const avgPrice =
    safeTours.length > 0
      ? Math.round(safeTours.reduce((acc, t) => acc + (Number(t.price) || 0), 0) / safeTours.length)
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1B2B]/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={ar ? 'لوحة إدارة الموقع' : 'Admin Dashboard'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm w-full max-w-6xl max-h-[94vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-[#0B1B2B] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold">
              {ar ? 'لوحة إدارة صاحب الموقع' : 'Owner Admin Dashboard'}
            </h2>
            <p className="text-xs text-[#E2C28B]">
              {ar
                ? 'جميع التعديلات تُحفظ محلياً في المتصفح وتظهر فوراً في الموقع والسلة'
                : 'Changes save locally in your browser and update the site & cart instantly'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogout}
              className="h-9 px-3 border border-white/25 hover:border-[#E2C28B] text-white text-xs font-semibold rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{ar ? 'تسجيل الخروج' : 'Logout'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={ar ? 'إغلاق اللوحة' : 'Close dashboard'}
              className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-sm inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Summary & Tabs */}
        <div className="bg-white border-b border-[#E5E1D8] px-5 pt-4 space-y-4 shrink-0">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
              <span className="block text-[11px] text-[#5A6570]">{ar ? 'عدد الرحلات' : 'Total Tours'}</span>
              <span className="text-xl font-bold text-[#0B1B2B] font-mono tabular-nums">{safeTours.length}</span>
            </div>
            <div className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
              <span className="block text-[11px] text-[#5A6570]">{ar ? 'متوسط السعر' : 'Avg. Price'}</span>
              <span className="text-xl font-bold text-[#0B1B2B] font-mono tabular-nums">
                {formatPrice(avgPrice, settings?.currencySymbol ?? '$', settings?.currencyCode ?? 'USD')}
              </span>
            </div>
            <div className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
              <span className="block text-[11px] text-[#5A6570]">{ar ? 'عناصر في السلة' : 'In Cart'}</span>
              <span className="text-xl font-bold text-[#0F5257] font-mono tabular-nums">{cartCount}</span>
            </div>
            <div className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm">
              <span className="block text-[11px] text-[#5A6570]">{ar ? 'حالة واتساب' : 'WhatsApp'}</span>
              <span className="text-sm font-bold text-[#0B1B2B]">
                {hasConfiguredWhatsApp(settings?.whatsappNumber ?? '')
                  ? ar ? 'رقم مفعّل' : 'Configured'
                  : ar ? 'بدون رقم مخصص' : 'Not set'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 border-t border-[#E5E1D8] pt-2">
            <button
              type="button"
              onClick={() => setTab('tours')}
              className={`h-10 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                tab === 'tours'
                  ? 'border-[#B38A4C] text-[#0B1B2B]'
                  : 'border-transparent text-[#5A6570] hover:text-[#0B1B2B]'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>{ar ? 'إدارة الرحلات والأسعار' : 'Tours & Pricing'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('settings')}
              className={`h-10 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                tab === 'settings'
                  ? 'border-[#B38A4C] text-[#0B1B2B]'
                  : 'border-transparent text-[#5A6570] hover:text-[#0B1B2B]'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>{ar ? 'إعدادات التواصل والعملة' : 'Contact & Currency'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('backup')}
              className={`h-10 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                tab === 'backup'
                  ? 'border-[#B38A4C] text-[#0B1B2B]'
                  : 'border-transparent text-[#5A6570] hover:text-[#0B1B2B]'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>{ar ? 'نسخ احتياطي واستعادة' : 'Backup & Reset'}</span>
            </button>
          </div>
        </div>

        {/* Notice banner */}
        {notice && (
          <div
            className={`px-5 py-2.5 text-xs sm:text-sm font-semibold shrink-0 ${
              notice.kind === 'success' ? 'bg-[#0F5257] text-white' : 'bg-[#8C2D19] text-white'
            }`}
          >
            {notice.text}
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Tab 1: Tours CRUD */}
          {tab === 'tours' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#0B1B2B]">
                  {ar ? 'قائمة الرحلات السياحية' : 'All Tour Packages'}
                </h3>
                <button
                  type="button"
                  onClick={() => openEditor(createEmptyTour())}
                  className="h-9 px-4 bg-[#B38A4C] hover:bg-[#946F38] text-[#0B1B2B] text-xs font-bold rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{ar ? 'إضافة رحلة جديدة' : 'Add New Tour'}</span>
                </button>
              </div>

              {/* Add / Edit Tour Form */}
              {editingTour && (
                <form
                  onSubmit={handleSaveTour}
                  className="bg-white border border-[#B38A4C] rounded-sm p-5 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[#E5E1D8] pb-3">
                    <h4 className="text-sm font-bold text-[#0B1B2B]">
                      {safeTours.some((t) => t.id === editingTour.id)
                        ? ar ? 'تعديل بيانات الرحلة' : 'Edit Tour Package'
                        : ar ? 'إضافة رحلة جديدة' : 'Create New Tour'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setEditingTour(null)}
                      className="text-xs text-[#5A6570] hover:text-[#0B1B2B] cursor-pointer"
                    >
                      {ar ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'اسم الرحلة (عربي) *' : 'Title (Arabic) *'}</label>
                      <input
                        value={editingTour.title.ar}
                        onChange={(e) =>
                          setEditingTour({ ...editingTour, title: { ...editingTour.title, ar: e.target.value } })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'اسم الرحلة (إنجليزي)' : 'Title (English)'}</label>
                      <input
                        dir="ltr"
                        value={editingTour.title.en}
                        onChange={(e) =>
                          setEditingTour({ ...editingTour, title: { ...editingTour.title, en: e.target.value } })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'الفئة' : 'Category'}</label>
                      <select
                        value={editingTour.category}
                        onChange={(e) =>
                          setEditingTour({ ...editingTour, category: e.target.value as TourCategory })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {CATEGORY_META[c]?.label?.[language] ?? c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'الوجهة (عربي)' : 'Destination (AR)'}</label>
                      <input
                        value={editingTour.destination.ar}
                        onChange={(e) =>
                          setEditingTour({
                            ...editingTour,
                            destination: { ...editingTour.destination, ar: e.target.value },
                          })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'الدولة (عربي)' : 'Country (AR)'}</label>
                      <input
                        value={editingTour.country.ar}
                        onChange={(e) =>
                          setEditingTour({
                            ...editingTour,
                            country: { ...editingTour.country, ar: e.target.value },
                          })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'المدة (عربي)' : 'Duration (AR)'}</label>
                      <input
                        value={editingTour.duration.ar}
                        onChange={(e) =>
                          setEditingTour({
                            ...editingTour,
                            duration: { ...editingTour.duration, ar: e.target.value },
                          })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {ar ? `السعر للفرد (${settings?.currencyCode ?? 'USD'})` : `Price (${settings?.currencyCode ?? 'USD'})`}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={editingTour.price}
                        onChange={(e) =>
                          setEditingTour({ ...editingTour, price: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'التقييم (1 إلى 5)' : 'Rating (1-5)'}</label>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        step={0.1}
                        value={editingTour.rating}
                        onChange={(e) =>
                          setEditingTour({
                            ...editingTour,
                            rating: Math.min(5, Math.max(1, Number(e.target.value) || 4.8)),
                          })
                        }
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'اختيار صورة جاهزة' : 'Preset Photo'}</label>
                      <select
                        value={
                          BUNDLED_TOUR_IMAGES.some((img) => img.src === editingTour.image)
                            ? editingTour.image
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            setEditingTour({ ...editingTour, image: e.target.value });
                          }
                        }}
                        className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                      >
                        <option value="">{ar ? '— رابط مخصص أدناه —' : '— Custom URL below —'}</option>
                        {BUNDLED_TOUR_IMAGES.map((img) => (
                          <option key={img.key} value={img.src}>
                            {getText(img.label, language)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">{ar ? 'رابط الصورة (URL أو صورة مضمّنة)' : 'Image URL'}</label>
                    <input
                      dir="ltr"
                      value={editingTour.image}
                      onChange={(e) => setEditingTour({ ...editingTour, image: e.target.value })}
                      className="w-full h-9 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'وصف مختصر (عربي)' : 'Summary (AR)'}</label>
                      <textarea
                        rows={2}
                        value={editingTour.summary.ar}
                        onChange={(e) =>
                          setEditingTour({ ...editingTour, summary: { ...editingTour.summary, ar: e.target.value } })
                        }
                        className="w-full p-2.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">{ar ? 'سياسة الإلغاء (عربي)' : 'Cancellation Policy (AR)'}</label>
                      <textarea
                        rows={2}
                        value={editingTour.cancellationPolicy.ar}
                        onChange={(e) =>
                          setEditingTour({
                            ...editingTour,
                            cancellationPolicy: { ...editingTour.cancellationPolicy, ar: e.target.value },
                          })
                        }
                        className="w-full p-2.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {ar ? 'ما تشمله الرحلة (بند في كل سطر)' : 'Included (one per line)'}
                      </label>
                      <textarea
                        rows={3}
                        value={includedTextAr}
                        onChange={(e) => setIncludedTextAr(e.target.value)}
                        className="w-full p-2.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        {ar ? 'ما لا تشمله الرحلة (بند في كل سطر)' : 'Excluded (one per line)'}
                      </label>
                      <textarea
                        rows={3}
                        value={excludedTextAr}
                        onChange={(e) => setExcludedTextAr(e.target.value)}
                        className="w-full p-2.5 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-xs"
                      />
                    </div>
                  </div>

                  {/* Dynamic Itinerary Builder */}
                  <div className="space-y-2.5 pt-2 border-t border-[#E5E1D8]">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold text-[#0B1B2B]">
                        {ar ? 'البرنامج اليومي (Itinerary)' : 'Daily Itinerary'}
                      </h5>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingTour({
                            ...editingTour,
                            itinerary: [
                              ...(Array.isArray(editingTour.itinerary) ? editingTour.itinerary : []),
                              {
                                day: (editingTour.itinerary?.length ?? 0) + 1,
                                title: { ar: '', en: '' },
                                description: { ar: '', en: '' },
                              },
                            ],
                          })
                        }
                        className="px-3 py-1 bg-[#F8F7F4] border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{ar ? 'إضافة يوم' : 'Add Day'}</span>
                      </button>
                    </div>

                    {(Array.isArray(editingTour.itinerary) ? editingTour.itinerary : []).map((dayItem, idx) => (
                      <div
                        key={`edit-day-${idx}`}
                        className="p-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm grid grid-cols-1 sm:grid-cols-12 gap-2 items-start"
                      >
                        <span className="sm:col-span-1 text-xs font-mono font-bold text-[#946F38] pt-2 tabular-nums">
                          {ar ? `يوم ${idx + 1}` : `D${idx + 1}`}
                        </span>
                        <input
                          value={dayItem.title.ar}
                          placeholder={ar ? 'عنوان اليوم' : 'Day title'}
                          onChange={(e) => {
                            const next = [...editingTour.itinerary];
                            next[idx] = {
                              ...dayItem,
                              title: { ...dayItem.title, ar: e.target.value },
                            };
                            setEditingTour({ ...editingTour, itinerary: next });
                          }}
                          className="sm:col-span-4 h-9 px-2.5 bg-white border border-[#E5E1D8] rounded-sm text-xs"
                        />
                        <input
                          value={dayItem.description.ar}
                          placeholder={ar ? 'وصف الأنشطة' : 'Day activities'}
                          onChange={(e) => {
                            const next = [...editingTour.itinerary];
                            next[idx] = {
                              ...dayItem,
                              description: { ...dayItem.description, ar: e.target.value },
                            };
                            setEditingTour({ ...editingTour, itinerary: next });
                          }}
                          className="sm:col-span-6 h-9 px-2.5 bg-white border border-[#E5E1D8] rounded-sm text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = editingTour.itinerary.filter((_, i) => i !== idx);
                            setEditingTour({ ...editingTour, itinerary: next });
                          }}
                          aria-label={ar ? 'حذف اليوم' : 'Remove day'}
                          className="sm:col-span-1 h-9 bg-white border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] rounded-sm inline-flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E1D8]">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingTour.featured}
                        onChange={(e) => setEditingTour({ ...editingTour, featured: e.target.checked })}
                      />
                      <span>{ar ? 'تمييز الرحلة في أعلى القائمة' : 'Feature at top of list'}</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingTour(null)}
                        className="h-9 px-4 border border-[#E5E1D8] bg-white rounded-sm text-xs font-semibold cursor-pointer"
                      >
                        {ar ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="h-9 px-5 bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{ar ? 'حفظ الرحلة' : 'Save Tour'}</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Tours Table */}
              <div className="bg-white border border-[#E5E1D8] rounded-sm divide-y divide-[#E5E1D8]">
                {safeTours.map((tour) => {
                  const title = getText(tour.title, language);
                  const draftValue = priceDrafts[tour.id] ?? String(tour.price);
                  const priceChanged =
                    priceDrafts[tour.id] !== undefined && Number(priceDrafts[tour.id]) !== tour.price;

                  return (
                    <div
                      key={tour.id}
                      className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-12 rounded-sm overflow-hidden shrink-0 bg-[#0B1B2B]">
                          <SafeImage src={tour.image} alt={title} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#0B1B2B] truncate">{title}</h4>
                          <p className="text-xs text-[#5A6570] truncate">
                            {getText(tour.destination, language)} · {CATEGORY_META[tour.category]?.label?.[language] ?? tour.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {/* Quick inline price editor */}
                        <div className="inline-flex items-center gap-1">
                          <input
                            type="number"
                            min={0}
                            aria-label={ar ? `سعر ${title}` : `Price for ${title}`}
                            value={draftValue}
                            onChange={(e) =>
                              setPriceDrafts((prev) => ({ ...prev, [tour.id]: e.target.value }))
                            }
                            className="w-24 h-8 px-2 bg-[#F8F7F4] border border-[#E5E1D8] focus:border-[#B38A4C] rounded-sm text-xs font-mono tabular-nums outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveInlinePrice(tour.id, tour.price)}
                            className={`h-8 px-2.5 rounded-sm text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                              priceChanged
                                ? 'bg-[#0F5257] text-white'
                                : 'bg-[#F8F7F4] border border-[#E5E1D8] text-[#5A6570]'
                            }`}
                            title={ar ? 'حفظ السعر مباشرة' : 'Save price'}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => openEditor(tour)}
                          className="h-8 px-3 bg-white border border-[#E5E1D8] hover:border-[#0B1B2B] rounded-sm text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{ar ? 'تعديل' : 'Edit'}</span>
                        </button>

                        {confirmDeleteId === tour.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteTour(tour.id);
                                setConfirmDeleteId(null);
                                flashNotice('success', 'تم حذف الرحلة.', 'Tour deleted.');
                              }}
                              className="h-8 px-2.5 bg-[#8C2D19] text-white rounded-sm text-xs font-bold cursor-pointer"
                            >
                              {ar ? 'تأكيد الحذف' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="h-8 px-2 border border-[#E5E1D8] bg-white rounded-sm text-xs cursor-pointer"
                            >
                              {ar ? 'إلغاء' : 'Cancel'}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(tour.id)}
                            aria-label={ar ? `حذف ${title}` : `Delete ${title}`}
                            className="h-8 w-8 border border-[#E5E1D8] hover:border-[#8C2D19] text-[#8C2D19] rounded-sm inline-flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Quick Contact & Currency Settings */}
          {tab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateSettings(settingsDraft);
                flashNotice(
                  'success',
                  'تم حفظ إعدادات التواصل والعملة وتطبيقها على الموقع بالكامل.',
                  'Contact & currency settings updated live.'
                );
              }}
              className="bg-white border border-[#E5E1D8] rounded-sm p-5 sm:p-6 space-y-4"
            >
              <h3 className="text-base font-bold text-[#0B1B2B]">
                {ar ? 'إعدادات التواصل والهوية والعملة' : 'Contact, Brand & Currency Settings'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'اسم الشركة (عربي)' : 'Brand Name (AR)'}</label>
                  <input
                    value={settingsDraft.brandName.ar}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        brandName: { ...settingsDraft.brandName, ar: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'اسم الشركة (إنجليزي)' : 'Brand Name (EN)'}</label>
                  <input
                    dir="ltr"
                    value={settingsDraft.brandName.en}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        brandName: { ...settingsDraft.brandName, en: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {ar ? 'رقم واتساب الرسمي (صيغة دولية بدون +)' : 'Official WhatsApp Number (digits only)'}
                  </label>
                  <input
                    dir="ltr"
                    placeholder="2010XXXXXXXX"
                    value={settingsDraft.whatsappNumber}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'العملة المعروضة' : 'Display Currency'}</label>
                  <select
                    value={settingsDraft.currencyCode}
                    onChange={(e) => {
                      const found = CURRENCY_OPTIONS.find((opt) => opt.code === e.target.value);
                      setSettingsDraft({
                        ...settingsDraft,
                        currencyCode: found?.code ?? e.target.value,
                        currencySymbol: found?.symbol ?? e.target.value,
                      });
                    }}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  >
                    {CURRENCY_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {getText(opt.label, language)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'رابط صفحة فيسبوك' : 'Facebook Page URL'}</label>
                  <input
                    dir="ltr"
                    type="url"
                    placeholder="https://facebook.com/your-page"
                    value={settingsDraft.facebookUrl}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, facebookUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'رابط إنستغرام' : 'Instagram URL'}</label>
                  <input
                    dir="ltr"
                    type="url"
                    placeholder="https://instagram.com/your-page"
                    value={settingsDraft.instagramUrl}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input
                    dir="ltr"
                    value={settingsDraft.phone}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, phone: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">{ar ? 'البريد الإلكتروني' : 'Email'}</label>
                  <input
                    dir="ltr"
                    type="email"
                    value={settingsDraft.email}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">{ar ? 'العنوان (عربي)' : 'Address (AR)'}</label>
                  <input
                    value={settingsDraft.address.ar}
                    onChange={(e) =>
                      setSettingsDraft({
                        ...settingsDraft,
                        address: { ...settingsDraft.address, ar: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="h-10 px-6 bg-[#B38A4C] hover:bg-[#946F38] text-[#0B1B2B] text-sm font-bold rounded-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{ar ? 'حفظ وتطبيق فوراً' : 'Save & Apply Live'}</span>
              </button>
            </form>
          )}

          {/* Tab 3: Backup, Import & Reset */}
          {tab === 'backup' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-[#E5E1D8] rounded-sm p-5 space-y-3">
                <Download className="w-6 h-6 text-[#0F5257]" />
                <h4 className="text-sm font-bold text-[#0B1B2B]">
                  {ar ? 'تصدير نسخة احتياطية JSON' : 'Export JSON Backup'}
                </h4>
                <p className="text-xs text-[#5A6570] leading-relaxed">
                  {ar
                    ? 'احتفظ بنسخة من جميع الرحلات والأسعار وإعدادات التواصل على جهازك.'
                    : 'Download a copy of all tours, prices, and site settings.'}
                </p>
                <button
                  type="button"
                  onClick={handleExport}
                  className="w-full h-9 bg-[#0B1B2B] text-white text-xs font-semibold rounded-sm cursor-pointer"
                >
                  {ar ? 'تحميل الملف' : 'Download Backup'}
                </button>
              </div>

              <div className="bg-white border border-[#E5E1D8] rounded-sm p-5 space-y-3">
                <Upload className="w-6 h-6 text-[#946F38]" />
                <h4 className="text-sm font-bold text-[#0B1B2B]">
                  {ar ? 'استيراد ملف JSON' : 'Import JSON Backup'}
                </h4>
                <p className="text-xs text-[#5A6570] leading-relaxed">
                  {ar
                    ? 'استعد رحلاتك وإعداداتك من نسخة احتياطية محفوظة مسبقاً.'
                    : 'Restore your tours and settings from a previously exported file.'}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-9 bg-[#B38A4C] text-[#0B1B2B] text-xs font-bold rounded-sm cursor-pointer"
                >
                  {ar ? 'اختيار ملف JSON' : 'Choose JSON File'}
                </button>
              </div>

              <div className="bg-white border border-[#E5E1D8] rounded-sm p-5 space-y-3">
                <RotateCcw className="w-6 h-6 text-[#8C2D19]" />
                <h4 className="text-sm font-bold text-[#0B1B2B]">
                  {ar ? 'استعادة البيانات الافتراضية' : 'Reset to Defaults'}
                </h4>
                <p className="text-xs text-[#5A6570] leading-relaxed">
                  {ar
                    ? 'يحذف التعديلات المحلية ويعيد جميع الرحلات والإعدادات من siteData.ts.'
                    : 'Clears local edits and restores defaults from siteData.ts.'}
                </p>
                {confirmReset ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                        flashNotice('success', 'تمت استعادة البيانات الافتراضية.', 'Defaults restored.');
                      }}
                      className="flex-1 h-9 bg-[#8C2D19] text-white text-xs font-bold rounded-sm cursor-pointer"
                    >
                      {ar ? 'نعم، استعادة' : 'Confirm'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="h-9 px-3 border border-[#E5E1D8] text-xs rounded-sm cursor-pointer"
                    >
                      {ar ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="w-full h-9 border border-[#8C2D19] text-[#8C2D19] hover:bg-[#8C2D19] hover:text-white text-xs font-bold rounded-sm transition-colors cursor-pointer"
                  >
                    {ar ? 'استعادة الافتراضي' : 'Reset Site Data'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
