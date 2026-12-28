import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useRihal } from '../context/RihalContext';

export function NotFoundPage() {
  const { state } = useRihal();
  const { language } = state;

  return (
    <main className="min-h-[68vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center space-y-5">
        <Compass className="w-12 h-12 text-[#B38A4C] mx-auto" strokeWidth={1.3} />
        <p className="font-mono text-sm font-semibold text-[#946F38] tabular-nums">404</p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1B2B]">
          {language === 'ar' ? 'هذه الصفحة غير موجودة' : 'Page Not Found'}
        </h1>
        <p className="text-sm sm:text-base text-[#5A6570] leading-relaxed">
          {language === 'ar'
            ? 'يبدو أن الرابط الذي فتحته غير متوفر أو تم نقله. يمكنك العودة إلى الرئيسية أو استعراض الوجهات والرحلات.'
            : 'The link you followed may be broken or moved. Head back home or explore our destinations and trips.'}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-3 text-sm font-semibold bg-[#0B1B2B] hover:bg-[#132A40] text-white rounded-sm transition-colors"
          >
            {language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
          <Link
            to="/destinations"
            className="px-6 py-3 text-sm font-medium border border-[#E5E1D8] hover:border-[#B38A4C] text-[#0B1B2B] rounded-sm transition-colors"
          >
            {language === 'ar' ? 'الوجهات السياحية' : 'Destinations'}
          </Link>
          <Link
            to="/trips"
            className="px-6 py-3 text-sm font-medium border border-[#E5E1D8] hover:border-[#B38A4C] text-[#0B1B2B] rounded-sm transition-colors"
          >
            {language === 'ar' ? 'الرحلات' : 'Trips'}
          </Link>
        </div>
      </div>
    </main>
  );
}
