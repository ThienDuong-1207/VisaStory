'use client';

import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const CREDENTIALS = [
  '10+ năm kinh nghiệm tư vấn visa & hộ chiếu',
  'Hơn 10.000 khách hàng tin tưởng trên toàn quốc',
  'Tỷ lệ hồ sơ thành công 97% — cam kết hoàn tiền',
  'Đối tác chính thức với các đại sứ quán & lãnh sự quán',
];

export default function FounderSection() {
  const { openModal } = useModal();

  return (
    <section className="section-padding bg-brand-gold-light/50 border-y border-brand-gold/25">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">

          {/* Photo — left col */}
          <div className="lg:col-span-2 flex justify-center lg:justify-start">
            <div className="relative w-72 sm:w-80 lg:w-full max-w-xs lg:max-w-none">
              {/* Photo card */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl"
                style={{ aspectRatio: '4/5' }}>
                <Image
                  src="/banners/Andy_2.jpg"
                  alt="Andy Nguyễn — Founder AndyVisa"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 320px, 400px"
                  priority
                />
                {/* Subtle gradient at bottom for badge readability */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Floating badge — bottom of photo */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm leading-none">10+</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm leading-tight">Năm kinh nghiệm</p>
                    <p className="text-xs text-gray-400 mt-0.5">Visa & Passport chuyên nghiệp</p>
                  </div>
                </div>
              </div>

              {/* Verified badge — top right */}
              <div className="absolute -top-3 -right-3 bg-white border border-orange-100 rounded-full px-3 py-1.5 shadow-md flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-gray-700">Đang hoạt động</span>
              </div>
            </div>
          </div>

          {/* Content — right col */}
          <div className="lg:col-span-3">
            <div className="section-badge">Về Founder</div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 leading-tight">
              Andy Nguyễn
            </h2>
            <p className="text-brand-accent font-semibold mb-5">
              Nhà sáng lập & Chuyên gia Tư vấn Visa
            </p>

            <blockquote className="relative border-l-4 border-brand-accent pl-5 mb-8">
              <p className="text-gray-600 leading-relaxed italic">
                &ldquo;Mỗi tấm visa là một cánh cửa mở ra cơ hội. Tôi và đội ngũ AndyVisa cam kết đồng hành cùng bạn — từ bước chuẩn bị hồ sơ đầu tiên cho đến khi bạn cầm visa trên tay.&rdquo;
              </p>
            </blockquote>

            <ul className="space-y-3 mb-8">
              {CREDENTIALS.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-accent flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openModal()}
                className="btn-primary"
              >
                Đặt lịch tư vấn với Andy
              </button>
              <a
                href="/contact"
                className="btn-secondary"
              >
                Tìm hiểu thêm
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
