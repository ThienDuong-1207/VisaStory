'use client';

const testimonials = [
  {
    id: '1',
    author: 'Nguyễn Văn A',
    location: 'Hà Nội',
    service: 'Visa Mỹ',
    rating: 5,
    text: 'Dịch vụ rất chuyên nghiệp! Team AndyVisa hỗ trợ tôi từ đầu đến cuối. Visa được phê duyệt trong thời hạn kỳ vọng.',
    initials: 'NA',
    avatarColor: 'bg-brand-accent-light text-brand-accent',
  },
  {
    id: '2',
    author: 'Trần Thị B',
    location: 'TP.HCM',
    service: 'Visa Schengen',
    rating: 5,
    text: 'Quá tuyệt vời! Các bạn rất chu đáo và tỉ mỉ. Tôi đã nhận được visa Schengen mà không gặp bất kỳ vấn đề gì.',
    initials: 'TB',
    avatarColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: '3',
    author: 'Lê Văn C',
    location: 'Đà Nẵng',
    service: 'Passport khẩn',
    rating: 5,
    text: 'Giải pháp tuyệt vời cho người có thời hạn gấp. Mình cần passport trong 2 ngày và AndyVisa đã hoàn thành được!',
    initials: 'LC',
    avatarColor: 'bg-purple-100 text-purple-700',
  },
  {
    id: '4',
    author: 'Phạm Thị D',
    location: 'Hải Phòng',
    service: 'Visa Nhật',
    rating: 5,
    text: 'Hài lòng với dịch vụ. Team hỗ trợ nhanh chóng, tài liệu được chuẩn bị kỹ lưỡng. Recommend cho bạn bè!',
    initials: 'PD',
    avatarColor: 'bg-green-100 text-green-700',
  },
];

const ratingBreakdown = [
  { star: 5, pct: 87 },
  { star: 4, pct: 10 },
  { star: 3, pct: 2 },
  { star: 2, pct: 1 },
  { star: 1, pct: 0 },
];

function StarRow({ filled }: { filled: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < filled ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-padding bg-white border-b border-gray-100">
      <div className="container-main">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="section-badge">Đánh giá khách hàng</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Khách hàng nói về chúng tôi
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Hơn 10.000+ khách hàng đã tin tưởng AndyVisa để xử lý đơn visa của họ
          </p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              className="card-base animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <StarRow filled={t.rating} />

              <p className="text-gray-600 my-4 leading-relaxed text-sm">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${t.avatarColor} rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.author}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 bg-brand-gold-light text-brand-gold-dark rounded-full font-semibold border border-brand-gold/30">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating panel */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-card p-6 flex flex-col sm:flex-row items-center gap-6">
          {/* Score */}
          <div className="text-center flex-shrink-0">
            <div className="text-5xl font-bold text-gray-900 mb-1">4.9</div>
            <StarRow filled={5} />
            <p className="text-xs text-gray-400 mt-1.5">2,847 đánh giá Google</p>
          </div>

          <div className="hidden sm:block w-px self-stretch bg-gray-100" />

          {/* Breakdown bars */}
          <div className="flex-1 space-y-2 w-full sm:w-auto">
            {ratingBreakdown.map(({ star, pct }) => (
              <div key={star} className="flex items-center gap-2.5 text-sm">
                <span className="text-xs text-gray-500 w-3 text-right flex-shrink-0">{star}</span>
                <svg className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-gray-400 w-8 flex-shrink-0">{pct}%</span>
              </div>
            ))}
          </div>

          <div className="flex-shrink-0">
            <button className="btn-secondary text-sm px-5 py-2.5">Xem thêm đánh giá</button>
          </div>
        </div>
      </div>
    </section>
  );
}
