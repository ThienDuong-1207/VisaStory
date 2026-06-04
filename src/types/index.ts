// Consultation Form
export interface ConsultationFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  visaType: string;
  message?: string;
  agreeTerms: boolean;
  source?: 'form' | 'chat' | 'phone';
}

export interface Consultation {
  id: string;
  full_name: string;
  phone_number: string;
  email: string;
  visa_type: string;
  message?: string;
  status: 'new' | 'contacted' | 'scheduled' | 'processing' | 'completed';
  assigned_staff?: string;
  source: 'form' | 'chat' | 'phone';
  created_at: Date;
  updated_at: Date;
}

// Service
export interface Service {
  id: string;
  title: string;
  slug: string;
  country_code: string;
  country_flag: string;
  description: string;
  category: 'visa_us' | 'visa_eu' | 'visa_asia' | 'passport';
  services: string[];
  processing_days: number;
  price_range: string;
  is_fast_track: boolean;
  image_url?: string;
}

// Blog
export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  image_url?: string;
  published_at: Date;
  is_published: boolean;
}

// Chat
export interface ChatMessage {
  id: string;
  conversation_id: string;
  sender_type: 'user' | 'bot' | 'support';
  message: string;
  created_at: Date;
}

export interface Conversation {
  id: string;
  user_id: string;
  user_name: string;
  user_phone: string;
  user_email: string;
  status: 'active' | 'closed' | 'transferred';
  created_at: Date;
  updated_at: Date;
}

// Statistics
export interface Statistic {
  number: string;
  label: string;
}

// Testimonial
export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  image_url?: string;
}

// API Response
export interface ApiResponse<T> {
  status: number;
  message: string;
  data?: T;
  error?: string;
}
