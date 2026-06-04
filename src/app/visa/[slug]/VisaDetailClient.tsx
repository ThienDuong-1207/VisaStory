'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronDown, Check, Clock, Globe, RefreshCw,
  Phone, MessageCircle, Shield, Star, Award,
  FileText, Users, Zap, ChevronRight,
} from 'lucide-react';
import { useModal } from '@/context/ModalContext';
import type { VisaDetail, VisaType, DocumentGroup, FAQ, ReviewItem } from '@/lib/visaData';

/* ─────────────────────────────────────────
   Visa type tab + pricing card
───────────────────────────────────────── */
function VisaTypeCard({ vt, slug }: { vt: VisaType; slug: string }) {
  const { openModal } = useModal();
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-card flex flex-col gap-4">
      {/* Price + badges */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400 mb-1">Phí dịch vụ từ</p>
          <p className="text-3xl font-bold text-brand-accent">{vt.price}</p>
        </div>
        {vt.isPopular && (
          <span className="px-3 py-1 bg-orange-50 text-brand-accent text-xs font-bold rounded-full border border-orange-200">
            Phổ biến
          </span>
        )}
      </div>

      {/* Key stats row */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: Clock, label: 'Thời gian xử lý', value: vt.processingTime },
          { icon: Globe, label: 'Hiệu lực', value: vt.validity },
          { icon: RefreshCw, label: 'Số lần nhập cảnh', value: vt.entries },
          { icon: Award, label: 'Thời gian lưu trú', value: vt.stayDuration },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-2 p-3 bg-gray-50 rounded-xl">
            <Icon size={14} className="text-brand-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] text-gray-400 leading-tight">{label}</p>
              <p className="text-xs font-semibold text-gray-800 leading-snug">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Dịch vụ bao gồm</p>
        {vt.features.map((f) => (
          <div key={f} className="flex items-start gap-2">
            <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check size={10} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-600">{f}</span>
          </div>
        ))}
      </div>

      {/* Note */}
      {vt.note && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          ⚠️ {vt.note}
        </p>
      )}

      <Link
        href={`/apply/${slug}`}
        className="btn-primary w-full text-center mt-auto block"
      >
        Đăng ký hồ sơ ngay →
      </Link>
      <button
        onClick={() => openModal(vt.name)}
        className="w-full text-center text-sm text-brand-accent font-semibold hover:underline"
      >
        Tư vấn miễn phí
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────
   Documents accordion group
───────────────────────────────────────── */
function DocumentGroup({ group, defaultOpen = false }: { group: DocumentGroup; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-gray-50 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{group.emoji}</span>
          <span className="font-semibold text-gray-900 text-sm">{group.title}</span>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{group.items.length} mục</span>
        </div>
        <ChevronDown
          size={18}
          className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 bg-white border-t border-gray-100">
          <div className="mt-4 space-y-2.5">
            {group.items.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={11} className="text-brand-accent" />
                </div>
                <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   FAQ accordion item
───────────────────────────────────────── */
function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-gray-50 transition-colors text-left gap-4"
      >
        <div className="flex items-start gap-3">
          <span className="text-xs font-bold text-brand-accent bg-orange-50 border border-orange-200 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
            {index + 1}
          </span>
          <span className="font-medium text-gray-900 text-sm leading-relaxed">{faq.q}</span>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 bg-gray-50 border-t border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed pt-4 pl-9">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Review card
───────────────────────────────────────── */
function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="card-base">
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-sm text-gray-600 leading-relaxed mb-4">&ldquo;{review.text}&rdquo;</p>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 ${review.color} rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0`}>
            {review.initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{review.author}</p>
            <p className="text-xs text-gray-400">{review.location}</p>
          </div>
        </div>
        <span className="text-xs px-2.5 py-1 bg-orange-50 text-brand-accent rounded-full font-semibold border border-orange-100">
          {review.visaType}
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Sticky sidebar
───────────────────────────────────────── */
function BookingSidebar({ visa, selectedType }: { visa: VisaDetail; selectedType: VisaType }) {
  const { openModal } = useModal();
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-elevation-2 overflow-hidden">
      {/* Top gradient bar */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-400 px-5 py-4">
        <p className="text-white/80 text-xs mb-0.5">Phí dịch vụ từ</p>
        <p className="text-3xl font-bold text-white">{selectedType.price}</p>
        <p className="text-orange-100 text-xs mt-1">{selectedType.name}</p>
      </div>

      <div className="p-5 space-y-4">
        {/* Stats */}
        <div className="space-y-3">
          {[
            { label: 'Thời gian xử lý', value: selectedType.processingTime, icon: Clock },
            { label: 'Hiệu lực visa', value: selectedType.validity, icon: Globe },
            { label: 'Số lần nhập cảnh', value: selectedType.entries, icon: RefreshCw },
            { label: 'Tỷ lệ thành công', value: visa.stats.successRate, icon: Award },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-2">
                <Icon size={14} className="text-brand-accent" />
                <span className="text-xs text-gray-500">{label}</span>
              </div>
              <span className="text-xs font-semibold text-gray-900">{value}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={`/apply/${visa.slug}`}
          className="btn-primary w-full text-center py-3.5 block"
        >
          Đăng ký hồ sơ ngay →
        </Link>
        <button
          onClick={() => openModal(selectedType.name)}
          className="w-full text-center text-sm text-brand-accent font-semibold hover:underline"
        >
          Tư vấn miễn phí
        </button>

        {/* Contact options */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href="tel:+84708880000"
            className="flex items-center justify-center gap-1.5 py-2.5 border border-gray-200 rounded-xl text-xs font-medium text-gray-600 hover:border-brand-accent hover:text-brand-accent transition-colors"
          >
            <Phone size={13} /> Gọi ngay
          </a>
          <a
            href="https://zalo.me/0708880000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 border border-gray-200 rounded-xl text-xs font-medium text-gray-600 hover:border-brand-zalo hover:text-brand-zalo transition-colors"
          >
            <MessageCircle size={13} /> Zalo
          </a>
        </div>

        {/* Trust */}
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-start gap-2">
          <Shield size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-green-700 leading-relaxed">
            <span className="font-semibold">Cam kết hoàn tiền</span> nếu từ chối do lỗi hồ sơ từ phía chúng tôi.
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 justify-center">
          <div className="flex">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs font-semibold text-gray-700">4.9/5</span>
          <span className="text-xs text-gray-400">· 2,847 đánh giá</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Mobile sticky bar
───────────────────────────────────────── */
function MobileStickyBar({ visa, selectedType }: { visa: VisaDetail; selectedType: VisaType }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-3 shadow-elevation-3">
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400">Phí dịch vụ từ</p>
        <p className="text-lg font-bold text-brand-accent truncate">{selectedType.price}</p>
      </div>
      <a
        href="tel:+84708880000"
        className="flex items-center gap-1.5 px-4 py-2.5 border border-gray-300 rounded-full text-sm font-semibold text-gray-700 hover:border-brand-accent hover:text-brand-accent transition-colors flex-shrink-0"
      >
        <Phone size={14} /> Gọi
      </a>
      <Link
        href={`/apply/${visa.slug}`}
        className="btn-primary text-sm px-5 py-2.5 flex-shrink-0"
      >
        Đăng ký →
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────
   Related visa card
───────────────────────────────────────── */
function RelatedVisaCard({ visa }: { visa: VisaDetail }) {
  return (
    <Link
      href={`/visa/${visa.slug}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-gray-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 bg-white"
    >
      <div className="relative h-36 overflow-hidden">
        <Image
          src={visa.image}
          alt={visa.country}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="text-2xl">{visa.flag}</span>
          <span className="text-white font-bold text-sm drop-shadow">{visa.country}</span>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <Clock size={11} /> {visa.stats.processingTime}
          </p>
          <p className="text-sm font-semibold text-brand-accent mt-0.5">{visa.visaTypes[0].price}</p>
        </div>
        <ChevronRight size={16} className="text-gray-300 group-hover:text-brand-accent transition-colors" />
      </div>
    </Link>
  );
}

/* ─────────────────────────────────────────
   Main client component
───────────────────────────────────────── */
export default function VisaDetailClient({
  visa,
  relatedVisas,
}: {
  visa: VisaDetail;
  relatedVisas: VisaDetail[];
}) {
  const [selectedTypeId, setSelectedTypeId] = useState(visa.visaTypes[0].id);
  const selectedType = visa.visaTypes.find((t) => t.id === selectedTypeId) ?? visa.visaTypes[0];

  return (
    <>
      {/* ── Content + Sidebar ── */}
      <div className="container-main px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* ── Main content ── */}
          <div className="flex-1 min-w-0 space-y-10">

            {/* Visa Types */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <FileText size={20} className="text-brand-accent" />
                Chọn loại visa phù hợp
              </h2>

              {/* Type tabs */}
              {visa.visaTypes.length > 1 && (
                <div className="flex gap-2 flex-wrap mb-5">
                  {visa.visaTypes.map((vt) => (
                    <button
                      key={vt.id}
                      onClick={() => setSelectedTypeId(vt.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                        selectedTypeId === vt.id
                          ? 'bg-brand-accent text-white border-brand-accent shadow-glow-accent'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-brand-accent hover:text-brand-accent'
                      }`}
                    >
                      {vt.name.split('—')[0].trim()}
                      {vt.isPopular && <span className="ml-1.5 text-[10px] opacity-75">★ Phổ biến</span>}
                    </button>
                  ))}
                </div>
              )}

              <VisaTypeCard vt={selectedType} slug={visa.slug} />
            </section>

            {/* Documents */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <FileText size={20} className="text-brand-accent" />
                Hồ sơ cần chuẩn bị
              </h2>
              <p className="text-gray-500 text-sm mb-5">
                Danh sách giấy tờ cần thiết — nhấn vào mỗi nhóm để xem chi tiết.
              </p>
              <div className="space-y-3">
                {visa.documents.map((group, i) => (
                  <DocumentGroup key={group.title} group={group} defaultOpen={i === 0} />
                ))}
              </div>
            </section>

            {/* Process */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Zap size={20} className="text-brand-accent" />
                Quy trình làm việc
              </h2>
              <p className="text-gray-500 text-sm mb-7">Chúng tôi xử lý toàn bộ — bạn chỉ cần cung cấp giấy tờ.</p>
              <div className="relative">
                {/* vertical line */}
                <div className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-orange-300 via-orange-200 to-orange-100 hidden sm:block" />
                <div className="space-y-6">
                  {visa.processSteps.map((step, i) => (
                    <div key={i} className="flex gap-5 items-start animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="w-10 h-10 bg-gradient-to-br from-brand-accent to-amber-400 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-glow-accent z-10">
                        {i + 1}
                      </div>
                      <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-5 shadow-card">
                        <h3 className="font-bold text-gray-900 mb-1.5">{step.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Highlights */}
            <section className="bg-gradient-to-br from-orange-50 to-amber-50/40 border border-orange-100 rounded-3xl p-7">
              <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Award size={18} className="text-brand-accent" />
                Tại sao chọn AndyVisa?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {visa.highlights.map((h, i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 shadow-card border border-orange-100">
                    <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                      <Star size={16} className="text-brand-accent" fill="currentColor" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1.5">{h.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{h.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Users size={20} className="text-brand-accent" />
                Câu hỏi thường gặp
              </h2>
              <p className="text-gray-500 text-sm mb-5">Những thắc mắc phổ biến nhất về visa {visa.country}.</p>
              <div className="space-y-3">
                {visa.faqs.map((faq, i) => (
                  <FAQItem key={i} faq={faq} index={i} />
                ))}
              </div>
            </section>

            {/* Reviews */}
            {visa.reviews.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <Star size={20} className="text-amber-400" fill="currentColor" />
                  Khách hàng đánh giá
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {visa.reviews.map((review, i) => (
                    <ReviewCard key={i} review={review} />
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* ── Sticky sidebar (desktop) ── */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <BookingSidebar visa={visa} selectedType={selectedType} />
            </div>
          </div>

        </div>
      </div>

      {/* Related visas */}
      {relatedVisas.length > 0 && (
        <section className="bg-gray-50 border-t border-gray-100 py-14">
          <div className="container-main px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-7">Visa phổ biến khác</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedVisas.map((v) => (
                <RelatedVisaCard key={v.slug} visa={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom padding for mobile sticky bar */}
      <div className="lg:hidden h-20" />

      {/* Mobile sticky bar */}
      <MobileStickyBar visa={visa} selectedType={selectedType} />
    </>
  );
}
