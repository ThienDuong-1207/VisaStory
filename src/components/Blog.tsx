'use client';

const blogArticles = [
  {
    id: '1',
    title: '10 Điều Cần Biết Trước Khi Xin Visa Mỹ',
    excerpt: 'Hướng dẫn chi tiết về các yêu cầu, thủ tục và lưu ý quan trọng khi xin visa Mỹ B1/B2.',
    category: 'Visa Mỹ',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=300&fit=crop',
    date: '15 tháng 4, 2026',
    slug: 'dieu-can-biet-visa-my',
    readTime: '5 phút đọc',
  },
  {
    id: '2',
    title: 'Quy Trình Xin Visa Schengen Chi Tiết 2026',
    excerpt: 'Tất cả những gì bạn cần biết để xin visa Schengen bao gồm yêu cầu tài chính, bảo hiểm, v.v.',
    category: 'Visa Châu Âu',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
    date: '12 tháng 4, 2026',
    slug: 'visa-schengen-chi-tiet',
    readTime: '7 phút đọc',
  },
  {
    id: '3',
    title: 'Hướng Dẫn Cấp Passport Khẩn Cấp 1-3 Ngày',
    excerpt: 'Cách chuẩn bị hồ sơ và thủ tục cấp passport khẩn cấp với thời gian nhanh nhất.',
    category: 'Passport',
    image: 'https://images.unsplash.com/photo-1548591528-5b87b4c5d4fd?w=500&h=300&fit=crop',
    date: '8 tháng 4, 2026',
    slug: 'passport-khan-cap',
    readTime: '4 phút đọc',
  },
];

export default function Blog() {
  return (
    <section className="section-padding bg-[#FAFAF5] border-t border-gray-100">
      <div className="container-main">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-badge">Kiến thức hữu ích</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">Blog & Tin tức</h2>
            <p className="text-gray-500">Cập nhật thông tin, kinh nghiệm và mẹo xin visa mới nhất</p>
          </div>
          <a href="/blog" className="hidden sm:block btn-secondary text-sm px-5 py-2.5 flex-shrink-0">
            Xem tất cả →
          </a>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {blogArticles.map((article, index) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-card overflow-hidden flex flex-col hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-full h-48 overflow-hidden relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 bg-brand-gold-light text-brand-gold-dark border border-brand-gold/30 rounded-full text-xs font-semibold">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400">{article.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 flex-1 leading-snug group-hover:text-brand-accent transition-colors">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="text-xs text-gray-400">{article.date}</span>
                  <a
                    href={`/blog/${article.slug}`}
                    className="text-brand-accent hover:text-brand-accent-dark text-sm font-semibold transition-colors"
                  >
                    Đọc tiếp →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile: show all button */}
        <div className="text-center sm:hidden">
          <a href="/blog" className="btn-secondary text-sm">
            Xem tất cả bài viết
          </a>
        </div>
      </div>
    </section>
  );
}
