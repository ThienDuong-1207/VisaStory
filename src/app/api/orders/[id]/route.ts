import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';

// Get order by ID (with documents and history)
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*, documents:order_documents(*), status_history:order_status_history(*)')
      .eq('id', params.id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
    }

    return NextResponse.json({ order: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Staff: update order (status, price, notes, missing docs)
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const supabase = createServerClient();

    // Get current order to record status history
    const { data: current } = await supabase
      .from('orders')
      .select('status')
      .eq('id', params.id)
      .single();

    const updates: Record<string, unknown> = {};
    const allowedFields = [
      'status', 'quoted_price', 'quoted_note', 'missing_docs',
      'assigned_to', 'payment_method', 'payment_ref', 'paid_at',
    ];
    for (const field of allowedFields) {
      if (field in body) updates[field] = body[field];
    }

    const { data, error } = await supabase
      .from('orders')
      .update(updates)
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    // Record status change in history
    if (body.status && body.status !== current?.status) {
      await supabase.from('order_status_history').insert([
        {
          order_id: params.id,
          from_status: current?.status,
          to_status: body.status,
          note: body.status_note || null,
        },
      ]);
    }

    return NextResponse.json({ order: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Lookup by order code + email (customer self-lookup, no auth)
export async function POST(
  req: NextRequest,
  { params: _params }: { params: { id: string } }
) {
  // Route: POST /api/orders/lookup
  try {
    const { order_code, email } = await req.json();
    if (!order_code || !email) {
      return NextResponse.json({ error: 'Thiếu mã đơn hoặc email' }, { status: 400 });
    }

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*, documents:order_documents(*), status_history:order_status_history(*)')
      .eq('order_code', order_code.toUpperCase())
      .eq('customer_email', email.toLowerCase())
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
