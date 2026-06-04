import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { createServerClient } from '@/lib/supabaseServer';
import { ORDER_STATUS_LABELS } from '@/lib/orders';
import type { OrderStatus } from '@/lib/orders';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD, // Google App Password (not login password)
  },
});

function buildQuotedEmail(order: {
  order_code: string;
  customer_name: string;
  visa_type_name: string;
  country: string;
  quoted_price: number;
  quoted_note?: string;
  missing_docs?: string[];
}) {
  const price = order.quoted_price.toLocaleString('vi-VN');
  const missingSection =
    order.missing_docs && order.missing_docs.length > 0
      ? `
        <div style="background:#FFF8F5;border-left:4px solid #F97316;padding:16px;border-radius:8px;margin:20px 0">
          <p style="font-weight:bold;color:#F97316;margin:0 0 8px">⚠️ Cần bổ sung giấy tờ:</p>
          <ul style="margin:0;padding-left:20px;color:#374151">
            ${order.missing_docs.map((d) => `<li>${d}</li>`).join('')}
          </ul>
        </div>`
      : '';

  return `
<!DOCTYPE html>
<html>
<body style="font-family:'Segoe UI',sans-serif;background:#f9fafb;margin:0;padding:24px">
  <div style="max-width:600px;margin:0 auto;background:white;border-radius:16px;overflow:hidden;box-shadow:0 2px 16px rgba(0,0,0,0.08)">
    <div style="background:linear-gradient(135deg,#F97316,#FBBF24);padding:32px;text-align:center">
      <h1 style="color:white;margin:0;font-size:24px">AndyVisa</h1>
      <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;font-size:14px">Kết quả xem xét hồ sơ</p>
    </div>
    <div style="padding:32px">
      <p style="color:#374151;font-size:16px">Xin chào <strong>${order.customer_name}</strong>,</p>
      <p style="color:#6B7280">Chúng tôi đã xem xét xong hồ sơ ${order.visa_type_name} (${order.country}) của bạn.</p>

      <div style="background:#F0FDF4;border:1px solid #86EFAC;border-radius:12px;padding:20px;margin:20px 0">
        <p style="margin:0 0 4px;color:#15803D;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.05em">Phí dịch vụ</p>
        <p style="margin:0;font-size:32px;font-weight:800;color:#15803D">${price}đ</p>
      </div>

      ${missingSection}

      ${order.quoted_note ? `<p style="color:#6B7280;background:#F9FAFB;padding:16px;border-radius:8px"><strong>Ghi chú từ nhân viên:</strong><br>${order.quoted_note}</p>` : ''}

      <a href="${process.env.NEXT_PUBLIC_APP_URL}/order/${order.order_code}"
         style="display:inline-block;background:linear-gradient(135deg,#F97316,#FBBF24);color:white;text-decoration:none;padding:14px 32px;border-radius:10px;font-weight:700;font-size:16px;margin:16px 0">
        Thanh toán ngay →
      </a>

      <p style="color:#9CA3AF;font-size:13px;margin-top:24px">
        Mã đơn của bạn: <strong style="color:#111">${order.order_code}</strong><br>
        Nếu cần hỗ trợ, gọi <a href="tel:+84708880000" style="color:#F97316">0708 880 000</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

function buildStatusEmail(order: {
  order_code: string;
  customer_name: string;
  country: string;
  status: OrderStatus;
  status_note?: string;
}) {
  const label = ORDER_STATUS_LABELS[order.status];
  return `
<!DOCTYPE html>
<html>
<body style="font-family:'Segoe UI',sans-serif;background:#f9fafb;margin:0;padding:24px">
  <div style="max-width:600px;margin:0 auto;background:white;border-radius:16px;overflow:hidden;box-shadow:0 2px 16px rgba(0,0,0,0.08)">
    <div style="background:linear-gradient(135deg,#F97316,#FBBF24);padding:32px;text-align:center">
      <h1 style="color:white;margin:0;font-size:24px">AndyVisa</h1>
    </div>
    <div style="padding:32px">
      <p>Xin chào <strong>${order.customer_name}</strong>,</p>
      <p>Hồ sơ visa ${order.country} của bạn vừa được cập nhật:</p>
      <div style="background:#F9FAFB;border-radius:10px;padding:20px;text-align:center;margin:20px 0">
        <p style="font-size:20px;font-weight:800;color:#111;margin:0">${label}</p>
      </div>
      ${order.status_note ? `<p style="color:#6B7280">${order.status_note}</p>` : ''}
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/order/${order.order_code}"
         style="display:inline-block;background:#F97316;color:white;text-decoration:none;padding:12px 28px;border-radius:8px;font-weight:700">
        Xem chi tiết đơn →
      </a>
      <p style="color:#9CA3AF;font-size:13px;margin-top:24px">Mã đơn: <strong>${order.order_code}</strong></p>
    </div>
  </div>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  try {
    const { order_id, type, status_note } = await req.json();
    if (!order_id) return NextResponse.json({ error: 'Missing order_id' }, { status: 400 });

    const supabase = createServerClient();
    const { data: order } = await supabase
      .from('orders')
      .select('*')
      .eq('id', order_id)
      .single();

    if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

    let subject = '';
    let html = '';

    if (type === 'quoted') {
      subject = `[AndyVisa] Kết quả xem xét hồ sơ visa ${order.country} — ${order.order_code}`;
      html = buildQuotedEmail({
        order_code: order.order_code,
        customer_name: order.customer_name,
        visa_type_name: order.visa_type_name,
        country: order.country,
        quoted_price: order.quoted_price,
        quoted_note: order.quoted_note,
        missing_docs: order.missing_docs,
      });
    } else {
      subject = `[AndyVisa] Cập nhật hồ sơ: ${ORDER_STATUS_LABELS[order.status as OrderStatus]} — ${order.order_code}`;
      html = buildStatusEmail({
        order_code: order.order_code,
        customer_name: order.customer_name,
        country: order.country,
        status: order.status as OrderStatus,
        status_note,
      });
    }

    await transporter.sendMail({
      from: `"AndyVisa" <${process.env.GMAIL_USER}>`,
      to: order.customer_email,
      subject,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Email error';
    console.error('[notify]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
