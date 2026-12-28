import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqEntry, Language } from '../../types/site';
import { getText } from '../../utils/safeHelpers';

interface FaqSectionProps {
  language: Language;
  faqs: FaqEntry[];
}

export function FaqSection({ language, faqs }: FaqSectionProps) {
  const ar = language === 'ar';
  const list = Array.isArray(faqs) ? faqs : [];
  const [openId, setOpenId] = useState<string | null>(() => {
    const first = list.length > 0 ? list[0] : undefined;
    return first?.id ?? null;
  });

  if (list.length === 0) return null;

  return (
    <section id="faq" className="py-16 sm:py-22 bg-[#F8F7F4] scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#946F38] uppercase">
            {ar ? 'إجابات واضحة' : 'FREQUENTLY ASKED'}
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0B1B2B]">
            {ar ? 'الأسئلة الشائعة' : 'Common Questions'}
          </h2>
        </div>

        <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8] bg-white rounded-sm">
          {list.map((entry) => {
            const expanded = openId === entry.id;
            return (
              <div key={entry.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : entry.id)}
                  aria-expanded={expanded}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-start flex items-center justify-between gap-4 hover:bg-[#F8F7F4] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0B1B2B]">
                    {getText(entry.question, language)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#946F38] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-[#5A6570]">
                    {getText(entry.answer, language)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
