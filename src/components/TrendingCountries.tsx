'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useModal } from '@/context/ModalContext';

interface Country {
  name: string;
  subtitle: string;
  visasProcessed: string;
  image: string;
  visaType: string;
  slug?: string; // links to /visa/[slug] if set
}

const TRENDING: Country[] = [
  {
    name: 'Mỹ (USA)',
    subtitle: 'Đặt lịch hẹn trong 30 ngày',
    visasProcessed: '61K+ Visas',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=420&fit=crop',
    visaType: 'Visa Mỹ B1/B2',
    slug: 'usa',
  },
  {
    name: 'Nhật Bản',
    subtitle: 'Nhận visa Thứ 5, 7 Tháng 5 2026',
    visasProcessed: '74K+ Visas',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=420&fit=crop',
    visaType: 'Visa Nhật Bản',
    slug: 'nhat-ban',
  },
  {
    name: 'Hàn Quốc',
    subtitle: 'Nhận visa Thứ 6, 8 Tháng 5 2026',
    visasProcessed: '52K+ Visas',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&h=420&fit=crop',
    visaType: 'Visa Hàn Quốc',
    slug: 'han-quoc',
  },
  {
    name: 'Singapore',
    subtitle: 'Nhận visa Thứ 4, 20 Tháng 5 2026',
    visasProcessed: '84K+ Visas',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=420&fit=crop',
    visaType: 'Visa Singapore',
  },
  {
    name: 'Châu Âu (Schengen)',
    subtitle: 'Nhận visa Thứ 4, 3 Tháng 6 2026',
    visasProcessed: '200K+ Visas',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&h=420&fit=crop',
    visaType: 'Visa Schengen (Châu Âu)',
    slug: 'schengen',
  },
];

const FAST_VISA: Country[] = [
  {
    name: 'Malaysia',
    subtitle: 'Nhận visa Thứ 7, 2 Tháng 5 2026',
    visasProcessed: '52K+ Visas',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&h=420&fit=crop',
    visaType: 'Visa Malaysia',
  },
  {
    name: 'Thái Lan',
    subtitle: 'Nhận visa Thứ 7, 2 Tháng 5 2026',
    visasProcessed: '70K+ Visas',
    image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&h=420&fit=crop',
    visaType: 'Visa Thái Lan',
  },
  {
    name: 'Đài Loan',
    subtitle: 'Nhận visa Thứ 7, 2 Tháng 5 2026',
    visasProcessed: '27K+ Visas',
    image: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?w=600&h=420&fit=crop',
    visaType: 'Visa Đài Loan',
    slug: 'dai-loan',
  },
  {
    name: 'Indonesia (Bali)',
    subtitle: 'Nhận visa Thứ 7, 2 Tháng 5 2026',
    visasProcessed: '61K+ Visas',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=420&fit=crop',
    visaType: 'Visa Indonesia',
  },
  {
    name: 'Trung Quốc',
    subtitle: 'Nhận visa Thứ 7, 2 Tháng 5 2026',
    visasProcessed: '45K+ Visas',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&h=420&fit=crop',
    visaType: 'Visa Trung Quốc',
    slug: 'trung-quoc',
  },
];

const cardClass =
  'group text-left w-full flex flex-col rounded-xl overflow-hidden bg-white hover:shadow-md transition-all duration-300 cursor-pointer';
const cardStyle = { boxShadow: '0 1px 4px rgba(0,0,0,0.08)' };

function CardInner({ country }: { country: Country }) {
  return (
    <>
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={country.image}
          alt={country.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2 py-0.5 bg-black/60 backdrop-blur-sm rounded-md text-[11px] font-semibold text-white leading-5">
            {country.visasProcessed}
          </span>
        </div>
      </div>
      <div className="px-3 py-3">
        <p className="font-bold text-gray-900 text-sm leading-tight group-hover:text-brand-accent transition-colors">
          {country.name}
        </p>
        <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">{country.subtitle}</p>
      </div>
    </>
  );
}

function CountryCard({ country }: { country: Country }) {
  const { openModal } = useModal();

  if (country.slug) {
    return (
      <Link href={`/visa/${country.slug}`} className={cardClass} style={cardStyle}>
        <CardInner country={country} />
      </Link>
    );
  }

  return (
    <button onClick={() => openModal(country.visaType)} className={cardClass} style={cardStyle}>
      <CardInner country={country} />
    </button>
  );
}

export default function TrendingCountries() {
  return (
    <section className="section-padding bg-white border-b border-gray-100">
      <div className="container-main space-y-14">
        {/* Trending */}
        <div>
          <div className="mb-7">
            <div className="section-badge">Phổ biến nhất</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Điểm đến phổ biến</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRENDING.map((country) => (
              <CountryCard key={country.name} country={country} />
            ))}
          </div>
        </div>

        {/* Fast Visa */}
        <div>
          <div className="mb-7">
            <div className="flex items-center gap-2 mb-1">
              <span className="section-badge !mb-0">Visa nhanh</span>
              <span className="px-3 py-1.5 bg-brand-gold text-white text-xs font-bold rounded-full">HOT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Visa trong 24 Giờ</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {FAST_VISA.map((country) => (
              <CountryCard key={country.name} country={country} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
