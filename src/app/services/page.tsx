'use client';

import { useState, useEffect } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const CATEGORIES = [
  { key: 'all', label: 'Tất cả' },
  { key: 'us', label: '🇺🇸 Visa Mỹ' },
  { key: 'eu', label: '🌍 Visa Châu Âu' },
  { key: 'asia', label: '🌏 Visa Châu Á' },
  { key: 'passport', label: '📘 Passport' },
];

const SERVICES = [
  {
    flag: '🇺🇸', title: 'Visa Mỹ B1/B2', category: 'us',
    time: '5-7 ngày', price: 'Từ 3.500.000đ',
    badge: 'Phổ biến', badgeColor: 'bg-brand-accent',
    desc: 'Visa du lịch và thương mại Mỹ dành cho cá nhân và doanh nghiệp.',
    visaType: 'Visa Mỹ B1/B2',
  },
  {
    flag: '🇺🇸', title: 'Visa Mỹ EB-5 (Đầu tư)', category: 'us',
    time: '12-18 tháng', price: 'Từ 50.000.000đ',
    badge: 'VIP', badgeColor: 'bg-yellow-500',
    desc: 'Chương trình đầu tư định cư Mỹ với mức đầu tư tối thiểu 800.000 USD.',
    visaType: 'Visa Mỹ EB-5 (Đầu tư)',
  },
  {
    flag: '🇺🇸', title: 'Visa Mỹ F-1 (Du học)', category: 'us',
    time: '3-5 ngày', price: 'Từ 4.000.000đ',
    badge: '', badgeColor: '',
    desc: 'Visa du học Mỹ cho sinh viên được chấp nhận vào trường đại học Mỹ.',
    visaType: 'Visa Mỹ F-1 (Du học)',
  },
  {
    flag: '🇪🇺', title: 'Visa Schengen', category: 'eu',
    time: '10-15 ngày', price: 'Từ 2.500.000đ',
    badge: 'Phổ biến', badgeColor: 'bg-brand-accent',
    desc: 'Visa đi lại tự do trong 26 quốc gia thuộc khu vực Schengen.',
    visaType: 'Visa Schengen (Châu Âu)',
  },
  {
    flag: '🇵🇹', title: 'Golden Visa Bồ Đào Nha', category: 'eu',
    time: '6-12 tháng', price: 'Từ 80.000.000đ',
    badge: 'VIP', badgeColor: 'bg-yellow-500',
    desc: 'Chương trình định cư Châu Âu qua đầu tư vào Bồ Đào Nha.',
    visaType: 'Visa Schengen (Châu Âu)',
  },
  {
    flag: '🇬🇧', title: 'Visa Anh Quốc', category: 'eu',
    time: '15-20 ngày', price: 'Từ 3.000.000đ',
    badge: '', badgeColor: '',
    desc: 'Visa tham quan, du lịch và thăm thân tại Vương quốc Anh.',
    visaType: 'Visa Schengen (Châu Âu)',
  },
  {
    flag: '🇯🇵', title: 'Visa Nhật Bản', category: 'asia',
    time: '5 ngày', price: 'Từ 1.800.000đ',
    badge: 'Phổ biến', badgeColor: 'bg-brand-accent',
    desc: 'Visa du lịch, công tác và thăm thân tại Nhật Bản.',
    visaType: 'Visa Nhật Bản',
  },
  {
    flag: '🇰🇷', title: 'Visa Hàn Quốc', category: 'asia',
    time: '3-5 ngày', price: 'Từ 1.500.000đ',
    badge: 'Phổ biến', badgeColor: 'bg-brand-accent',
    desc: 'Visa du lịch và công tác Hàn Quốc, thủ tục đơn giản nhanh chóng.',
    visaType: 'Visa Hàn Quốc',
  },
  {
    flag: '🇨🇳', title: 'Visa Trung Quốc', category: 'asia',
    time: '4 ngày', price: 'Từ 1.200.000đ',
    badge: '', badgeColor: '',
    desc: 'Visa du lịch, thương mại và quá cảnh tại Trung Quốc.',
    visaType: 'Visa Trung Quốc',
  },
  {
    flag: '🇹🇼', title: 'Visa Đài Loan', category: 'asia',
    time: '7 ngày', price: 'Từ 1.000.000đ',
    badge: '', badgeColor: '',
    desc: 'Visa tham quan, du lịch và công tác tại Đài Loan.',
    visaType: 'Visa Đài Loan',
  },
  {
    flag: '📘', title: 'Passport thường', category: 'passport',
    time: '7-10 ngày', price: 'Từ 500.000đ',
    badge: '', badgeColor: '',
    desc: 'Dịch vụ làm passport mới, gia hạn hoặc bổ sung trang cho hộ chiếu.',
    visaType: 'Passport thường',
  },
  {
    flag: '⚡', title: 'Passport khẩn', category: 'passport',
    time: '1-3 ngày', price: 'Từ 1.500.000đ',
    badge: 'Khẩn', badgeColor: 'bg-red-500',
    desc: 'Cấp hộ chiếu khẩn cấp trong 1-3 ngày cho trường hợp đặc biệt gấp.',
    visaType: 'Passport khẩn',
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { openModal } = useModal();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat && CATEGORIES.some((c) => c.key === cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const filtered = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-orange-50/60 via-white to-white">
        <div className="container-main text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Dịch vụ <span className="text-gradient">Visa & Passport</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Đa dạng gói dịch vụ, xử lý nhanh chóng — tỷ lệ thành công 97%
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 py-4 shadow-sm">
        <div className="container-main">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-brand-accent text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:text-brand-accent hover:bg-orange-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding px-4">
        <div className="container-main">
          <p className="text-gray-400 text-sm mb-8">
            {filtered.length} dịch vụ
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-card flex flex-col hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${(index % 6) * 0.06}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{service.flag}</span>
                  {service.badge && (
                    <span className={`${service.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 mb-4 flex-1 leading-relaxed">{service.desc}</p>

                <div className="flex items-center justify-between text-sm border-t border-gray-100 pt-4 mb-4">
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <Clock size={14} />
                    {service.time}
                  </span>
                  <span className="text-brand-accent font-semibold">{service.price}</span>
                </div>

                <button
                  onClick={() => openModal(service.visaType)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-brand-accent text-brand-accent rounded-xl hover:bg-brand-accent hover:text-white transition-all duration-200 text-sm font-semibold"
                >
                  Tư vấn ngay
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-20">
        <div className="container-main">
          <div className="bg-brand-gold-light border border-brand-gold/30 rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold text-gray-900 mb-2">
              Không thấy dịch vụ bạn cần?
            </p>
            <p className="text-gray-500 mb-6">
              Liên hệ trực tiếp để được tư vấn miễn phí cho trường hợp đặc biệt
            </p>
            <button onClick={() => openModal()} className="btn-primary">
              Tư vấn miễn phí
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
