import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { ConsultationFormData, ApiResponse } from '@/types';

const db = supabase.from as (table: string) => any; // eslint-disable-line

const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidPhoneVN = (phone: string): boolean =>
  /^(0|\+84)[1-9]\d{8,9}$/.test(phone.replace(/\s/g, ''));

export async function POST(req: NextRequest) {
  try {
    const body: ConsultationFormData = await req.json();

    if (!body.fullName || body.fullName.trim().length < 2) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 400, message: 'Tên không hợp lệ', error: 'Name too short' },
        { status: 400 }
      );
    }

    if (!isValidPhoneVN(body.phoneNumber)) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 400, message: 'Số điện thoại không hợp lệ', error: 'Invalid phone number' },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 400, message: 'Email không hợp lệ', error: 'Invalid email' },
        { status: 400 }
      );
    }

    if (!body.visaType || body.visaType.trim().length === 0) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 400, message: 'Vui lòng chọn loại visa', error: 'Visa type required' },
        { status: 400 }
      );
    }

    if (!body.agreeTerms) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 400, message: 'Vui lòng đồng ý với điều khoản', error: 'Terms not agreed' },
        { status: 400 }
      );
    }

    // Check duplicates (same phone + visa type within 24h)
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const { data: recent } = await db('consultations')
      .select('id')
      .eq('phone_number', body.phoneNumber)
      .eq('visa_type', body.visaType)
      .gte('created_at', twentyFourHoursAgo.toISOString());

    if (recent && recent.length > 0) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 200, message: 'Bạn đã gửi yêu cầu rồi. Chúng tôi sẽ liên hệ sớm.' },
        { status: 200 }
      );
    }

    const { data: consultation, error } = await db('consultations')
      .insert([
        {
          full_name: body.fullName.trim(),
          phone_number: body.phoneNumber.replace(/\s/g, ''),
          email: body.email.toLowerCase(),
          visa_type: body.visaType,
          message: body.message || null,
          status: 'new',
          source: body.source || 'form',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json<ApiResponse<null>>(
        { status: 500, message: 'Lỗi hệ thống. Vui lòng thử lại.', error: error.message },
        { status: 500 }
      );
    }

    const newConsultation = consultation?.[0];

    if (!newConsultation) {
      return NextResponse.json<ApiResponse<null>>(
        { status: 500, message: 'Không thể tạo yêu cầu tư vấn', error: 'Failed to create consultation' },
        { status: 500 }
      );
    }

    return NextResponse.json<ApiResponse<{ id: string; referenceId: string }>>(
      {
        status: 201,
        message: 'Yêu cầu tư vấn đã được gửi thành công!',
        data: {
          id: newConsultation.id,
          referenceId: newConsultation.id.substring(0, 8).toUpperCase(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Request error:', error);
    return NextResponse.json<ApiResponse<null>>(
      {
        status: 500,
        message: 'Lỗi xử lý yêu cầu',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { data: consultations, error } = await db('consultations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) throw error;

    return NextResponse.json<ApiResponse<typeof consultations>>(
      { status: 200, message: 'Lấy danh sách tư vấn thành công', data: consultations },
      { status: 200 }
    );
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json<ApiResponse<null>>(
      {
        status: 500,
        message: 'Lỗi lấy dữ liệu',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
