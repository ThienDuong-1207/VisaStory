'use client';

import { Zap, Clock, Shield } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const TIERS = [
  {
    icon: Shield,
    emoji: '🆘',
    label: 'Mất giấy tờ',
    title: 'Mất Passport',
    desc: 'Hỗ trợ làm lại hộ chiếu khi bị mất, hỏng hoặc hết hạn. Thủ tục nhanh gọn, đầy đủ.',
    time: '7–10 ngày',
    highlight: false,
    visaType: 'Passport thường',
  },
  {
    icon: Clock,
    emoji: '⚡',
    label: 'Ưu tiên',
    title: 'Xử lý Nhanh',
    desc: 'Hồ sơ được đưa vào hàng ưu tiên, rút ngắn thời gian chờ đáng kể.',
    time: '5–7 ngày',
    highlight: false,
    visaType: 'Passport thường',
  },
  {
    icon: Zap,
    emoji: '🔥',
    label: 'Khẩn cấp',
    title: 'Khẩn Cấp',
    desc: 'Dành cho trường hợp đặc biệt gấp. Đội ngũ làm việc ngoài giờ để kịp deadline của bạn.',
    time: '1–3 ngày',
    highlight: true,
    visaType: 'Passport khẩn',
  },
];

export default function FastVisaService() {
  const { openModal } = useModal();

  return (
    <section className="relative bg-[#0E0E0E] overflow-hidden py-20 px-4">

      {/* Wave lines background — SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={i}
            d={`M-200,${120 + i * 60} C200,${80 + i * 60} 600,${160 + i * 60} 1000,${100 + i * 60} S1400,${140 + i * 60} 1800,${110 + i * 60}`}
            fill="none"
            stroke={`rgba(200,150,12,${0.15 - i * 0.01})`}
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Glow orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-main relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-gold/70 text-xs font-bold tracking-[0.25em] uppercase mb-3">
            INTRODUCING
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/60 text-sm mb-6">
            Dịch vụ nhanh nhất của AndyVisa
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Hồ Sơ{' '}
            <span
              className="font-black"
              style={{
                background: 'linear-gradient(135deg, #C8960C 0%, #F5D060 50%, #C8960C 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              <Zap
                size={48}
                className="inline-block mb-1 mr-1"
                style={{ color: '#C8960C', fill: '#C8960C' }}
              />
              KHẨN
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.label}
                className={`relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 cursor-pointer group
                  hover:-translate-y-1.5
                  ${tier.highlight
                    ? 'bg-[#1A1408] border border-brand-gold/40 hover:border-brand-gold/80 shadow-[0_0_40px_rgba(200,150,12,0.15)] hover:shadow-[0_0_60px_rgba(200,150,12,0.30)]'
                    : 'bg-[#161616] border border-white/8 hover:border-white/30 hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
                  }`}
                onClick={() => openModal(tier.visaType)}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-gold text-[#0E0E0E] text-xs font-bold rounded-full whitespace-nowrap">
                    Phổ biến nhất
                  </div>
                )}

                {/* Icon area */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-300
                  group-hover:scale-110
                  ${tier.highlight
                    ? 'bg-brand-gold/20 group-hover:bg-brand-gold/35'
                    : 'bg-white/5 group-hover:bg-white/10'
                  }`}>
                  {tier.emoji}
                </div>

                {/* Label */}
                <div>
                  <span className={`text-xs font-bold tracking-widest uppercase
                    ${tier.highlight ? 'text-brand-gold' : 'text-white/40'}`}>
                    {tier.label}
                  </span>
                  <h3 className={`text-xl font-bold mt-1 transition-colors duration-300
                    ${tier.highlight ? 'text-white group-hover:text-brand-gold' : 'text-white group-hover:text-white/90'}`}>
                    {tier.title}
                  </h3>
                  <p className="text-white/50 text-sm mt-2 leading-relaxed">{tier.desc}</p>
                </div>

                {/* Time */}
                <div className={`flex items-center gap-2 mt-auto pt-4 border-t
                  ${tier.highlight ? 'border-brand-gold/20' : 'border-white/8'}`}>
                  <Icon size={14} className={tier.highlight ? 'text-brand-gold' : 'text-white/40'} />
                  <span className={`text-sm font-semibold ${tier.highlight ? 'text-brand-gold' : 'text-white/60'}`}>
                    {tier.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button
            onClick={() => openModal('Passport khẩn')}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-full font-bold text-[#0E0E0E] transition-all duration-300 hover:scale-[1.03]"
            style={{
              background: 'linear-gradient(135deg, #C8960C 0%, #F5D060 50%, #C8960C 100%)',
              boxShadow: '0 0 40px rgba(200,150,12,0.4), 0 4px 16px rgba(0,0,0,0.4)',
            }}
          >
            <Zap size={18} fill="currentColor" />
            Đăng ký Hồ Sơ Khẩn Ngay
          </button>
        </div>

      </div>
    </section>
  );
}
