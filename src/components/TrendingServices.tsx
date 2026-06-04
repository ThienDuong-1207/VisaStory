'use client';

import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

const trendingCards = [
  { flag: '🇺🇸', title: 'Visa Mỹ B1/B2', time: '5-7 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Mỹ B1/B2' },
  { flag: '🇫🇷', title: 'Visa Schengen', time: '10-15 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Schengen (Châu Âu)' },
  { flag: '🇯🇵', title: 'Visa Nhật Bản', time: '5 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Nhật Bản' },
  { flag: '🇰🇷', title: 'Visa Hàn Quốc', time: '3-5 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Hàn Quốc' },
  { flag: '🇨🇳', title: 'Visa Trung Quốc', time: '4 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Trung Quốc' },
  { flag: '🇹🇼', title: 'Visa Đài Loan', time: '7 ngày', badge: 'Phổ biến', badgeColor: 'bg-brand-accent', visaType: 'Visa Đài Loan' },
  { flag: '📘', title: 'Passport thường', time: '7-10 ngày', badge: '', badgeColor: '', visaType: 'Passport thường' },
  { flag: '⚡', title: 'Passport khẩn', time: '1-3 ngày', badge: 'Khẩn', badgeColor: 'bg-red-500', visaType: 'Passport khẩn' },
];

export default function TrendingServices() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openModal } = useModal();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -300 : 300,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="section-padding bg-brand-primary border-b border-white/5">
      <div className="container-main">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Dịch vụ phổ biến</h2>
            <div className="inline-block px-3 py-1 bg-brand-accent rounded-full text-xs font-bold text-white">
              HOT
            </div>
          </div>

          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 hover:bg-brand-card rounded-lg transition-colors"
              aria-label="Scroll left"
            >
              <ChevronRight size={20} className="rotate-180" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 hover:bg-brand-card rounded-lg transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
        >
          {trendingCards.map((card, index) => (
            <button
              key={index}
              onClick={() => openModal(card.visaType)}
              className="flex-shrink-0 w-40 card-base text-center group cursor-pointer animate-fade-in-up hover:border-brand-accent/60 hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {card.flag}
              </div>

              <h3 className="text-base font-semibold text-white mb-2 line-clamp-2">
                {card.title}
              </h3>

              <p className="text-sm text-brand-text-secondary mb-3">{card.time}</p>

              {card.badge && (
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${card.badgeColor}`}>
                  {card.badge}
                </div>
              )}
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-brand-text-secondary mt-4 sm:hidden">
          ← Cuộn để xem thêm →
        </p>
      </div>
    </section>
  );
}
