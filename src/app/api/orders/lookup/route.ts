import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';

// Customer self-service: look up order by code + email
export async function POST(req: NextRequest) {
  try {
    const { order_code, email } = await req.json();
    if (!order_code || !email) {
      return NextResponse.json({ error: 'Thiếu mã đơn hoặc email' }, { status: 400 });
    }

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        documents:order_documents(*),
        status_history:order_status_history(* ORDER BY created_at ASC)
      `)
      .eq('order_code', order_code.toUpperCase().trim())
      .eq('customer_email', email.toLowerCase().trim())
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Không tìm thấy đơn với thông tin này' }, { status: 404 });
    }

    return NextResponse.json({ order: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
