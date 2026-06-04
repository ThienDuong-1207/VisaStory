import { supabase } from './supabase';

export type OrderStatus =
  | 'new'
  | 'reviewing'
  | 'quoted'
  | 'paid'
  | 'processing'
  | 'submitted'
  | 'approved'
  | 'rejected'
  | 'cancelled';

export interface Order {
  id: string;
  order_code: string;
  visa_slug: string;
  visa_type_id: string;
  visa_type_name: string;
  country: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  passport_number?: string;
  travel_date?: string;
  notes?: string;
  quoted_price?: number;
  quoted_note?: string;
  missing_docs?: string[];
  status: OrderStatus;
  user_id?: string;
  payment_method?: 'vnpay' | 'momo' | 'bank_transfer';
  payment_ref?: string;
  paid_at?: string;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  documents?: OrderDocument[];
  status_history?: OrderStatusHistory[];
}

export interface OrderDocument {
  id: string;
  order_id: string;
  category: string;
  category_label?: string;
  file_name: string;
  file_path: string;
  file_size?: number;
  mime_type?: string;
  status: 'pending' | 'ok' | 'missing' | 'expired' | 'invalid';
  staff_note?: string;
  created_at: string;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  from_status?: string;
  to_status: string;
  note?: string;
  changed_by?: string;
  created_at: string;
}

export interface CreateOrderPayload {
  visa_slug: string;
  visa_type_id: string;
  visa_type_name: string;
  country: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  passport_number?: string;
  travel_date?: string;
  notes?: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Đơn mới',
  reviewing: 'Đang xem xét hồ sơ',
  quoted: 'Đã báo giá — Chờ thanh toán',
  paid: 'Đã thanh toán',
  processing: 'Đang xử lý visa',
  submitted: 'Đã nộp hồ sơ ĐSQ',
  approved: 'Visa được chấp thuận',
  rejected: 'Hồ sơ bị từ chối',
  cancelled: 'Đã hủy',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  new: 'bg-gray-100 text-gray-700',
  reviewing: 'bg-blue-50 text-blue-700',
  quoted: 'bg-orange-50 text-orange-700',
  paid: 'bg-green-50 text-green-700',
  processing: 'bg-purple-50 text-purple-700',
  submitted: 'bg-indigo-50 text-indigo-700',
  approved: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-red-50 text-red-700',
  cancelled: 'bg-gray-50 text-gray-500',
};

// Customer-facing: create order (anon)
export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .insert([{ ...payload, order_code: '' }])
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as Order;
}

// Customer-facing: lookup order by code + email (no auth required)
export async function getOrderByCode(orderCode: string, email: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, documents:order_documents(*), status_history:order_status_history(*)')
    .eq('order_code', orderCode.toUpperCase())
    .eq('customer_email', email.toLowerCase())
    .single();
  if (error) return null;
  return data as Order;
}

// Lookup by ID (used after creation redirect)
export async function getOrderById(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, documents:order_documents(*), status_history:order_status_history(*)')
    .eq('id', id)
    .single();
  if (error) return null;
  return data as Order;
}

// Upload file directly to Supabase Storage
export async function uploadOrderFile(
  orderId: string,
  category: string,
  file: File
): Promise<string> {
  const ext = file.name.split('.').pop();
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const path = `orders/${orderId}/${category}/${safeName}`;

  const { error } = await supabase.storage
    .from('order-documents')
    .upload(path, file, { upsert: false, contentType: file.type });

  if (error) throw new Error(error.message);
  return path;
}

// Save document record after upload
export async function saveDocumentRecord(doc: {
  order_id: string;
  category: string;
  category_label: string;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
}): Promise<void> {
  const { error } = await supabase.from('order_documents').insert([doc]);
  if (error) throw new Error(error.message);
}

// Get signed URL for viewing a document (staff-side)
export async function getDocumentUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from('order-documents')
    .createSignedUrl(path, 3600); // 1 hour
  if (error) throw new Error(error.message);
  return data.signedUrl;
}
