'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import {
  ArrowLeft, ExternalLink, Loader2, CheckCircle, XCircle, AlertCircle,
  FileText, User, Phone, Mail, Calendar, Globe, CreditCard, Send
} from 'lucide-react';
import type { Order, OrderStatus } from '@/lib/orders';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/lib/orders';

const NEXT_STATUSES: Partial<Record<OrderStatus, OrderStatus[]>> = {
  new: ['reviewing'],
  reviewing: ['quoted', 'cancelled'],
  quoted: ['paid', 'cancelled'],
  paid: ['processing'],
  processing: ['submitted'],
  submitted: ['approved', 'rejected'],
};

export default function AdminOrderDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Form state
  const [quotedPrice, setQuotedPrice] = useState('');
  const [quotedNote, setQuotedNote] = useState('');
  const [missingDocs, setMissingDocs] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [docStatuses, setDocStatuses] = useState<Record<string, string>>({});

  const checkAuth = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { router.replace('/admin/login'); return false; }
    const { data: profile } = await supabase
      .from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || !['staff', 'manager', 'admin'].includes(profile.role)) {
      router.replace('/admin/login'); return false;
    }
    return true;
  }, [router]);

  const fetchOrder = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/orders/${id}`);
    const data = await res.json();
    if (data.order) {
      setOrder(data.order);
      setQuotedPrice(data.order.quoted_price?.toString() || '');
      setQuotedNote(data.order.quoted_note || '');
      setMissingDocs(data.order.missing_docs?.join('\n') || '');
      // Pre-fill doc statuses
      const statuses: Record<string, string> = {};
      data.order.documents?.forEach((d: { id: string; status: string }) => { statuses[d.id] = d.status; });
      setDocStatuses(statuses);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    checkAuth().then((ok) => { if (ok) fetchOrder(); });
  }, [checkAuth, fetchOrder]);

  async function handleStatusChange(newStatus: OrderStatus) {
    if (!order) return;
    setSaving(true);
    setMessage('');

    const body: Record<string, unknown> = { status: newStatus, status_note: statusNote };

    if (newStatus === 'quoted') {
      if (!quotedPrice) { setMessage('Vui lòng nhập phí dịch vụ'); setSaving(false); return; }
      body.quoted_price = parseInt(quotedPrice.replace(/\D/g, ''));
      body.quoted_note = quotedNote;
      body.missing_docs = missingDocs.split('\n').map(s => s.trim()).filter(Boolean);
    }

    const res = await fetch(`/api/orders/${order.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) { setMessage('Lỗi cập nhật'); setSaving(false); return; }

    // Send email for quoted status
    if (newStatus === 'quoted' || newStatus === 'approved' || newStatus === 'rejected') {
      await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: order.id,
          type: newStatus === 'quoted' ? 'quoted' : 'status',
          status_note: statusNote,
        }),
      });
    }

    setMessage(`✓ Đã cập nhật: ${ORDER_STATUS_LABELS[newStatus]}`);
    await fetchOrder();
    setSaving(false);
  }

  async function updateDocStatus(docId: string, newStatus: string) {
    await supabase
      .from('order_documents')
      .update({ status: newStatus })
      .eq('id', docId);
    setDocStatuses(prev => ({ ...prev, [docId]: newStatus }));
  }

  async function getSignedUrl(path: string) {
    const { data } = await supabase.storage
      .from('order-documents')
      .createSignedUrl(path, 3600);
    if (data?.signedUrl) window.open(data.signedUrl, '_blank');
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-brand-accent" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Không tìm thấy đơn</p>
      </div>
    );
  }

  const nextStatuses = NEXT_STATUSES[order.status as OrderStatus] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/orders"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900"
            >
              <ArrowLeft size={16} /> Danh sách đơn
            </Link>
            <span className="text-gray-300">/</span>
            <span className="font-bold text-gray-900 font-mono">{order.order_code}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${ORDER_STATUS_COLORS[order.status as OrderStatus]}`}>
            {ORDER_STATUS_LABELS[order.status as OrderStatus]}
          </span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Order info */}
        <div className="lg:col-span-2 space-y-5">
          {/* Customer info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <User size={16} className="text-brand-accent" /> Thông tin khách hàng
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <InfoRow icon={User} label="Họ tên" value={order.customer_name} />
              <InfoRow icon={Phone} label="Điện thoại" value={order.customer_phone} />
              <InfoRow icon={Mail} label="Email" value={order.customer_email} />
              {order.passport_number && (
                <InfoRow icon={Globe} label="Hộ chiếu" value={order.passport_number} />
              )}
              {order.travel_date && (
                <InfoRow icon={Calendar} label="Ngày đi" value={order.travel_date} />
              )}
              {order.notes && (
                <div className="sm:col-span-2">
                  <InfoRow icon={FileText} label="Ghi chú" value={order.notes} />
                </div>
              )}
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText size={16} className="text-brand-accent" /> Hồ sơ đính kèm ({order.documents?.length || 0} file)
            </h2>
            {!order.documents || order.documents.length === 0 ? (
              <p className="text-gray-400 text-sm">Chưa có file nào</p>
            ) : (
              <div className="space-y-3">
                {order.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center border border-gray-200 flex-shrink-0">
                      <FileText size={14} className="text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{doc.file_name}</p>
                      <p className="text-xs text-gray-400">{doc.category_label || doc.category}</p>
                    </div>
                    {/* Doc status selector */}
                    <select
                      value={docStatuses[doc.id] || doc.status}
                      onChange={(e) => updateDocStatus(doc.id, e.target.value)}
                      className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-brand-accent flex-shrink-0"
                    >
                      <option value="pending">Chờ duyệt</option>
                      <option value="ok">Đạt ✓</option>
                      <option value="missing">Thiếu</option>
                      <option value="expired">Hết hạn</option>
                      <option value="invalid">Không hợp lệ</option>
                    </select>
                    <button
                      onClick={() => getSignedUrl(doc.file_path)}
                      className="text-brand-accent hover:underline flex-shrink-0"
                      title="Xem file"
                    >
                      <ExternalLink size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Status history */}
          {order.status_history && order.status_history.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Lịch sử trạng thái</h2>
              <div className="space-y-3">
                {order.status_history.map((h, i) => (
                  <div key={h.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-brand-accent mt-1.5" />
                      {i < order.status_history!.length - 1 && <div className="w-px flex-1 bg-gray-100 my-1" />}
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-gray-900">
                        {ORDER_STATUS_LABELS[h.to_status as OrderStatus]}
                      </p>
                      {h.note && <p className="text-xs text-gray-500">{h.note}</p>}
                      <p className="text-xs text-gray-400">
                        {new Date(h.created_at).toLocaleString('vi-VN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="space-y-5">
          {/* Visa info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 mb-3">Thông tin visa</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Quốc gia</span>
                <span className="font-medium">{order.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Loại visa</span>
                <span className="font-medium text-right">{order.visa_type_name}</span>
              </div>
              {order.quoted_price && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Đã báo giá</span>
                  <span className="font-bold text-brand-accent">
                    {order.quoted_price.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              )}
              {order.payment_method && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Thanh toán</span>
                  <span className="font-medium capitalize">{order.payment_method}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quoted price form (show when reviewing) */}
          {(order.status === 'reviewing' || order.status === 'quoted') && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <CreditCard size={15} className="text-brand-accent" /> Báo giá
              </h3>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1">Phí dịch vụ (VND)</label>
                <input
                  type="text"
                  value={quotedPrice}
                  onChange={(e) => setQuotedPrice(e.target.value)}
                  placeholder="1,500,000"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1">Ghi chú báo giá</label>
                <textarea
                  value={quotedNote}
                  onChange={(e) => setQuotedNote(e.target.value)}
                  rows={2}
                  placeholder="Bao gồm phí đại sứ quán..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 resize-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium block mb-1">
                  Giấy tờ còn thiếu (mỗi dòng 1 mục)
                </label>
                <textarea
                  value={missingDocs}
                  onChange={(e) => setMissingDocs(e.target.value)}
                  rows={3}
                  placeholder="Ảnh thẻ 4x6 nền trắng&#10;Sao kê ngân hàng 3 tháng"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 resize-none"
                />
              </div>
            </div>
          )}

          {/* Rejection note */}
          {nextStatuses.includes('rejected') && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <label className="text-xs text-gray-500 font-medium block mb-1">Ghi chú chuyển trạng thái</label>
              <textarea
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                rows={2}
                placeholder="Lý do từ chối, ghi chú..."
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 resize-none"
              />
            </div>
          )}

          {/* Action buttons */}
          {nextStatuses.length > 0 && (
            <div className="space-y-3">
              {nextStatuses.map((ns) => {
                const isPositive = !['cancelled', 'rejected'].includes(ns);
                return (
                  <button
                    key={ns}
                    onClick={() => handleStatusChange(ns)}
                    disabled={saving}
                    className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 ${
                      isPositive
                        ? 'bg-brand-accent text-white hover:bg-orange-600'
                        : ns === 'rejected'
                        ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {saving ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : ns === 'quoted' ? (
                      <Send size={16} />
                    ) : ns === 'approved' ? (
                      <CheckCircle size={16} />
                    ) : ns === 'rejected' || ns === 'cancelled' ? (
                      <XCircle size={16} />
                    ) : (
                      <CheckCircle size={16} />
                    )}
                    {ORDER_STATUS_LABELS[ns]}
                    {ns === 'quoted' && ' + Gửi email'}
                  </button>
                );
              })}
            </div>
          )}

          {message && (
            <div className={`p-3 rounded-xl text-sm flex items-center gap-2 ${
              message.startsWith('✓') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              {message.startsWith('✓') ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
              {message}
            </div>
          )}

          {/* Quick contact */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-gray-500 uppercase">Liên hệ khách</p>
            <a
              href={`tel:${order.customer_phone}`}
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-brand-accent transition-colors"
            >
              <Phone size={14} /> {order.customer_phone}
            </a>
            <a
              href={`mailto:${order.customer_email}`}
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-brand-accent transition-colors"
            >
              <Mail size={14} /> {order.customer_email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-gray-900 font-medium">{value}</p>
      </div>
    </div>
  );
}
