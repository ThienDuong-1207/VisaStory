import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';

// Save document metadata after client-side upload
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { category, category_label, file_name, file_path, file_size, mime_type } = body;

    if (!category || !file_name || !file_path) {
      return NextResponse.json({ error: 'Thiếu thông tin file' }, { status: 400 });
    }

    const supabase = createServerClient();

    // Verify order exists
    const { data: order } = await supabase
      .from('orders')
      .select('id')
      .eq('id', params.id)
      .single();

    if (!order) {
      return NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
    }

    const { data, error } = await supabase
      .from('order_documents')
      .insert([
        {
          order_id: params.id,
          category,
          category_label,
          file_name,
          file_path,
          file_size,
          mime_type,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ document: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lỗi hệ thống';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
