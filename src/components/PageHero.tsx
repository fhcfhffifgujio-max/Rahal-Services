import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../types/travel';
import { SafeImage } from './SafeImage';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  language: Language;
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({ language, title, subtitle, image, breadcrumbs }: PageHeroProps) {
  const Sep = language === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <section className="relative bg-[#0B1B2B] text-[#F8F7F4] overflow-hidden border-b border-white/10">
      {image && (
        <div className="absolute inset-0">
          <SafeImage src={image} alt={title} loading="eager" className="w-full h-full object-cover object-center opacity-45" />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1B2B] via-[#0B1B2B]/78 to-[#0B1B2B]/65"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-4">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#F8F7F4]/72">
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <Sep className="w-3.5 h-3.5 opacity-60" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#E2C28B] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#E2C28B]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1
          className="font-editorial font-semibold leading-[1.18] text-white max-w-3xl"
          style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)', textWrap: 'balance' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base leading-relaxed text-[#F8F7F4]/82 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
