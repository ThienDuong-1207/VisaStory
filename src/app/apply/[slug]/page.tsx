import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Shield, Clock, Phone } from 'lucide-react';
import { getVisaDetail } from '@/lib/visaData';
import ApplyForm from './ApplyForm';

export function generateMetadata({ params }: { params: { slug: string } }) {
  const visa = getVisaDetail(params.slug);
  if (!visa) return {};
  return {
    title: `Đăng ký Visa ${visa.country} — AndyVisa`,
    description: `Điền thông tin và upload hồ sơ để đăng ký ${visa.visaTypes[0].name}.`,
  };
}

export default function ApplyPage({ params }: { params: { slug: string } }) {
  const visa = getVisaDetail(params.slug);
  if (!visa) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container-main px-4 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-brand-accent transition-colors">Trang chủ</Link>
            <ChevronRight size={12} />
            <Link href={`/visa/${params.slug}`} className="hover:text-brand-accent transition-colors">
              Visa {visa.country}
            </Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Đăng ký hồ sơ</span>
          </nav>
        </div>
      </div>

      <div className="container-main px-4 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Page title */}
          <div className="mb-8 text-center">
            <span className="text-4xl">{visa.flag}</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Đăng ký Visa {visa.country}
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              Điền thông tin và upload hồ sơ — nhân viên sẽ xem xét và báo phí trong 24h
            </p>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <Shield size={15} className="text-green-500" />
              <span>Bảo mật thông tin</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={15} className="text-orange-500" />
              <span>Phản hồi trong 24h</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone size={15} className="text-blue-500" />
              <span>Hỗ trợ: 0708 880 000</span>
            </div>
          </div>

          {/* Steps */}
          <div className="flex items-center gap-2 justify-center mb-8">
            {[
              { n: 1, label: 'Thông tin cá nhân' },
              { n: 2, label: 'Upload hồ sơ' },
              { n: 3, label: 'Xác nhận' },
            ].map((step, i) => (
              <div key={step.n} className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-full bg-brand-accent text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {step.n}
                  </div>
                  <span className="text-xs font-medium text-gray-700 hidden sm:block">{step.label}</span>
                </div>
                {i < 2 && <div className="w-8 h-px bg-gray-300" />}
              </div>
            ))}
          </div>

          {/* The actual form */}
          <ApplyForm visa={visa} />
        </div>
      </div>
    </main>
  );
}
