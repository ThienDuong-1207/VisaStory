/**
 * Application Constants
 */

export const COMPANY = {
  name: 'AndyVisa',
  phone: '070.888.xxxx',
  email: 'info@andyvisa.com',
  address: '[Office Address]',
  workingHours: '08:00 - 18:00',
  zaloId: '0908881234',
};

export const VISA_TYPES = {
  US: 'Visa Mỹ',
  EU: 'Visa Châu Âu',
  ASIA: 'Visa Châu Á',
  PASSPORT: 'Passport',
};

export const VISA_CATEGORIES = {
  VISA_US: 'visa_us',
  VISA_EU: 'visa_eu',
  VISA_ASIA: 'visa_asia',
  PASSPORT: 'passport',
};

export const CONSULTATION_STATUS = {
  NEW: 'new',
  CONTACTED: 'contacted',
  SCHEDULED: 'scheduled',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
};

export const DOCUMENT_STATUS = {
  PENDING: 'pending_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  REUPLOAD: 'reupload_required',
};

export const COLORS = {
  primary: '#0A0F1E',
  secondary: '#0D1B2A',
  card: '#1A2540',
  accent: '#FF6B35',
  accentDark: '#FF5722',
  success: '#00C896',
  warning: '#FFB800',
  zalo: '#0068FF',
  border: '#2D3748',
  textSecondary: '#A0AEC0',
  textTertiary: '#E2E8F0',
};

export const STATISTICS = [
  { number: 10000, suffix: '+', label: 'Khách hàng\nđã tin tưởng' },
  { number: 97, suffix: '%', label: 'Hồ sơ\nthành công' },
  { number: 50, suffix: '+', label: 'Quốc gia\nhỗ trợ' },
  { number: 10, suffix: ' năm', label: 'Kinh nghiệm\nchuyên môn' },
];

export const QUICK_TAGS = [
  { emoji: '🇺🇸', text: 'Visa Mỹ' },
  { emoji: '🌍', text: 'Châu Âu' },
  { emoji: '🇯🇵', text: 'Nhật Bản' },
  { emoji: '🇰🇷', text: 'Hàn Quốc' },
  { emoji: '🇨🇳', text: 'Trung Quốc' },
  { emoji: '📘', text: 'Passport khẩn' },
];

export const PROCESS_STEPS = [
  { icon: '👥', title: 'Tư vấn miễn phí', step: 'Bước 1' },
  { icon: '📋', title: 'Chuẩn bị hồ sơ', step: 'Bước 2' },
  { icon: '📤', title: 'Nộp & Theo dõi', step: 'Bước 3' },
  { icon: '✅', title: 'Nhận kết quả', step: 'Bước 4' },
];

export const META_TAGS = {
  title: 'AndyVisa - Dịch vụ Visa & Passport Chuyên Nghiệp',
  description: 'Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên nghiệp. Tỷ lệ thành công 97%.',
  keywords: 'visa, passport, visa Mỹ, schengen, dịch vụ visa',
};

export const FORM_VALIDATION = {
  fullName: {
    min: 2,
    max: 100,
    pattern: /^[a-zA-ZÀ-ỿ\s]+$/,
  },
  phone: {
    pattern: /^(0|\+84)[1-9]\d{8,9}$/,
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  message: {
    max: 500,
  },
};

export const API_ENDPOINTS = {
  base: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  consultations: '/api/consultations',
  services: '/api/services',
  blog: '/api/blog',
  chat: '/api/chat',
};

export const ERROR_MESSAGES = {
  INVALID_NAME: 'Tên không hợp lệ',
  INVALID_PHONE: 'Số điện thoại không hợp lệ',
  INVALID_EMAIL: 'Email không hợp lệ',
  REQUIRED_FIELD: 'Trường này không được để trống',
  AGREEMENT_REQUIRED: 'Vui lòng đồng ý với điều khoản',
  SERVER_ERROR: 'Có lỗi xảy ra. Vui lòng thử lại sau.',
};

export const SUCCESS_MESSAGES = {
  CONSULTATION_SENT: 'Yêu cầu tư vấn đã được gửi thành công!',
  EMAIL_SENT: 'Email đã được gửi',
  FORM_SUBMITTED: 'Biểu mẫu đã được gửi',
};

export const ANIMATIONS = {
  fadeIn: 'animate-fade-in',
  fadeInUp: 'animate-fade-in-up',
  fadeInDown: 'animate-fade-in-down',
  countUp: 'animate-count-up',
  pulseSlow: 'animate-pulse-slow',
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const ROUTES = {
  home: '/',
  services: '/services',
  blog: '/blog',
  contact: '/contact',
  about: '/about',
  admin: '/admin',
  login: '/login',
};
