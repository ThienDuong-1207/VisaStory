import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      visa_slug,
      visa_type_id,
      visa_type_name,
      country,
      customer_name,
      customer_email,
      customer_phone,
      passport_number,
      travel_date,
      notes,
    } = body;

    if (!visa_slug || !customer_name || !customer_email || !customer_phone) {
      return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });
    }

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('orders')
      .insert([
        {
          order_code: '',
          visa_slug,
          visa_type_id,
          visa_type_name,
          country,
          customer_name: customer_name.trim(),
          customer_email: customer_email.trim().toLowerCase(),
          customer_phone: customer_phone.trim(),
          passport_number: passport_number?.trim(),
          travel_date: travel_date || null,
          notes: notes?.trim(),
          status: 'new',
        },
      ])
      .select()
      .single();

    if (error) throw error;

    // Record initial status history
    await supabase.from('order_status_history').insert([
      { order_id: data.id, from_status: null, to_status: 'new', note: 'Đơn được tạo' },
    ]);

    return NextResponse.json({ order: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Staff: list all orders with filters
export async function GET(req: NextRequest) {
  try {
    const supabase = createServerClient();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = 20;
    const offset = (page - 1) * limit;

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }
    if (search) {
      query = query.or(
        `order_code.ilike.%${search}%,customer_name.ilike.%${search}%,customer_email.ilike.%${search}%,customer_phone.ilike.%${search}%`
      );
    }

    const { data, error, count } = await query;
    if (error) throw error;

    return NextResponse.json({ orders: data, total: count, page, limit });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
