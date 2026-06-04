import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { createServerClient } from '@/lib/supabaseServer';
import OrderStatus from './OrderStatus';
import type { Order } from '@/lib/orders';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { orderId: string } }) {
  return {
    title: `Theo dõi đơn ${params.orderId} — AndyVisa`,
  };
}

export default async function OrderPage({ params }: { params: { orderId: string } }) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('orders')
    .select('*, documents:order_documents(*), status_history:order_status_history(*)')
    .eq('id', params.orderId)
    .single();

  if (error || !data) notFound();

  const order = data as unknown as Order;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container-main px-4 py-3">
          <nav className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/" className="hover:text-brand-accent transition-colors">Trang chủ</Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Theo dõi đơn — {order.order_code}</span>
          </nav>
        </div>
      </div>

      <div className="container-main px-4 py-8">
        <OrderStatus order={order} />
      </div>
    </main>
  );
}
