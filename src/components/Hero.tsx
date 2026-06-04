'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, ChevronDown, Star, CheckCircle, TrendingUp } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const quickTags = [
  { emoji: '🇺🇸', text: 'Visa Mỹ', visaType: 'Visa Mỹ B1/B2' },
  { emoji: '🌍', text: 'Châu Âu', visaType: 'Visa Schengen (Châu Âu)' },
  { emoji: '🇯🇵', text: 'Nhật Bản', visaType: 'Visa Nhật Bản' },
  { emoji: '🇰🇷', text: 'Hàn Quốc', visaType: 'Visa Hàn Quốc' },
  { emoji: '🇨🇳', text: 'Trung Quốc', visaType: 'Visa Trung Quốc' },
  { emoji: '📘', text: 'Passport khẩn', visaType: 'Passport khẩn' },
];

const visaTypes = ['Visa Mỹ', 'Visa Châu Âu', 'Visa Châu Á', 'Passport'];

export default function Hero() {
  const [visaType, setVisaType] = useState('Visa Mỹ');
  const [showDropdown, setShowDropdown] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const { openModal } = useModal();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    openModal(visaType);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * -16, y: (x - 0.5) * 16 });
    setGlare({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50 });
  };

  return (
    <section className="pt-28 pb-16 px-4 relative overflow-hidden bg-gradient-to-b from-[#FBF8F3] via-white to-white">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-brand-accent/8 to-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-orange-50/30 rounded-full blur-3xl" />
      </div>

      <div className="container-main relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">

          {/* ── LEFT ── */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-gold-light border border-brand-gold/40 rounded-full text-sm font-semibold text-brand-accent mb-5 animate-fade-in-down">
              <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              Tỷ lệ duyệt 97% — Cam kết hoàn tiền nếu thất bại
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-gray-900 mb-4 leading-[1.1] animate-fade-in-down"
              style={{ animationDelay: '0.05s' }}
            >
              10.000 hồ sơ đã được duyệt.
              <br />
              <span className="text-gradient">Của bạn là tiếp theo.</span>
            </h1>

            <p
              className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-7 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              Tỷ lệ thành công 97% · Cam kết hoàn tiền · Xử lý 1–7 ngày
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="max-w-xl mx-auto lg:mx-0 mb-5 animate-fade-in-up"
              style={{ animationDelay: '0.15s' }}
            >
              <div className="bg-white border border-gray-200 rounded-full p-2 flex items-center gap-2 shadow-elevation-2 focus-within:ring-2 focus-within:ring-brand-accent/25 focus-within:border-brand-accent transition-all duration-300">
                <div className="flex-1 flex items-center gap-2.5 px-3 min-w-0">
                  <Search size={17} className="text-gray-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Bạn muốn làm visa đi đâu?"
                    className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none text-sm sm:text-base border-0 ring-0 p-0 focus:ring-0 min-w-0"
                  />
                </div>
                <div className="h-5 w-px bg-gray-200 hidden sm:block flex-shrink-0" />
                <div className="relative flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-1.5 px-3 py-2 text-gray-600 text-sm whitespace-nowrap hover:text-brand-accent rounded-full transition-colors"
                  >
                    {visaType}
                    <ChevronDown size={13} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  {showDropdown && (
                    <div className="absolute top-full right-0 mt-2 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-elevation-3 min-w-48 z-20 animate-fade-in-down">
                      {visaTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => { setVisaType(type); setShowDropdown(false); }}
                          className={`w-full text-left px-4 py-3 text-sm hover:bg-brand-accent-light hover:text-brand-accent transition-colors ${visaType === type ? 'bg-orange-50 text-brand-accent font-semibold' : 'text-gray-700'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button type="submit" className="btn-primary text-sm font-semibold whitespace-nowrap flex-shrink-0 !px-5 !py-2.5">
                  Tư vấn miễn phí →
                </button>
              </div>
            </form>

            {/* Secondary CTA */}
            <div
              className="flex items-center gap-3 justify-center lg:justify-start mb-5 animate-fade-in-up"
              style={{ animationDelay: '0.17s' }}
            >
              <a href="/services" className="btn-secondary text-sm !px-5 !py-2.5">
                Xem dịch vụ
              </a>
              <span className="text-xs text-gray-400">hoặc gọi</span>
              <a href="tel:+84708880000" className="text-sm font-semibold text-brand-accent hover:underline">
                070.888.xxxx
              </a>
            </div>

            {/* Quick Tags */}
            <div
              className="flex flex-wrap gap-2 justify-center lg:justify-start animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              {quickTags.map((tag) => (
                <button
                  key={tag.text}
                  onClick={() => openModal(tag.visaType)}
                  className="px-3.5 py-1.5 border border-gray-200 rounded-full hover:border-brand-accent hover:bg-brand-accent-light hover:text-brand-accent text-gray-600 text-sm bg-white shadow-sm hover:scale-[1.03] transition-all duration-200"
                >
                  <span className="mr-1">{tag.emoji}</span>{tag.text}
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT — 3D Tilt + Andy Photo ── */}
          <div
            className="hidden lg:block flex-shrink-0 animate-fade-in-up"
            style={{
              animationDelay: '0.1s',
              perspective: '1000px',
              /* extra padding so floating badges don't get clipped */
              padding: '28px 44px 28px 44px',
              margin: '-28px -44px -28px -44px',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="relative w-72"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* ── Photo card ── */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  aspectRatio: '3/4',
                  boxShadow: `
                    ${-tilt.y * 2}px ${tilt.x * 2}px 48px rgba(0,0,0,0.18),
                    0 24px 64px rgba(0,0,0,0.10)
                  `,
                  transition: 'box-shadow 0.15s ease-out',
                }}
              >
                <Image
                  src="/banners/Andy_2.jpg"
                  alt="Andy Nguyễn — Founder AndyVisa"
                  fill
                  className="object-cover object-top"
                  sizes="288px"
                  priority
                />

                {/* Glare overlay */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.22) 0%, transparent 60%)`,
                    transition: 'background 0.08s ease-out',
                    mixBlendMode: 'overlay',
                  }}
                />

                {/* Bottom gradient */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

                {/* Stars badge — bottom inside photo */}
                <div className="absolute bottom-4 left-3 right-3">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2 shadow-md">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={11} className="text-amber-400" fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-[11px] font-bold text-gray-900">4.9/5 · 2,847 đánh giá Google</p>
                  </div>
                </div>
              </div>

              {/* ── Floating badge: 97% — left ── */}
              <div
                className="absolute -left-12 top-1/3 animate-float"
                style={{ animationDelay: '0s' }}
              >
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3">
                  <div className="text-2xl font-bold text-brand-accent leading-none">97%</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">Tỷ lệ thành công</div>
                </div>
              </div>

              {/* ── Floating badge: approved — right ── */}
              <div
                className="absolute -right-14 top-20 animate-float"
                style={{ animationDelay: '0.8s' }}
              >
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CheckCircle size={12} className="text-green-500" />
                    <span className="text-[11px] font-semibold text-gray-600">Vừa được duyệt</span>
                  </div>
                  <p className="text-xs font-bold text-gray-900">Visa Mỹ · Nguyễn V.A</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">2 giờ trước</p>
                </div>
              </div>

              {/* ── Floating badge: hot — top center ── */}
              <div
                className="absolute -top-5 left-1/2 -translate-x-1/2 animate-float"
                style={{ animationDelay: '1.4s' }}
              >
                <div className="bg-brand-accent text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <TrendingUp size={11} />
                  Visa Mỹ đang hot
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
