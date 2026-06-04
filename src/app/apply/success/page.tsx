import Link from 'next/link';
import { CheckCircle, Clock, Mail, Phone } from 'lucide-react';
import { CopyButton } from './CopyButton';

export default function ApplySuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string; code?: string };
}) {
  const orderId = searchParams.orderId;
  const orderCode = searchParams.code;

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-8">
        {/* Success icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle size={40} className="text-green-500" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Đơn đã được gửi!</h1>
          <p className="text-gray-500 mt-2">
            Nhân viên sẽ xem xét hồ sơ và thông báo kết quả qua email trong vòng 24h làm việc.
          </p>
        </div>

        {/* Order code */}
        {orderCode && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-3">
            <p className="text-sm text-gray-500 font-medium">Mã đơn của bạn</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl font-bold text-gray-900 tracking-widest font-mono">
                {orderCode}
              </span>
              <CopyButton text={orderCode} />
            </div>
            <p className="text-xs text-gray-400">
              Lưu mã này để theo dõi trạng thái hồ sơ
            </p>
          </div>
        )}

        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-left space-y-4">
          <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Bước tiếp theo</h2>
          <div className="space-y-3">
            {[
              { icon: Clock, text: 'Nhân viên xem xét hồ sơ (trong 24h)', done: true },
              { icon: Mail, text: 'Nhận email báo giá + thông tin thiếu', done: false },
              { icon: CheckCircle, text: 'Thanh toán và theo dõi tiến độ', done: false },
            ].map(({ icon: Icon, text, done }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-green-100' : 'bg-gray-100'}`}>
                  <Icon size={16} className={done ? 'text-green-600' : 'text-gray-400'} />
                </div>
                <p className={`text-sm ${done ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          {orderId && (
            <Link
              href={`/order/${orderId}`}
              className="flex-1 btn-primary py-3.5 text-center text-sm font-semibold"
            >
              Theo dõi đơn →
            </Link>
          )}
          <a
            href="tel:+84708880000"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors text-sm"
          >
            <Phone size={16} />
            Gọi tư vấn
          </a>
        </div>

        <Link href="/" className="text-sm text-gray-400 hover:text-brand-accent transition-colors">
          ← Về trang chủ
        </Link>
      </div>
    </main>
  );
}
