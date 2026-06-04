import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Globe, RefreshCw, TrendingUp, ChevronRight, Star } from 'lucide-react';
import { VISA_DATA, getVisaDetail, getRelatedVisas } from '@/lib/visaData';
import VisaDetailClient from './VisaDetailClient';

export function generateStaticParams() {
  return VISA_DATA.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const visa = getVisaDetail(params.slug);
  if (!visa) return {};
  return {
    title: `${visa.heroTitle} — AndyVisa`,
    description: visa.description,
  };
}

export default function VisaDetailPage({ params }: { params: { slug: string } }) {
  const visa = getVisaDetail(params.slug);
  if (!visa) notFound();

  const relatedVisas = getRelatedVisas(visa.relatedSlugs);
  const lowestPrice = visa.visaTypes.reduce(
    (min, vt) => (vt.priceNum < min ? vt.priceNum : min),
    visa.visaTypes[0].priceNum
  );

  return (
    <main className="min-h-screen bg-white">

      {/* ── Full-screen Hero ── */}
      <div className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <Image
          src={visa.image}
          alt={visa.country}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />

        {/* Gradient — lighter in middle so image breathes */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75" />

        {/* Breadcrumb */}
        <div className="absolute top-20 left-0 right-0 px-4 z-10">
          <div className="container-main">
            <nav className="flex items-center gap-1.5 text-white/60 text-xs">
              <Link href="/" className="hover:text-white transition-colors">Trang chủ</Link>
              <ChevronRight size={12} />
              <Link href="/services" className="hover:text-white transition-colors">Dịch vụ Visa</Link>
              <ChevronRight size={12} />
              <span className="text-white/90 font-medium">Visa {visa.country}</span>
            </nav>
          </div>
        </div>

        {/* Country name — centered large */}
        <div className="absolute inset-0 flex items-center justify-center px-4 z-10">
          <div className="text-center">
            <p className="text-white/50 text-sm font-medium tracking-[0.3em] uppercase mb-6">
              {visa.flag}&nbsp;&nbsp;Dịch vụ Visa
            </p>
            <h1
              className="font-be-vietnam font-bold italic text-white leading-none drop-shadow-2xl"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 8rem)',
                textShadow: '0 4px 48px rgba(0,0,0,0.6)',
              }}
            >
              {visa.country}
            </h1>
          </div>
        </div>

        {/* Right floating badges */}
        <div className="absolute right-6 lg:right-12 bottom-44 z-10 hidden lg:flex flex-col gap-3">
          <div className="bg-black/55 backdrop-blur-md rounded-2xl px-5 py-4 text-center border border-white/10 min-w-[148px]">
            <div className="flex justify-center gap-0.5 mb-2">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={13} className="text-amber-400" fill="currentColor" />
              ))}
            </div>
            <p className="text-white font-bold text-2xl leading-none">4.9</p>
            <p className="text-white/55 text-xs mt-1.5 leading-snug">Tin tưởng bởi<br />10.000+ khách hàng</p>
          </div>
          <div className="bg-black/55 backdrop-blur-md rounded-2xl px-5 py-4 text-center border border-white/10">
            <div className="text-3xl mb-2">🏅</div>
            <p className="text-white/75 text-xs leading-snug">Đối tác chính thức<br />Đại sứ quán</p>
          </div>
        </div>

        {/* Bottom info bar — white card */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-4 pb-5">
          <div className="container-main">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row items-stretch">

              {/* Left: visa type + appointment */}
              <div className="px-6 py-4 border-b sm:border-b-0 sm:border-r border-gray-100 flex-shrink-0">
                <p className="text-xs text-gray-400 mb-0.5">
                  {visa.visaTypes[0].name.split('—')[0].trim()}
                </p>
                <p className="font-semibold text-gray-900 text-sm whitespace-nowrap">
                  Nhận visa trong {visa.stats.processingTime}
                </p>
              </div>

              {/* Middle: stats */}
              <div className="flex flex-1 divide-x divide-gray-100 overflow-x-auto scrollbar-hide">
                {[
                  { label: 'Xử lý', value: visa.stats.processingTime, icon: Clock },
                  { label: 'Hiệu lực', value: visa.stats.validity, icon: Globe },
                  { label: 'Nhập cảnh', value: visa.stats.entries, icon: RefreshCw },
                  { label: 'Tỷ lệ OK', value: visa.stats.successRate, icon: TrendingUp },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex-shrink-0 px-5 py-4 flex items-center gap-2">
                    <Icon size={14} className="text-brand-accent flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-400 leading-none mb-0.5">{label}</p>
                      <p className="text-sm font-bold text-gray-900 whitespace-nowrap">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: price + CTA */}
              <div className="flex items-center gap-4 px-5 py-3 border-t sm:border-t-0 sm:border-l border-gray-100 flex-shrink-0">
                <div className="hidden sm:block">
                  <p className="text-[10px] text-gray-400 leading-none mb-0.5">Phí dịch vụ từ</p>
                  <p className="text-lg font-bold text-brand-accent whitespace-nowrap">
                    {lowestPrice.toLocaleString('vi-VN')}đ
                  </p>
                </div>
                <Link
                  href={`/apply/${visa.slug}`}
                  className="btn-primary whitespace-nowrap px-6 py-3 text-sm"
                >
                  Đăng ký ngay →
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ── Key stats sticky bar (appears after scrolling past hero) ── */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-16 z-40">
        <div className="container-main px-4">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
            {[
              { icon: Clock, label: 'Xử lý', value: visa.stats.processingTime },
              { icon: Globe, label: 'Hiệu lực', value: visa.stats.validity },
              { icon: RefreshCw, label: 'Nhập cảnh', value: visa.stats.entries },
              { icon: TrendingUp, label: 'Thành công', value: visa.stats.successRate },
            ].map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                className={`flex items-center gap-2.5 px-5 py-4 flex-shrink-0 ${i < 3 ? 'border-r border-gray-200' : ''}`}
              >
                <Icon size={16} className="text-brand-accent flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 leading-none mb-0.5">{label}</p>
                  <p className="text-sm font-bold text-gray-900 whitespace-nowrap">{value}</p>
                </div>
              </div>
            ))}
            <div className="ml-auto flex-shrink-0 px-4 hidden md:flex items-center">
              <a href="tel:+84708880000" className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2">
                Gọi tư vấn ngay
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Client interactive content ── */}
      <VisaDetailClient visa={visa} relatedVisas={relatedVisas} />

    </main>
  );
}
