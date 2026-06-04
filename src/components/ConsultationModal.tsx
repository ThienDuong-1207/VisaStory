'use client';

import { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const VISA_OPTIONS = [
  'Visa Mỹ B1/B2',
  'Visa Mỹ EB-5 (Đầu tư)',
  'Visa Mỹ F-1 (Du học)',
  'Visa Schengen (Châu Âu)',
  'Visa Nhật Bản',
  'Visa Hàn Quốc',
  'Visa Trung Quốc',
  'Visa Đài Loan',
  'Passport thường',
  'Passport khẩn',
  'Khác',
];

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultVisaType?: string;
}

export default function ConsultationModal({ isOpen, onClose, defaultVisaType }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    visaType: defaultVisaType || 'Visa Mỹ B1/B2',
    message: '',
    agreeTerms: false,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMessage, setResponseMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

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
      fullName: '',
      phoneNumber: '',
      email: '',
      visaType: defaultVisaType || 'Visa Mỹ B1/B2',
      message: '',
      agreeTerms: false,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white border border-gray-200 rounded-2xl shadow-2xl animate-fade-in-up overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Đăng ký tư vấn miễn phí</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Chúng tôi sẽ liên hệ trong vòng 30 phút
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          {status === 'success' ? (
            <div className="text-center py-8">
              <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Gửi thành công!</h3>
              <p className="text-gray-500 mb-4">
                {responseMessage || 'Yêu cầu tư vấn của bạn đã được ghi nhận.'}
              </p>
              {referenceId && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
                  <p className="text-xs text-gray-500 mb-1">Mã tra cứu của bạn</p>
                  <p className="text-2xl font-bold text-brand-accent tracking-widest">{referenceId}</p>
                </div>
              )}
              <p className="text-sm text-gray-500 mb-6">
                Đội ngũ AndyVisa sẽ liên hệ với bạn trong thời gian sớm nhất.
              </p>
              <div className="flex gap-3 justify-center">
                <button onClick={handleReset} className="btn-secondary text-sm">
                  Gửi thêm yêu cầu
                </button>
                <button onClick={onClose} className="btn-primary text-sm">
                  Đóng
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {status === 'error' && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600">
                  <AlertCircle size={16} className="flex-shrink-0" />
                  {responseMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ghi chú thêm
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Thời gian dự kiến đi, mục đích chuyến đi..."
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
                  <a href="#" className="text-brand-accent hover:underline">
                    điều khoản sử dụng
                  </a>{' '}
                  và{' '}
                  <a href="#" className="text-brand-accent hover:underline">
                    chính sách bảo mật
                  </a>
                </span>
              </label>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Đang gửi...
                  </>
                ) : (
                  'Gửi yêu cầu tư vấn'
                )}
              </button>

              <p className="text-center text-xs text-gray-400">
                Hoặc liên hệ trực tiếp qua{' '}
                <a href="tel:+84708880000" className="text-brand-accent font-medium">
                  070.888.xxxx
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
