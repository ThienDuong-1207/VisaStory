import Link from 'next/link';
import Image from 'next/image';
import { Clock, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/blogData';

export const metadata = {
  title: 'Blog & Tin tức — AndyVisa',
  description: 'Cập nhật thông tin, kinh nghiệm và hướng dẫn xin visa mới nhất từ đội ngũ chuyên gia AndyVisa.',
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-orange-50/60 via-white to-white">
        <div className="container-main text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Blog & <span className="text-gradient">Tin tức</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Kinh nghiệm, hướng dẫn và cập nhật thông tin visa mới nhất
          </p>
        </div>
      </section>

      <section className="section-padding px-4">
        <div className="container-main space-y-12">
          {/* Featured Post */}
          <Link href={`/blog/${featured.slug}`} className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300">
              <div className="relative h-64 lg:h-auto min-h-64">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${featured.categoryColor}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-gray-400">Bài nổi bật</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 group-hover:text-brand-accent transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-500 mb-6 line-clamp-3">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                  <span className="flex items-center gap-1"><User size={12} />{featured.author}</span>
                  <span>{featured.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} />{featured.readTime}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-brand-accent font-semibold text-sm group-hover:gap-3 transition-all">
                  Đọc bài viết <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>

          {/* Grid Posts */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Bài viết mới nhất</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-3 w-fit ${post.categoryColor}`}>
                      {post.category}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-brand-accent transition-colors flex-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-100 pt-3">
                      <span className="flex items-center gap-1"><User size={11} />{post.author}</span>
                      <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
