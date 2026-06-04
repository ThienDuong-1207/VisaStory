'use client';

import { useEffect, useRef, useState } from 'react';

const statistics = [
  { number: 10000, suffix: '+', label: 'Khách hàng\nđã tin tưởng' },
  { number: 97, suffix: '%', label: 'Hồ sơ\nthành công' },
  { number: 50, suffix: '+', label: 'Quốc gia\nhỗ trợ' },
  { number: 10, suffix: ' năm', label: 'Kinh nghiệm\nchuyên môn' },
];

function CountUpNumber({ endValue, suffix }: { endValue: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let id: number;
    const start = Date.now();
    const duration = 2000;
    const animate = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(endValue * eased));
      if (progress < 1) id = requestAnimationFrame(animate);
    };
    id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [hasStarted, endValue]);

  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-bold text-brand-gold mb-2">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function Statistics() {
  return (
    /* 🇻🇳 Gradient burgundy → gold — màu cờ Tổ quốc */
    <section className="py-14 bg-gradient-to-r from-brand-accent via-[#7A1530] to-brand-gold relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-gold/20 rounded-full blur-2xl" />
      </div>

      <div className="container-main px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat, index) => (
            <div
              key={index}
              className="text-center lg:border-r lg:border-white/20 last:lg:border-r-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CountUpNumber endValue={stat.number} suffix={stat.suffix} />
              <p className="text-sm text-white/70 whitespace-pre-line leading-relaxed">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
