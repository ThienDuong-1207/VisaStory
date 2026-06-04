'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import type { Order } from '@/lib/orders';
import { ORDER_STATUS_LABELS } from '@/lib/orders';

export default function OrderLookupPage() {
  const [orderCode, setOrderCode] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Order | null>(null);
  const [error, setError] = useState('');

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const res = await fetch('/api/orders/lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order_code: orderCode, email }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Không tìm thấy đơn');
    } else {
      setResult(data.order);
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Tra cứu hồ sơ</h1>
          <p className="text-gray-500 text-sm mt-2">Nhập mã đơn và email để xem trạng thái</p>
        </div>

        <form onSubmit={handleLookup} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Mã đơn</label>
            <input
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value.toUpperCase())}
              placeholder="AV-XXXXXX"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Email đăng ký</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm flex items-center gap-2">
              <AlertCircle size={14} /> {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            {loading ? 'Đang tìm...' : 'Tra cứu'}
          </button>
        </form>

        {result && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Mã đơn</p>
                <p className="font-bold font-mono text-gray-900 text-lg">{result.order_code}</p>
              </div>
              <span className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
                {ORDER_STATUS_LABELS[result.status]}
              </span>
            </div>
            <div className="text-sm space-y-1 text-gray-600">
              <p><strong>Visa:</strong> {result.visa_type_name} ({result.country})</p>
              <p><strong>Ngày đăng ký:</strong> {new Date(result.created_at).toLocaleDateString('vi-VN')}</p>
            </div>
            <Link
              href={`/order/${result.id}`}
              className="block text-center btn-primary py-3 text-sm"
            >
              Xem chi tiết đơn →
            </Link>
          </div>
        )}

        <p className="text-center text-sm text-gray-400">
          <Link href="/" className="hover:text-brand-accent transition-colors">← Về trang chủ</Link>
        </p>
      </div>
    </main>
  );
}
