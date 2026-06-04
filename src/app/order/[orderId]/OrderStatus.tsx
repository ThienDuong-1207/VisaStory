'use client';

import { useState, useRef } from 'react';
import {
  CheckCircle, Clock, FileText, CreditCard, Plane, Award,
  XCircle, Upload, Phone, Mail, RefreshCw, AlertCircle, Loader2
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Order, OrderStatus as TOrderStatus, OrderDocument } from '@/lib/orders';
import { ORDER_STATUS_LABELS } from '@/lib/orders';

const STATUS_STEPS: TOrderStatus[] = [
  'new', 'reviewing', 'quoted', 'paid', 'processing', 'submitted', 'approved',
];

const STEP_ICONS: Record<string, React.ElementType> = {
  new: FileText,
  reviewing: Clock,
  quoted: CreditCard,
  paid: CheckCircle,
  processing: RefreshCw,
  submitted: Plane,
  approved: Award,
  rejected: XCircle,
};

export default function OrderStatus({ order: initialOrder }: { order: Order }) {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [refreshing, setRefreshing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'vnpay' | 'momo' | 'bank_transfer'>('vnpay');
  const [uploadingExtra, setUploadingExtra] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const extraFileRef = useRef<HTMLInputElement>(null);

  const currentStepIndex = STATUS_STEPS.indexOf(order.status as TOrderStatus);
  const isRejected = order.status === 'rejected';
  const isApproved = order.status === 'approved';
  const isCancelled = order.status === 'cancelled';

  async function refresh() {
    setRefreshing(true);
    try {
      const res = await fetch(`/api/orders/${order.id}`);
      const data = await res.json();
      if (data.order) setOrder(data.order);
    } finally {
      setRefreshing(false);
    }
  }

  async function handleExtraUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadingExtra(true);
    setUploadMessage('');
    try {
      for (const file of Array.from(files)) {
        const ext = file.name.split('.').pop();
        const path = `orders/${order.id}/supplementary/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from('order-documents')
          .upload(path, file, { contentType: file.type });
        if (uploadError) throw new Error(uploadError.message);

        await fetch(`/api/orders/${order.id}/documents`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: 'supplementary',
            category_label: 'Bổ sung',
            file_name: file.name,
            file_path: path,
            file_size: file.size,
            mime_type: file.type,
          }),
        });
      }
      setUploadMessage('Upload thành công! Nhân viên sẽ xem xét sớm.');
      await refresh();
    } catch (err) {
      setUploadMessage(err instanceof Error ? err.message : 'Upload thất bại');
    } finally {
      setUploadingExtra(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Order header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Mã đơn</p>
            <p className="text-2xl font-bold text-gray-900 font-mono tracking-wider">{order.order_code}</p>
            <p className="text-sm text-gray-500 mt-1">{order.visa_type_name} · {order.country}</p>
          </div>
          <div className="text-right">
            <StatusBadge status={order.status as TOrderStatus} />
            <button
              onClick={refresh}
              disabled={refreshing}
              className="mt-2 text-xs text-gray-400 hover:text-brand-accent flex items-center gap-1 ml-auto"
            >
              <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} />
              Làm mới
            </button>
          </div>
        </div>
      </div>

      {/* Progress stepper */}
      {!isRejected && !isCancelled && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-sm font-bold text-gray-700 mb-5 uppercase tracking-wider">Tiến độ hồ sơ</h2>
          <div className="relative">
            {/* Progress line */}
            <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-100" />
            <div
              className="absolute top-4 left-4 h-0.5 bg-gradient-to-r from-brand-accent to-amber-400 transition-all duration-700"
              style={{
                width: `${Math.max(0, (currentStepIndex / (STATUS_STEPS.length - 1)) * 100)}%`,
                right: 'auto',
              }}
            />
            <div className="relative flex justify-between">
              {STATUS_STEPS.map((s, i) => {
                const Icon = STEP_ICONS[s] || CheckCircle;
                const done = i < currentStepIndex;
                const active = i === currentStepIndex;
                return (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all ${
                        done
                          ? 'bg-brand-accent text-white'
                          : active
                          ? 'bg-brand-accent text-white ring-4 ring-brand-accent/20'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {done ? <CheckCircle size={14} /> : <Icon size={14} />}
                    </div>
                    <p className={`text-[10px] text-center leading-tight max-w-[56px] ${active ? 'text-brand-accent font-semibold' : 'text-gray-400'}`}>
                      {ORDER_STATUS_LABELS[s].split(' ')[0]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Status-specific panels ── */}

      {(order.status === 'new' || order.status === 'reviewing') && <ReviewingPanel />}

      {order.status === 'quoted' && order.quoted_price && (
        <QuotedPanel
          order={order}
          paymentMethod={paymentMethod}
          onSelectMethod={setPaymentMethod}
        />
      )}

      {order.status === 'paid' && (
        <PaidPanel order={order} />
      )}

      {(order.status === 'processing' || order.status === 'submitted') && (
        <ProcessingPanel order={order} />
      )}

      {isApproved && <ApprovedPanel order={order} />}

      {isRejected && <RejectedPanel order={order} />}

      {/* Missing docs alert */}
      {order.missing_docs && order.missing_docs.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={16} className="text-orange-600" />
            <h3 className="font-semibold text-orange-800 text-sm">Cần bổ sung giấy tờ</h3>
          </div>
          <ul className="space-y-1 mb-4">
            {order.missing_docs.map((doc, i) => (
              <li key={i} className="text-sm text-orange-700 flex items-start gap-2">
                <span className="mt-1 flex-shrink-0">•</span>{doc}
              </li>
            ))}
          </ul>
          <button
            onClick={() => extraFileRef.current?.click()}
            disabled={uploadingExtra}
            className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors disabled:opacity-60"
          >
            {uploadingExtra ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            Upload bổ sung
          </button>
          <input
            ref={extraFileRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => handleExtraUpload(e.target.files)}
          />
          {uploadMessage && (
            <p className={`mt-2 text-sm ${uploadMessage.includes('thành công') ? 'text-green-600' : 'text-red-500'}`}>
              {uploadMessage}
            </p>
          )}
        </div>
      )}

      {/* Documents uploaded */}
      {order.documents && order.documents.length > 0 && (
        <DocumentsSection documents={order.documents} />
      )}

      {/* Status history */}
      {order.status_history && order.status_history.length > 0 && (
        <StatusHistory history={order.status_history} />
      )}

      {/* Contact */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-bold text-gray-700 mb-4">Cần hỗ trợ?</h3>
        <div className="grid grid-cols-2 gap-3">
          <a
            href="tel:+84708880000"
            className="flex items-center justify-center gap-2 py-3 bg-gray-50 rounded-xl text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-brand-accent transition-colors"
          >
            <Phone size={16} />
            Gọi ngay
          </a>
          <a
            href="mailto:visa@andyvisa.vn"
            className="flex items-center justify-center gap-2 py-3 bg-gray-50 rounded-xl text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-brand-accent transition-colors"
          >
            <Mail size={16} />
            Gửi email
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Sub-panels ──

function StatusBadge({ status }: { status: TOrderStatus }) {
  const colors: Record<string, string> = {
    new: 'bg-gray-100 text-gray-600',
    reviewing: 'bg-blue-100 text-blue-700',
    quoted: 'bg-orange-100 text-orange-700',
    paid: 'bg-green-100 text-green-700',
    processing: 'bg-purple-100 text-purple-700',
    submitted: 'bg-indigo-100 text-indigo-700',
    approved: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-500',
  };
  return (
    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

function ReviewingPanel() {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center space-y-3">
      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
        <Clock size={24} className="text-blue-600 animate-pulse" />
      </div>
      <h3 className="font-bold text-blue-900">Đang xem xét hồ sơ</h3>
      <p className="text-sm text-blue-700">
        Nhân viên đang kiểm tra hồ sơ của bạn. Bạn sẽ nhận email báo giá trong vòng 24h làm việc.
      </p>
    </div>
  );
}

function QuotedPanel({
  order,
  paymentMethod,
  onSelectMethod,
}: {
  order: Order;
  paymentMethod: 'vnpay' | 'momo' | 'bank_transfer';
  onSelectMethod: (m: 'vnpay' | 'momo' | 'bank_transfer') => void;
}) {
  const price = order.quoted_price?.toLocaleString('vi-VN') || '0';
  const [paying, setPaying] = useState(false);

  async function handlePay() {
    setPaying(true);
    // TODO: integrate VNPay/MoMo SDK
    // For now: simulate bank transfer confirmation
    await fetch(`/api/orders/${order.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: 'paid',
        payment_method: paymentMethod,
        paid_at: new Date().toISOString(),
        status_note: 'Khách hàng xác nhận thanh toán',
      }),
    });
    await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order_id: order.id, type: 'status' }),
    });
    window.location.reload();
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-brand-accent to-amber-400 p-5 text-white">
        <p className="text-sm font-medium opacity-90">Phí dịch vụ</p>
        <p className="text-4xl font-bold mt-1">{price}đ</p>
        {order.quoted_note && <p className="text-sm mt-2 opacity-80">{order.quoted_note}</p>}
      </div>

      <div className="p-6 space-y-5">
        {/* Payment method */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">Chọn phương thức thanh toán:</p>
          <div className="grid grid-cols-3 gap-3">
            {([
              { id: 'vnpay', label: 'VNPay', color: 'border-blue-400' },
              { id: 'momo', label: 'MoMo', color: 'border-pink-400' },
              { id: 'bank_transfer', label: 'Chuyển khoản', color: 'border-gray-300' },
            ] as const).map((m) => (
              <button
                key={m.id}
                onClick={() => onSelectMethod(m.id)}
                className={`py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                  paymentMethod === m.id
                    ? `${m.color} bg-gray-50 text-gray-900`
                    : 'border-gray-100 text-gray-500 hover:border-gray-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bank transfer details */}
        {paymentMethod === 'bank_transfer' && (
          <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
            <p className="font-semibold text-gray-700">Thông tin chuyển khoản:</p>
            <div className="space-y-1 text-gray-600">
              <div className="flex justify-between"><span>Ngân hàng:</span><strong>VCB (Vietcombank)</strong></div>
              <div className="flex justify-between"><span>Số TK:</span><strong>1234567890</strong></div>
              <div className="flex justify-between"><span>Chủ TK:</span><strong>CONG TY ANDYVISA</strong></div>
              <div className="flex justify-between"><span>Nội dung:</span><strong>{order.order_code}</strong></div>
              <div className="flex justify-between text-brand-accent"><span>Số tiền:</span><strong>{price}đ</strong></div>
            </div>
          </div>
        )}

        {/* VNPay/MoMo placeholder */}
        {(paymentMethod === 'vnpay' || paymentMethod === 'momo') && (
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <div className="w-40 h-40 mx-auto bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-sm">
              QR Code
              <br />
              (tích hợp {paymentMethod.toUpperCase()})
            </div>
            <p className="text-xs text-gray-400 mt-2">Quét mã QR bằng app {paymentMethod === 'momo' ? 'MoMo' : 'VNPay'}</p>
          </div>
        )}

        <button
          onClick={handlePay}
          disabled={paying}
          className="w-full btn-primary py-4 text-base flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {paying ? <Loader2 size={18} className="animate-spin" /> : <CreditCard size={18} />}
          {paying ? 'Đang xử lý...' : `Xác nhận thanh toán ${price}đ`}
        </button>
      </div>
    </div>
  );
}

function PaidPanel({ order }: { order: Order }) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center space-y-3">
      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle size={24} className="text-green-600" />
      </div>
      <h3 className="font-bold text-green-900">Đã thanh toán thành công!</h3>
      <p className="text-sm text-green-700">
        Đã nhận <strong>{order.quoted_price?.toLocaleString('vi-VN')}đ</strong>.
        Nhân viên đang tiến hành xử lý visa của bạn.
      </p>
    </div>
  );
}

function ProcessingPanel({ order }: { order: Order }) {
  return (
    <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 text-center space-y-3">
      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
        <RefreshCw size={24} className="text-purple-600 animate-spin" style={{ animationDuration: '3s' }} />
      </div>
      <h3 className="font-bold text-purple-900">
        {order.status === 'submitted' ? 'Đã nộp hồ sơ Đại Sứ Quán' : 'Đang xử lý hồ sơ'}
      </h3>
      <p className="text-sm text-purple-700">
        {order.status === 'submitted'
          ? 'Hồ sơ đã được nộp cho Đại Sứ Quán. Chúng tôi sẽ thông báo khi có kết quả.'
          : 'Đang hoàn thiện và kiểm tra hồ sơ trước khi nộp Đại Sứ Quán.'}
      </p>
    </div>
  );
}

function ApprovedPanel({ order }: { order: Order }) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <Award size={32} className="text-green-600" />
      </div>
      <h3 className="text-xl font-bold text-green-900">Visa được chấp thuận! 🎉</h3>
      <p className="text-sm text-green-700">
        Chúc mừng {order.customer_name}! Visa {order.country} của bạn đã được chấp thuận.
        Nhân viên sẽ liên hệ để bàn giao kết quả.
      </p>
      <a
        href="tel:+84708880000"
        className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold text-sm hover:bg-green-700 transition-colors"
      >
        <Phone size={16} /> Liên hệ nhận visa
      </a>
    </div>
  );
}

function RejectedPanel({ order }: { order: Order }) {
  const latestNote = order.status_history
    ?.filter((h) => h.to_status === 'rejected')
    .slice(-1)[0]?.note;

  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
          <XCircle size={24} className="text-red-500" />
        </div>
        <div>
          <h3 className="font-bold text-red-900">Hồ sơ bị từ chối</h3>
          <p className="text-sm text-red-700">Đại Sứ Quán đã từ chối hồ sơ visa {order.country}.</p>
        </div>
      </div>
      {latestNote && (
        <div className="bg-white rounded-xl p-4 text-sm text-gray-700 border border-red-100">
          <strong>Lý do:</strong> {latestNote}
        </div>
      )}
      <a
        href="tel:+84708880000"
        className="flex items-center justify-center gap-2 w-full py-3 bg-red-600 text-white rounded-xl font-semibold text-sm hover:bg-red-700 transition-colors"
      >
        <Phone size={16} /> Gọi tư vấn kháng cáo
      </a>
    </div>
  );
}

function DocumentsSection({ documents }: { documents: OrderDocument[] }) {
  const [open, setOpen] = useState(false);
  const grouped = documents.reduce((acc, doc) => {
    const key = doc.category_label || doc.category;
    if (!acc[key]) acc[key] = [];
    acc[key].push(doc);
    return acc;
  }, {} as Record<string, OrderDocument[]>);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-400" />
          <span className="font-semibold text-gray-700 text-sm">Hồ sơ đã upload ({documents.length} file)</span>
        </div>
        <span className="text-xs text-gray-400">{open ? 'Thu gọn' : 'Xem'}</span>
      </button>
      {open && (
        <div className="px-6 pb-5 space-y-4 border-t border-gray-100 pt-4">
          {Object.entries(grouped).map(([cat, docs]) => (
            <div key={cat}>
              <p className="text-xs font-semibold text-gray-400 uppercase mb-2">{cat}</p>
              <div className="space-y-2">
                {docs.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2">
                    <FileText size={14} className="text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700 flex-1 truncate">{doc.file_name}</span>
                    <DocStatus status={doc.status} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DocStatus({ status }: { status: string }) {
  const map: Record<string, { label: string; class: string }> = {
    pending: { label: 'Chờ duyệt', class: 'bg-gray-100 text-gray-600' },
    ok: { label: 'Đạt', class: 'bg-green-100 text-green-700' },
    missing: { label: 'Thiếu', class: 'bg-red-100 text-red-700' },
    expired: { label: 'Hết hạn', class: 'bg-orange-100 text-orange-700' },
    invalid: { label: 'Không hợp lệ', class: 'bg-red-100 text-red-700' },
  };
  const s = map[status] || map.pending;
  return <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${s.class}`}>{s.label}</span>;
}

function StatusHistory({ history }: { history: Order['status_history'] }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Lịch sử cập nhật</h3>
      <div className="space-y-3">
        {history?.map((h, i) => (
          <div key={h.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-brand-accent mt-1.5 flex-shrink-0" />
              {i < (history.length - 1) && <div className="w-px flex-1 bg-gray-100 my-1" />}
            </div>
            <div className="pb-2">
              <p className="text-sm font-semibold text-gray-900">{ORDER_STATUS_LABELS[h.to_status as TOrderStatus]}</p>
              {h.note && <p className="text-xs text-gray-500 mt-0.5">{h.note}</p>}
              <p className="text-xs text-gray-400 mt-0.5">
                {new Date(h.created_at).toLocaleString('vi-VN')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
