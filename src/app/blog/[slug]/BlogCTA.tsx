'use client';

import { useModal } from '@/context/ModalContext';

export default function BlogCTA() {
  const { openModal } = useModal();

  return (
    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 sm:p-8 text-center shadow-lg">
      <p className="text-2xl font-bold text-white mb-2">Cần tư vấn thêm?</p>
      <p className="text-orange-100 mb-5">
        Đội ngũ chuyên gia AndyVisa sẵn sàng hỗ trợ bạn — miễn phí, không ràng buộc.
      </p>
      <button
        onClick={() => openModal()}
        className="bg-white text-brand-accent font-semibold px-8 py-3 rounded-full hover:bg-orange-50 transition-colors shadow-md"
      >
        Đăng ký tư vấn miễn phí
      </button>
    </div>
  );
}
