import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, User, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, getBlogPost } from '@/lib/blogData';
import BlogCTA from './BlogCTA';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — AndyVisa`,
    description: post.excerpt,
  };
}

function renderContent(content: string) {
  return content.split('\n').map((line, i) => {
    if (line.startsWith('## ')) {
      return <h2 key={i} className="text-2xl font-bold text-gray-900 mt-10 mb-4">{line.slice(3)}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={i} className="text-xl font-semibold text-gray-800 mt-8 mb-3">{line.slice(4)}</h3>;
    }
    if (line.startsWith('- ')) {
      return (
        <li key={i} className="text-gray-600 ml-4 mb-1.5 list-disc">
          {line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}
        </li>
      );
    }
    if (/^\d+\./.test(line)) {
      return (
        <li key={i} className="text-gray-600 ml-4 mb-1.5 list-decimal">
          {line.replace(/^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '$1')}
        </li>
      );
    }
    if (line.trim() === '') return <div key={i} className="h-3" />;
    return (
      <p key={i} className="text-gray-600 leading-relaxed mb-3"
        dangerouslySetInnerHTML={{
          __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>'),
        }}
      />
    );
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Image */}
      <div className="relative h-72 sm:h-96 w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      <div className="container-main px-4 -mt-24 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Back */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Quay lại Blog
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${post.categoryColor}`}>
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-white/70">
              <User size={12} />{post.author}
            </span>
            <span className="text-xs text-white/70">{post.date}</span>
            <span className="flex items-center gap-1 text-xs text-white/70">
              <Clock size={12} />{post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8 leading-tight">
            {post.title}
          </h1>

          {/* Content */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 mb-10 shadow-card">
            <div className="prose-custom">
              {renderContent(post.content)}
            </div>
          </div>

          {/* CTA */}
          <BlogCTA />

          {/* Related Posts */}
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Bài viết liên quan</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((rp) => (
                  <Link
                    key={rp.id}
                    href={`/blog/${rp.slug}`}
                    className="group bg-white border border-gray-200 rounded-2xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-3 ${rp.categoryColor}`}>
                      {rp.category}
                    </span>
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand-accent transition-colors line-clamp-2">
                      {rp.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                      <Clock size={11} />{rp.readTime}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="h-16" />
        </div>
      </div>
    </main>
  );
}
