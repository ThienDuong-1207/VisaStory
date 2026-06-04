'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle, Loader2, Facebook, Instagram, Youtube } from 'lucide-react';

const VISA_OPTIONS = [
  'Visa Mỹ B1/B2', 'Visa Mỹ EB-5 (Đầu tư)', 'Visa Mỹ F-1 (Du học)',
  'Visa Schengen (Châu Âu)', 'Visa Nhật Bản', 'Visa Hàn Quốc',
  'Visa Trung Quốc', 'Visa Đài Loan', 'Passport thường', 'Passport khẩn', 'Khác',
];

const CONTACT_INFO = [
  { icon: Phone, label: 'Hotline', value: '070.888.xxxx', href: 'tel:+84708880000' },
  { icon: Mail, label: 'Email', value: 'info@andyvisa.com', href: 'mailto:info@andyvisa.com' },
  { icon: MapPin, label: 'Văn phòng', value: '123 Nguyễn Huệ, Quận 1, TP.HCM', href: '#' },
  { icon: Clock, label: 'Giờ làm việc', value: 'Thứ 2 – Thứ 7: 08:00 – 18:00', href: null },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    visaType: 'Visa Mỹ B1/B2',
    message: '',
    agreeTerms: false,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'form' }),
      });
      const data = await res.json();

      if (data.status === 201 || data.status === 200) {
        setStatus('success');
        setResponseMessage(data.message);
        if (data.data?.referenceId) setReferenceId(data.data.referenceId);
      } else {
        setStatus('error');
        setResponseMessage(data.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
      }
    } catch {
      setStatus('error');
      setResponseMessage('Không thể kết nối. Vui lòng thử lại sau.');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setResponseMessage('');
    setReferenceId('');
    setFormData({
      fullName: '', phoneNumber: '', email: '',
      visaType: 'Visa Mỹ B1/B2', message: '', agreeTerms: false,
    });
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-orange-50/60 via-white to-white">
        <div className="container-main text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Liên hệ <span className="text-gradient">AndyVisa</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Để lại thông tin — chúng tôi sẽ phản hồi trong vòng 30 phút
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding px-4">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left — Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Thông tin liên hệ</h2>
                <div className="space-y-3">
                  {CONTACT_INFO.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-brand-accent/50 hover:shadow-card transition-all duration-200">
                        <div className="w-10 h-10 bg-brand-gold-light rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon size={18} className="text-brand-accent" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 mb-0.5">{item.label}</p>
                          <p className="text-gray-900 font-medium text-sm">{item.value}</p>
                        </div>
                      </div>
                    );

                    return item.href && item.href !== '#' ? (
                      <a key={item.label} href={item.href}>{content}</a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Mạng xã hội</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, label: 'Facebook', href: '#', color: 'hover:bg-blue-600 hover:border-blue-600 hover:text-white' },
                    { icon: Youtube, label: 'YouTube', href: '#', color: 'hover:bg-red-600 hover:border-red-600 hover:text-white' },
                    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:bg-pink-600 hover:border-pink-600 hover:text-white' },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className={`w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 ${social.color} transition-all duration-200`}
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                  <a
                    href="https://zalo.me/0708880000"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zalo"
                    className="w-10 h-10 bg-[#0068FF] rounded-xl flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                  >
                    <span className="text-xs font-bold">Z</span>
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-brand-accent mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">123 Nguyễn Huệ, Quận 1</p>
                  <p className="text-gray-500 text-sm">TP. Hồ Chí Minh</p>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-card">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Gửi thành công!</h3>
                    <p className="text-gray-500 mb-4">
                      {responseMessage || 'Yêu cầu tư vấn của bạn đã được ghi nhận.'}
                    </p>
                    {referenceId && (
                      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 inline-block">
                        <p className="text-xs text-gray-400 mb-1">Mã tra cứu</p>
                        <p className="text-3xl font-bold text-brand-accent tracking-widest">{referenceId}</p>
                      </div>
                    )}
                    <p className="text-gray-500 text-sm mb-6">
                      Đội ngũ AndyVisa sẽ liên hệ với bạn trong thời gian sớm nhất.
                    </p>
                    <button onClick={handleReset} className="btn-secondary">
                      Gửi thêm yêu cầu
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Đăng ký tư vấn miễn phí</h2>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {status === 'error' && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600">
                          <AlertCircle size={16} className="flex-shrink-0" />
                          {responseMessage}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Họ và tên <span className="text-brand-accent">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="Nguyễn Văn A"
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Số điện thoại <span className="text-brand-accent">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phoneNumber}
                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                            placeholder="0908 xxx xxx"
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Email <span className="text-brand-accent">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="email@example.com"
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Loại dịch vụ <span className="text-brand-accent">*</span>
                        </label>
                        <select
                          required
                          value={formData.visaType}
                          onChange={(e) => setFormData({ ...formData, visaType: e.target.value })}
                          className="w-full"
                        >
                          {VISA_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Nội dung
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Thời gian dự kiến đi, mục đích chuyến đi, câu hỏi khác..."
                          className="w-full resize-none"
                        />
                      </div>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={formData.agreeTerms}
                          onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                          className="mt-0.5 w-4 h-4 accent-brand-accent flex-shrink-0"
                        />
                        <span className="text-sm text-gray-500">
                          Tôi đồng ý với{' '}
                          <a href="#" className="text-brand-accent hover:underline">điều khoản sử dụng</a>
                          {' '}và{' '}
                          <a href="#" className="text-brand-accent hover:underline">chính sách bảo mật</a>
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {status === 'loading' ? (
                          <><Loader2 size={18} className="animate-spin" />Đang gửi...</>
                        ) : (
                          'Gửi yêu cầu tư vấn'
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
