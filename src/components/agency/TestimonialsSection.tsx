import { Quote, Star } from 'lucide-react';
import type { Language, TestimonialItem } from '../../types/site';
import { getText } from '../../utils/safeHelpers';

interface TestimonialsSectionProps {
  language: Language;
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ language, testimonials }: TestimonialsSectionProps) {
  const ar = language === 'ar';
  const list = Array.isArray(testimonials) ? testimonials : [];
  if (list.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-22 bg-white border-y border-[#E5E1D8] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#946F38] uppercase">
            {ar ? 'تجارب المسافرين' : 'TRAVELER STORIES'}
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#0B1B2B]">
            {ar ? 'آراء عملائنا' : 'What Our Guests Say'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {list.map((item) => {
            const stars = Math.min(5, Math.max(1, Math.round(item.rating ?? 5)));
            return (
              <figure
                key={item.id}
                className="bg-[#F8F7F4] border border-[#E5E1D8] rounded-sm p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${stars} / 5`}>
                    {Array.from({ length: stars }).map((_, idx) => (
                      <Star
                        key={`${item.id}-s-${idx}`}
                        className="w-4 h-4 fill-[#B38A4C] text-[#B38A4C]"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#B38A4C]/50" />
                </div>

                <blockquote className="text-sm leading-relaxed text-[#1C252E] flex-1">
                  {getText(item.comment, language)}
                </blockquote>

                <figcaption className="border-t border-[#E5E1D8] pt-3">
                  <p className="text-sm font-bold text-[#0B1B2B]">{getText(item.name, language)}</p>
                  <p className="text-xs text-[#5A6570]">{getText(item.tripTitle, language)}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
