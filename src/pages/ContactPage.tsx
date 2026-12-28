import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FacebookIcon, WhatsAppIcon } from '../components/SocialIcons';
import { useRihal } from '../context/RihalContext';
import { RIHAL_IMAGES } from '../data/assets';
import { buildWhatsappUrl, isValidHttpUrl } from '../hooks/useRihalStore';

export function ContactPage() {
  const { state, currentUser, addContactMessage } = useRihal();
  const { language, contact } = state;

  const [name, setName] = useState(currentUser?.fullName ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [phone, setPhone] = useState(currentUser?.phone ?? '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const waHref = buildWhatsappUrl(
    contact.whatsapp,
    language === 'ar'
      ? 'مرحبًا، أريد الاستفسار عن رحلات وخدمات RIHAL TRAVEL'
      : 'Hello, I would like to inquire about RIHAL TRAVEL tours and services.'
  );
  const fbHref = isValidHttpUrl(contact.facebookUrl) ? contact.facebookUrl.trim() : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (name.trim().length < 2 || message.trim().length < 5) {
      setErrorMsg(
        language === 'ar' ? 'يرجى كتابة الاسم ونص الرسالة.' : 'Please enter your name and message.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        language === 'ar' ? 'يرجى إدخال بريد إلكتروني صالح.' : 'Please enter a valid email address.'
      );
      return;
    }
    addContactMessage({ name, email, phone, subject, message });
    setSent(true);
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <PageHero
        language={language}
        title={language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
        subtitle={
          language === 'ar'
            ? 'يسعد فريق رِحال للسياحة والسفر بالرد على استفساراتكم ومقترحاتكم.'
            : 'Our travel advisors are ready to answer questions and help plan your next journey.'
        }
        image={RIHAL_IMAGES.arabianDesert}
        breadcrumbs={[
          { label: language === 'ar' ? 'الرئيسية' : 'Home', to: '/' },
          { label: language === 'ar' ? 'تواصل معنا' : 'Contact' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Direct Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-2xl font-semibold text-[#0B1B2B]">
              {language === 'ar' ? 'بيانات التواصل المباشر' : 'Direct Contact Details'}
            </h2>
            <ul className="space-y-4 text-sm text-[#1C252E]">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'الهاتف' : 'Phone'}</p>
                  <p dir="ltr" className={language === 'ar' ? 'text-right font-mono tabular-nums' : 'font-mono tabular-nums'}>
                    {contact.phone || (language === 'ar' ? 'يُضاف من لوحة الإدارة' : 'Configure in Admin')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</p>
                  <p dir="ltr" className={language === 'ar' ? 'text-right break-all' : 'break-all'}>
                    {contact.email || (language === 'ar' ? 'يُضاف من لوحة الإدارة' : 'Configure in Admin')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'العنوان' : 'Address'}</p>
                  <p>{contact.address[language] || (language === 'ar' ? 'يُضاف من لوحة الإدارة' : 'Configure in Admin')}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#946F38] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#5A6570]">{language === 'ar' ? 'ساعات العمل' : 'Hours'}</p>
                  <p>{contact.workingHours[language]}</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-[#E5E1D8] flex flex-wrap gap-3">
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-semibold bg-[#25D366] text-white rounded-sm inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </a>
              )}
              {fbHref && (
                <a
                  href={fbHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-semibold bg-[#1877F2] text-white rounded-sm inline-flex items-center gap-2"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تابعنا على فيسبوك' : 'Follow on Facebook'}</span>
                </a>
              )}
            </div>

            {(!waHref || !fbHref) && (
              <p className="text-xs text-[#946F38]">
                {language === 'ar' ? (
                  <>
                    لم يتم إدخال رقم واتساب أو رابط فيسبوك الرسمي بعد. يمكنك إضافتهما من{' '}
                    <Link to="/admin?tab=contact" className="underline underline-offset-2 font-semibold">
                      إعدادات التواصل
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    WhatsApp or Facebook URL not set yet. Configure them inside{' '}
                    <Link to="/admin?tab=contact" className="underline underline-offset-2 font-semibold">
                      Admin Contact Settings
                    </Link>
                    .
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7 bg-white border border-[#E5E1D8] rounded-sm p-6 sm:p-10">
          <h2 className="font-editorial text-2xl font-semibold text-[#0B1B2B] mb-2">
            {language === 'ar' ? 'أرسل لنا رسالة' : 'Send Us a Message'}
          </h2>
          <p className="text-sm text-[#5A6570] mb-6">
            {language === 'ar'
              ? 'تُحفظ رسالتك داخل قسم الرسائل في لوحة الإدارة للمراجعة والرد عليك.'
              : 'Your message is stored inside the Admin Messages inbox for follow-up.'}
          </p>

          {sent ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#0F5257] mx-auto" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-[#0B1B2B]">
                {language === 'ar' ? 'تم استلام رسالتك بنجاح' : 'Message Received'}
              </h3>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-sm font-semibold text-[#946F38] underline underline-offset-4 cursor-pointer"
              >
                {language === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMsg && (
                <p role="alert" className="text-sm text-[#8C2D19] bg-[#8C2D19]/8 border border-[#8C2D19]/25 rounded-sm px-4 py-3">
                  {errorMsg}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-name" className="block text-xs font-semibold mb-1.5">
                    {language === 'ar' ? 'الاسم الكامل' : 'Full Name'} *
                  </label>
                  <input
                    id="cnt-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-phone" className="block text-xs font-semibold mb-1.5">
                    {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
                  </label>
                  <input
                    id="cnt-phone"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cnt-email" className="block text-xs font-semibold mb-1.5">
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'} *
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm text-start focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cnt-subject" className="block text-xs font-semibold mb-1.5">
                    {language === 'ar' ? 'الموضوع' : 'Subject'}
                  </label>
                  <input
                    id="cnt-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cnt-message" className="block text-xs font-semibold mb-1.5">
                  {language === 'ar' ? 'نص الرسالة' : 'Message'} *
                </label>
                <textarea
                  id="cnt-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 text-sm bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm focus:border-[#B38A4C] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 text-sm font-semibold bg-[#B38A4C] hover:bg-[#946F38] text-white rounded-sm transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
