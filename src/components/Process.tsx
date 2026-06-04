'use client';

import { MessageCircle, FileText, Send, Trophy } from 'lucide-react';

const processSteps = [
  {
    icon: MessageCircle,
    title: 'Tư vấn miễn phí',
    desc: 'Chuyên viên tư vấn hồ sơ và lộ trình phù hợp với từng người',
    color: 'bg-brand-accent',
    lightBg: 'bg-brand-accent-light',
    textColor: 'text-brand-accent',
    borderColor: 'border-brand-accent/20',
  },
  {
    icon: FileText,
    title: 'Chuẩn bị hồ sơ',
    desc: 'Hỗ trợ soạn thảo và kiểm tra hồ sơ đúng, đủ, chuẩn xác',
    color: 'bg-blue-500',
    lightBg: 'bg-blue-50',
    textColor: 'text-blue-500',
    borderColor: 'border-blue-100',
  },
  {
    icon: Send,
    title: 'Nộp & Theo dõi',
    desc: 'Nộp hồ sơ và cập nhật tiến độ realtime qua Zalo/Email',
    color: 'bg-purple-500',
    lightBg: 'bg-purple-50',
    textColor: 'text-purple-500',
    borderColor: 'border-purple-100',
  },
  {
    icon: Trophy,
    title: 'Nhận kết quả',
    desc: 'Nhận visa thành công và hỗ trợ sau dịch vụ nếu cần',
    color: 'bg-green-500',
    lightBg: 'bg-green-50',
    textColor: 'text-green-500',
    borderColor: 'border-green-100',
  },
];

export default function Process() {
  return (
    <section className="section-padding bg-[#FAFAF5] border-y border-gray-100">
      <div className="container-main">
        <div className="text-center mb-14">
          <div className="section-badge">Quy trình làm việc</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Đơn giản — Chỉ 4 bước
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Chúng tôi xử lý toàn bộ thủ tục, bạn chỉ cần cung cấp hồ sơ cơ bản
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-10 left-[calc(12.5%+2rem)] right-[calc(12.5%+2rem)] h-px z-0">
            <div className="w-full h-full bg-gradient-to-r from-brand-accent/30 via-purple-200 to-green-200" />
          </div>

          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative z-10 flex flex-col items-center text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-5">
                  <div className={`w-20 h-20 ${step.lightBg} border-2 ${step.borderColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-card`}>
                    <Icon size={30} className={step.textColor} />
                  </div>
                  <div className={`absolute -top-2.5 -right-2.5 w-7 h-7 ${step.color} text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm`}>
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-44 mx-auto">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
