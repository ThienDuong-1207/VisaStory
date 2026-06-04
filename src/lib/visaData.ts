export interface VisaType {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  processingTime: string;
  validity: string;
  entries: string;
  stayDuration: string;
  features: string[];
  isPopular?: boolean;
  note?: string;
}

export interface DocumentGroup {
  title: string;
  emoji: string;
  items: string[];
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface ReviewItem {
  author: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
  color: string;
  visaType: string;
}

export interface VisaDetail {
  slug: string;
  country: string;
  countryEn: string;
  flag: string;
  image: string;
  heroTitle: string;
  description: string;
  stats: {
    processingTime: string;
    validity: string;
    entries: string;
    successRate: string;
  };
  visaTypes: VisaType[];
  documents: DocumentGroup[];
  processSteps: ProcessStep[];
  highlights: { title: string; desc: string }[];
  faqs: FAQ[];
  reviews: ReviewItem[];
  relatedSlugs: string[];
}

export const VISA_DATA: VisaDetail[] = [
  {
    slug: 'usa',
    country: 'Mỹ (USA)',
    countryEn: 'United States',
    flag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Mỹ — Hướng dẫn đầy đủ cho người Việt Nam',
    description: 'Dịch vụ làm visa Mỹ B1/B2, F-1 chuyên nghiệp. Tư vấn hồ sơ, chuẩn bị phỏng vấn, tỷ lệ thành công 97%.',
    stats: {
      processingTime: '5–7 ngày',
      validity: '10 năm',
      entries: 'Nhiều lần',
      successRate: '97%',
    },
    visaTypes: [
      {
        id: 'b1b2',
        name: 'Visa B1/B2 — Du lịch & Thương mại',
        price: 'Từ 3.500.000đ',
        priceNum: 3500000,
        processingTime: '5–7 ngày làm việc',
        validity: '10 năm',
        entries: 'Nhiều lần',
        stayDuration: 'Tối đa 6 tháng/lần',
        isPopular: true,
        features: [
          'Tư vấn hồ sơ 1-1 với chuyên viên',
          'Chuẩn bị và review hồ sơ toàn bộ',
          'Hỗ trợ điền DS-160 chính xác',
          'Luyện phỏng vấn thực tế (30 phút)',
          'Đặt lịch phỏng vấn tại Đại sứ quán',
          'Theo dõi hồ sơ sau phỏng vấn',
          'Cam kết hoàn tiền nếu bị từ chối do lỗi hồ sơ',
        ],
        note: 'Phí visa ĐSQ Mỹ 185 USD chưa bao gồm trong gói dịch vụ.',
      },
      {
        id: 'f1',
        name: 'Visa F-1 — Du học',
        price: 'Từ 4.000.000đ',
        priceNum: 4000000,
        processingTime: '3–5 ngày làm việc',
        validity: 'Theo thời hạn I-20',
        entries: 'Nhiều lần',
        stayDuration: 'Suốt thời gian học',
        features: [
          'Tư vấn trường & ngành học phù hợp',
          'Chuẩn bị hồ sơ nhập học (I-20)',
          'Điền và nộp SEVIS Fee',
          'Luyện phỏng vấn F-1 chuyên sâu',
          'Chuẩn bị Statement of Purpose',
          'Hỗ trợ sau phỏng vấn',
        ],
        note: 'Phí SEVIS $350 chưa bao gồm trong gói.',
      },
      {
        id: 'eb5',
        name: 'Visa EB-5 — Đầu tư định cư',
        price: 'Từ 50.000.000đ',
        priceNum: 50000000,
        processingTime: '12–18 tháng',
        validity: 'Thường trú (Green Card)',
        entries: 'Không giới hạn',
        stayDuration: 'Định cư vĩnh viễn',
        features: [
          'Tư vấn chiến lược đầu tư EB-5',
          'Kết nối với luật sư di trú Mỹ',
          'Chuẩn bị hồ sơ I-526 toàn bộ',
          'Theo dõi tiến trình tại USCIS',
          'Hỗ trợ phỏng vấn lãnh sự',
          'Sau định cư: hỗ trợ I-829',
        ],
        note: 'Mức đầu tư tối thiểu 800.000 USD.',
      },
    ],
    documents: [
      {
        title: 'Giấy tờ cá nhân',
        emoji: '🪪',
        items: [
          'Hộ chiếu còn hạn ít nhất 6 tháng sau ngày về',
          'CCCD/CMND bản gốc + 1 bản photo',
          '2 ảnh thẻ 5x5cm nền trắng, chụp trong 6 tháng gần nhất',
          'Hộ chiếu cũ (nếu có)',
        ],
      },
      {
        title: 'Giấy tờ tài chính',
        emoji: '💰',
        items: [
          'Sao kê tài khoản ngân hàng 3–6 tháng gần nhất',
          'Số dư tối thiểu 80–150 triệu đồng (tùy hồ sơ)',
          'Sổ tiết kiệm, chứng chỉ quỹ (nếu có)',
          'Giấy chứng nhận tài sản bất động sản (lợi thế lớn)',
        ],
      },
      {
        title: 'Giấy tờ công việc',
        emoji: '💼',
        items: [
          'Hợp đồng lao động + thư xác nhận công tác',
          'Bảng lương 3 tháng gần nhất',
          'Giấy phép kinh doanh (nếu tự kinh doanh)',
          'Bảng khai thuế/hóa đơn doanh nghiệp',
        ],
      },
      {
        title: 'Kế hoạch chuyến đi',
        emoji: '✈️',
        items: [
          'Itinerary chi tiết từng ngày (điểm đến, khách sạn)',
          'Xác nhận đặt phòng khách sạn',
          'Vé máy bay khứ hồi (hoặc hành trình dự kiến)',
          'Lý do và mục đích chuyến đi',
        ],
      },
      {
        title: 'Giấy tờ ràng buộc Việt Nam',
        emoji: '🏠',
        items: [
          'Giấy kết hôn / Sổ hộ khẩu (chứng minh có gia đình)',
          'Giấy chứng nhận sở hữu nhà đất (nếu có)',
          'Giấy tờ cho thấy bạn sẽ trở về Việt Nam',
        ],
      },
    ],
    processSteps: [
      {
        title: 'Tư vấn & Đánh giá hồ sơ',
        desc: 'Chuyên viên phân tích hồ sơ, đánh giá điểm mạnh/yếu và đề xuất chiến lược phù hợp nhất.',
      },
      {
        title: 'Chuẩn bị & Hoàn thiện hồ sơ',
        desc: 'Hỗ trợ điền DS-160, chuẩn bị itinerary, review toàn bộ giấy tờ trước khi nộp.',
      },
      {
        title: 'Đặt lịch & Luyện phỏng vấn',
        desc: 'Đặt lịch phỏng vấn tại ĐSQ Mỹ và luyện tập các câu hỏi thường gặp trong 30 phút.',
      },
      {
        title: 'Phỏng vấn & Nhận visa',
        desc: 'Hỗ trợ trong ngày phỏng vấn, theo dõi kết quả và thông báo ngay khi có thư visa.',
      },
    ],
    highlights: [
      {
        title: 'Tỷ lệ thành công 97%',
        desc: 'Hơn 10 năm kinh nghiệm visa Mỹ, chúng tôi biết chính xác điều Đại sứ quán tìm kiếm.',
      },
      {
        title: 'Cam kết hoàn tiền',
        desc: 'Nếu bị từ chối do lỗi hồ sơ từ phía chúng tôi, hoàn lại 100% phí dịch vụ.',
      },
      {
        title: 'Hỗ trợ 24/7',
        desc: 'Liên hệ bất kỳ lúc nào qua Zalo, hotline hoặc email. Không để bạn lo lắng một mình.',
      },
    ],
    faqs: [
      {
        q: 'Tôi cần bao nhiêu tiền trong tài khoản để xin visa Mỹ?',
        a: 'Không có quy định cứng, nhưng thực tế hồ sơ tốt thường có từ 80–150 triệu trong tài khoản. Quan trọng hơn là dòng tiền đều đặn và thể hiện nguồn thu nhập ổn định.',
      },
      {
        q: 'Phỏng vấn visa Mỹ kéo dài bao lâu? Hỏi gì?',
        a: 'Phỏng vấn thường chỉ 2–5 phút. Câu hỏi phổ biến: Mục đích đi Mỹ? Làm nghề gì? Thu nhập bao nhiêu? Có người thân ở Mỹ không? Ai trả tiền cho chuyến đi? Trả lời ngắn gọn, tự tin, trung thực.',
      },
      {
        q: 'Bị từ chối visa Mỹ lần trước, có nộp lại được không?',
        a: 'Được. Nhưng cần phân tích lý do bị từ chối để khắc phục triệt để. Nộp lại ngay sau khi bị từ chối mà không cải thiện hồ sơ thường dẫn đến kết quả tương tự.',
      },
      {
        q: 'Phí visa Mỹ 185 USD có được hoàn lại không?',
        a: 'Không. Phí visa 185 USD thu bởi Đại sứ quán Mỹ không hoàn lại dù được hay không được visa. Phí này bạn nộp trực tiếp, không qua dịch vụ.',
      },
      {
        q: 'Thời gian từ khi nộp hồ sơ đến khi có visa là bao lâu?',
        a: 'Trung bình 5–7 ngày làm việc sau phỏng vấn. Một số trường hợp phức tạp có thể mất 60–90 ngày (Administrative Processing). Nên nộp hồ sơ trước chuyến đi ít nhất 2–3 tháng.',
      },
      {
        q: 'AndyVisa có thể hỗ trợ người ở tỉnh không?',
        a: 'Có. Chúng tôi hỗ trợ toàn quốc qua online. Tư vấn và chuẩn bị hồ sơ qua Zalo/email. Phỏng vấn tại ĐSQ ở Hà Nội hoặc TP.HCM thì bạn tự đến (chúng tôi luyện tập kỹ trước).',
      },
    ],
    reviews: [
      {
        author: 'Nguyễn Thanh H.',
        location: 'TP.HCM',
        rating: 5,
        text: 'Đã đậu visa Mỹ B1/B2 sau khi bị từ chối 1 lần trước đó. Team AndyVisa phân tích rất kỹ điểm yếu hồ sơ và giúp mình chuẩn bị lại hoàn toàn. Phỏng vấn chỉ mất 3 phút!',
        initials: 'TH',
        color: 'bg-orange-100 text-orange-700',
        visaType: 'Visa Mỹ B1/B2',
      },
      {
        author: 'Trần Minh K.',
        location: 'Hà Nội',
        rating: 5,
        text: 'Dịch vụ chuyên nghiệp từ A-Z. Từ điền DS-160 đến luyện phỏng vấn đều được hỗ trợ tận tình. Visa 10 năm nhiều lần về trong 5 ngày. Rất đáng tiền!',
        initials: 'MK',
        color: 'bg-blue-100 text-blue-700',
        visaType: 'Visa Mỹ B1/B2',
      },
    ],
    relatedSlugs: ['nhat-ban', 'schengen', 'han-quoc'],
  },

  {
    slug: 'nhat-ban',
    country: 'Nhật Bản',
    countryEn: 'Japan',
    flag: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Nhật Bản — Hướng dẫn chi tiết 2026',
    description: 'Dịch vụ visa Nhật Bản uy tín, tỷ lệ thành công cao. Hỗ trợ visa đơn, visa nhiều lần và visa dài hạn.',
    stats: {
      processingTime: '3–5 ngày',
      validity: '3–5 năm',
      entries: '1 hoặc nhiều lần',
      successRate: '99%',
    },
    visaTypes: [
      {
        id: 'tanzen-single',
        name: 'Visa Du lịch — Đơn lần (Tan-zen)',
        price: 'Từ 1.800.000đ',
        priceNum: 1800000,
        processingTime: '3–5 ngày làm việc',
        validity: '3 tháng',
        entries: '1 lần',
        stayDuration: 'Tối đa 15–30 ngày',
        isPopular: true,
        features: [
          'Kiểm tra & hoàn thiện hồ sơ đầy đủ',
          'Chuẩn bị itinerary chuyên nghiệp',
          'Nộp hồ sơ tại Đại sứ quán/Trung tâm tiếp nhận',
          'Theo dõi tiến trình và nhận hộ chiếu',
          'Hỗ trợ qua Zalo 24/7',
        ],
        note: 'Phí visa Nhật Bản hiện miễn phí cho người Việt Nam.',
      },
      {
        id: 'tanzen-multi',
        name: 'Visa Du lịch — Nhiều lần',
        price: 'Từ 2.500.000đ',
        priceNum: 2500000,
        processingTime: '3–5 ngày làm việc',
        validity: '3–5 năm',
        entries: 'Nhiều lần',
        stayDuration: 'Tối đa 30 ngày/lần',
        features: [
          'Tư vấn điều kiện xin visa nhiều lần',
          'Chuẩn bị hồ sơ chứng minh lịch sử đi lại tốt',
          'Hoàn thiện toàn bộ giấy tờ',
          'Nộp và theo dõi hồ sơ',
          'Tỷ lệ thành công cao với hồ sơ đã có lịch sử Nhật',
        ],
        note: 'Yêu cầu đã từng đến Nhật hoặc có visa Mỹ/Schengen còn hiệu lực.',
      },
      {
        id: 'business',
        name: 'Visa Thương mại / Công tác',
        price: 'Từ 2.200.000đ',
        priceNum: 2200000,
        processingTime: '3–5 ngày làm việc',
        validity: '3 tháng – 5 năm',
        entries: 'Theo loại visa',
        stayDuration: 'Tối đa 90 ngày/lần',
        features: [
          'Hỗ trợ thư mời từ đối tác Nhật Bản',
          'Chuẩn bị hồ sơ công ty đầy đủ',
          'Review giấy tờ trước khi nộp',
          'Theo dõi và cập nhật kết quả',
        ],
      },
    ],
    documents: [
      {
        title: 'Giấy tờ cá nhân',
        emoji: '🪪',
        items: [
          'Hộ chiếu còn hạn ít nhất 6 tháng sau ngày về',
          'CCCD bản gốc + 1 bản sao',
          '1 ảnh thẻ 4.5x4.5cm nền trắng (chụp trong 6 tháng)',
          'Hộ chiếu cũ (nếu có)',
        ],
      },
      {
        title: 'Giấy tờ tài chính',
        emoji: '💰',
        items: [
          'Sao kê tài khoản ngân hàng 3 tháng gần nhất',
          'Số dư tối thiểu 30–50 triệu đồng',
          'Sổ tiết kiệm (nếu có)',
          'Dòng tiền đều đặn, không nên nạp gấp trước khi nộp',
        ],
      },
      {
        title: 'Giấy tờ công việc',
        emoji: '💼',
        items: [
          'Hợp đồng lao động + thư xác nhận công tác',
          'Bảng lương 3 tháng (không bắt buộc nhưng có lợi thế)',
          'Giấy phép kinh doanh nếu tự kinh doanh',
          'Giấy xác nhận đăng ký thuế (nếu có)',
        ],
      },
      {
        title: 'Kế hoạch chuyến đi',
        emoji: '✈️',
        items: [
          'Itinerary chi tiết từng ngày ở Nhật',
          'Xác nhận đặt phòng khách sạn (Booking.com OK)',
          'Vé máy bay khứ hồi hoặc hành trình dự kiến',
        ],
      },
    ],
    processSteps: [
      {
        title: 'Nộp thông tin & Tư vấn',
        desc: 'Gửi thông tin cơ bản qua Zalo, chuyên viên đánh giá hồ sơ và báo danh sách giấy tờ cần thiết.',
      },
      {
        title: 'Chuẩn bị hồ sơ',
        desc: 'Chuẩn bị itinerary, review toàn bộ giấy tờ, điền mẫu đơn đúng chuẩn Đại sứ quán Nhật.',
      },
      {
        title: 'Nộp hồ sơ',
        desc: 'Nộp hồ sơ tại Đại sứ quán Nhật Bản hoặc Trung tâm tiếp nhận visa JVAC.',
      },
      {
        title: 'Nhận kết quả & Hộ chiếu',
        desc: 'Theo dõi tiến trình, nhận hộ chiếu dán visa và thông báo ngay cho bạn.',
      },
    ],
    highlights: [
      {
        title: 'Phí visa miễn phí',
        desc: 'Nhật Bản hiện miễn phí visa cho người Việt Nam — bạn chỉ trả phí dịch vụ của chúng tôi.',
      },
      {
        title: 'Hồ sơ chuẩn Nhật',
        desc: 'Đội ngũ am hiểu sâu yêu cầu của Đại sứ quán Nhật, đảm bảo itinerary và giấy tờ đúng format.',
      },
      {
        title: 'Tỷ lệ thành công 99%',
        desc: 'Nhật Bản là thị trường mạnh nhất của chúng tôi với gần 5.000 khách hàng đã thành công.',
      },
    ],
    faqs: [
      {
        q: 'Phí visa Nhật Bản hiện tại là bao nhiêu?',
        a: 'Từ năm 2023, Nhật Bản đã miễn phí thị thực cho công dân Việt Nam. Bạn chỉ cần trả phí dịch vụ của AndyVisa.',
      },
      {
        q: 'Tài khoản ngân hàng cần bao nhiêu tiền?',
        a: 'Không có quy định cứng. Thực tế, đi một mình cần khoảng 30–50 triệu, gia đình 4 người nên có 80–150 triệu. Quan trọng là dòng tiền đều đặn, không nên nạp gấp trước ngày nộp hồ sơ.',
      },
      {
        q: 'Tôi có thể tự nộp hồ sơ không?',
        a: 'Có, bạn có thể tự nộp tại Trung tâm tiếp nhận visa JVAC. Tuy nhiên, sai sót nhỏ trong itinerary hoặc thiếu giấy tờ có thể dẫn đến bị từ chối. Dùng dịch vụ giúp bạn an tâm hơn.',
      },
      {
        q: 'Bao giờ nên nộp hồ sơ trước chuyến đi?',
        a: 'Nên nộp trước 2–4 tuần. Không được nộp quá sớm (trước 3 tháng) vì Đại sứ quán sẽ không nhận.',
      },
      {
        q: 'Tôi có thể xin visa nhiều lần không?',
        a: 'Có nếu bạn đã có lịch sử đi Nhật tốt (không ở quá hạn) hoặc đang có visa Mỹ/Schengen còn hiệu lực. Visa nhiều lần có thể 3 năm hoặc 5 năm.',
      },
    ],
    reviews: [
      {
        author: 'Lê Thị M.',
        location: 'Đà Nẵng',
        rating: 5,
        text: 'Lần đầu đi Nhật, không biết chuẩn bị gì. AndyVisa hỗ trợ từ A-Z từ itinerary đến booking khách sạn. Visa ra trong 3 ngày. Cực kỳ hài lòng!',
        initials: 'TM',
        color: 'bg-red-100 text-red-700',
        visaType: 'Visa Nhật Bản',
      },
      {
        author: 'Phạm Quốc A.',
        location: 'Hà Nội',
        rating: 5,
        text: 'Đã làm visa Nhật 2 lần qua AndyVisa. Lần này được visa 5 năm nhiều lần. Đội ngũ rất nhiệt tình và chuyên nghiệp!',
        initials: 'QA',
        color: 'bg-pink-100 text-pink-700',
        visaType: 'Visa Nhật Bản nhiều lần',
      },
    ],
    relatedSlugs: ['han-quoc', 'dai-loan', 'usa'],
  },

  {
    slug: 'han-quoc',
    country: 'Hàn Quốc',
    countryEn: 'South Korea',
    flag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Hàn Quốc — Hướng dẫn từ A-Z cho người Việt',
    description: 'Visa Hàn Quốc du lịch, công tác, thăm thân. Thủ tục đơn giản, xử lý nhanh 3–5 ngày.',
    stats: {
      processingTime: '3–5 ngày',
      validity: '1–5 năm',
      entries: '1 hoặc nhiều lần',
      successRate: '98%',
    },
    visaTypes: [
      {
        id: 'c3-tourist',
        name: 'Visa C-3-9 — Du lịch',
        price: 'Từ 1.500.000đ',
        priceNum: 1500000,
        processingTime: '3–5 ngày làm việc',
        validity: '3 tháng – 5 năm',
        entries: '1 hoặc nhiều lần',
        stayDuration: 'Tối đa 90 ngày/lần',
        isPopular: true,
        features: [
          'Kiểm tra hồ sơ đầy đủ & đúng yêu cầu',
          'Chuẩn bị form xin visa online',
          'Nộp hồ sơ tại Đại sứ quán Hàn Quốc',
          'Theo dõi kết quả và nhận hộ chiếu',
          'Hỗ trợ nhanh qua Zalo',
        ],
        note: 'Phí visa 50 USD (khoảng 1.300.000đ) nộp trực tiếp cho ĐSQ.',
      },
      {
        id: 'c3-family',
        name: 'Visa C-3-2 — Thăm thân',
        price: 'Từ 1.800.000đ',
        priceNum: 1800000,
        processingTime: '3–5 ngày làm việc',
        validity: '3 tháng',
        entries: '1 lần',
        stayDuration: 'Tối đa 90 ngày',
        features: [
          'Tư vấn giấy tờ thăm thân cụ thể',
          'Chuẩn bị thư bảo lãnh từ người thân',
          'Hoàn thiện toàn bộ hồ sơ',
          'Nộp và theo dõi kết quả',
        ],
      },
    ],
    documents: [
      {
        title: 'Giấy tờ cá nhân',
        emoji: '🪪',
        items: [
          'Hộ chiếu còn hạn ít nhất 6 tháng',
          'CCCD/CMND bản gốc + bản sao',
          '1 ảnh thẻ 3.5x4.5cm nền trắng',
          'Hộ chiếu cũ (nếu có)',
        ],
      },
      {
        title: 'Giấy tờ tài chính',
        emoji: '💰',
        items: [
          'Sao kê ngân hàng 3 tháng gần nhất',
          'Số dư khuyến nghị 20–30 triệu đồng',
          'Thẻ tín dụng (nếu có)',
        ],
      },
      {
        title: 'Kế hoạch chuyến đi',
        emoji: '✈️',
        items: [
          'Itinerary chuyến đi',
          'Xác nhận đặt phòng khách sạn',
          'Vé máy bay khứ hồi',
        ],
      },
      {
        title: 'Giấy tờ công việc',
        emoji: '💼',
        items: [
          'Thư xác nhận công tác / Hợp đồng lao động',
          'Giấy phép kinh doanh (nếu tự kinh doanh)',
          'Giấy chứng nhận đăng ký học (nếu là sinh viên)',
        ],
      },
    ],
    processSteps: [
      {
        title: 'Tư vấn hồ sơ',
        desc: 'Đánh giá hồ sơ và xác định loại visa phù hợp (du lịch, thăm thân, công tác).',
      },
      {
        title: 'Điền form & Hoàn thiện hồ sơ',
        desc: 'Điền form xin visa trực tuyến và chuẩn bị toàn bộ giấy tờ cần thiết.',
      },
      {
        title: 'Nộp hồ sơ tại ĐSQ',
        desc: 'Nộp hồ sơ tại Đại sứ quán Hàn Quốc tại Hà Nội hoặc TP.HCM.',
      },
      {
        title: 'Nhận visa',
        desc: 'Nhận hộ chiếu dán visa và cập nhật thông tin chi tiết về quy định nhập cảnh.',
      },
    ],
    highlights: [
      {
        title: 'Xử lý siêu nhanh',
        desc: 'Visa Hàn Quốc thường ra kết quả trong 3–5 ngày làm việc — một trong những visa nhanh nhất.',
      },
      {
        title: 'Tỷ lệ thành công cao',
        desc: 'Hàn Quốc có tỷ lệ cấp visa cao nhất, đặc biệt với hồ sơ rõ ràng và đủ giấy tờ.',
      },
      {
        title: 'Visa nhiều lần',
        desc: 'Có thể xin visa 3–5 năm nhiều lần nếu có lịch sử đi lại tốt hoặc visa Mỹ/Schengen.',
      },
    ],
    faqs: [
      {
        q: 'Phí visa Hàn Quốc là bao nhiêu?',
        a: 'Phí visa do Đại sứ quán thu: 50 USD (~1.300.000đ) cho visa đơn, 80 USD cho visa nhiều lần. Phí dịch vụ AndyVisa tính riêng.',
      },
      {
        q: 'Có cần phỏng vấn không?',
        a: 'Thông thường không cần phỏng vấn với hồ sơ du lịch thông thường. Một số trường hợp đặc biệt mới được yêu cầu.',
      },
      {
        q: 'Có visa Mỹ/Nhật/Schengen, xin visa Hàn có dễ hơn không?',
        a: 'Có, rất nhiều. Nếu đang có visa Mỹ, Nhật, hoặc Schengen còn hiệu lực, bạn thậm chí có thể nhập cảnh Hàn Quốc không cần visa (K-ETA).',
      },
      {
        q: 'Thời gian nộp hồ sơ trước chuyến đi là bao lâu?',
        a: 'Nên nộp trước 2–3 tuần. Không nộp quá sớm (trước 3 tháng) vì ĐSQ sẽ không nhận.',
      },
    ],
    reviews: [
      {
        author: 'Hoàng Thu N.',
        location: 'TP.HCM',
        rating: 5,
        text: 'Làm visa Hàn cho cả nhóm 5 người, AndyVisa hỗ trợ nhanh gọn và chuyên nghiệp. Tất cả đều đậu trong 4 ngày. Cảm ơn team rất nhiều!',
        initials: 'TN',
        color: 'bg-blue-100 text-blue-700',
        visaType: 'Visa Hàn Quốc',
      },
      {
        author: 'Vũ Đức M.',
        location: 'Hải Phòng',
        rating: 5,
        text: 'Lần trước tự làm bị từ chối vì thiếu giấy tờ. Lần này nhờ AndyVisa, visa ra nhanh chỉ 3 ngày, được visa 3 năm nhiều lần luôn.',
        initials: 'ĐM',
        color: 'bg-green-100 text-green-700',
        visaType: 'Visa Hàn Quốc 3 năm',
      },
    ],
    relatedSlugs: ['nhat-ban', 'dai-loan', 'trung-quoc'],
  },

  {
    slug: 'schengen',
    country: 'Châu Âu (Schengen)',
    countryEn: 'Schengen Zone',
    flag: '🇪🇺',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Schengen — Đi 27 nước Châu Âu với 1 visa',
    description: 'Dịch vụ visa Schengen chuyên nghiệp. Hỗ trợ chọn ĐSQ phù hợp, chuẩn bị hồ sơ và mua bảo hiểm du lịch.',
    stats: {
      processingTime: '10–15 ngày',
      validity: '3–6 tháng',
      entries: '1 hoặc nhiều lần',
      successRate: '95%',
    },
    visaTypes: [
      {
        id: 'tourist-single',
        name: 'Visa Du lịch — Đơn lần',
        price: 'Từ 2.500.000đ',
        priceNum: 2500000,
        processingTime: '10–15 ngày làm việc',
        validity: 'Theo ngày đi–về',
        entries: '1 lần',
        stayDuration: 'Tối đa 90 ngày',
        isPopular: true,
        features: [
          'Tư vấn chọn Đại sứ quán phù hợp',
          'Chuẩn bị itinerary và booking khách sạn',
          'Hỗ trợ mua bảo hiểm du lịch đúng chuẩn',
          'Điền và review form xin visa',
          'Đặt lịch hẹn tại Trung tâm tiếp nhận visa',
          'Theo dõi và nhận hộ chiếu',
        ],
        note: 'Phí visa ĐSQ Châu Âu 80 EUR (~2.100.000đ) chưa bao gồm trong gói.',
      },
      {
        id: 'tourist-multi',
        name: 'Visa Du lịch — Nhiều lần',
        price: 'Từ 3.200.000đ',
        priceNum: 3200000,
        processingTime: '10–15 ngày làm việc',
        validity: '1–5 năm',
        entries: 'Nhiều lần',
        stayDuration: '90 ngày trong mỗi 180 ngày',
        features: [
          'Tư vấn chiến lược xin visa nhiều lần',
          'Chuẩn bị hồ sơ chứng minh lịch sử đi lại tốt',
          'Toàn bộ quy trình như visa đơn',
        ],
        note: 'Cần có lịch sử visa Schengen trước đó hoặc hồ sơ tài chính rất tốt.',
      },
    ],
    documents: [
      {
        title: 'Giấy tờ cá nhân',
        emoji: '🪪',
        items: [
          'Hộ chiếu còn hạn ít nhất 3 tháng sau ngày về',
          'CCCD bản gốc + bản sao',
          '2 ảnh thẻ 3.5x4.5cm nền trắng',
          'Hộ chiếu cũ (nếu có)',
        ],
      },
      {
        title: 'Bảo hiểm du lịch (bắt buộc)',
        emoji: '🛡️',
        items: [
          'Bảo hiểm du lịch tối thiểu 30.000 EUR',
          'Phạm vi: toàn bộ khu vực Schengen',
          'Bao gồm: tai nạn, bệnh tật, hồi hương khẩn cấp',
          'Thời gian bao phủ: toàn bộ thời gian chuyến đi',
        ],
      },
      {
        title: 'Giấy tờ tài chính',
        emoji: '💰',
        items: [
          'Sao kê ngân hàng 3 tháng gần nhất',
          'Yêu cầu tối thiểu: 50–100 EUR/ngày (tùy quốc gia)',
          'Thẻ tín dụng quốc tế (Visa/Mastercard)',
          'Sổ tiết kiệm hoặc tài sản đảm bảo',
        ],
      },
      {
        title: 'Giấy tờ lưu trú & Di chuyển',
        emoji: '🏨',
        items: [
          'Xác nhận đặt phòng khách sạn toàn bộ chuyến đi',
          'Vé máy bay khứ hồi',
          'Itinerary chi tiết từng ngày',
        ],
      },
      {
        title: 'Giấy tờ công việc',
        emoji: '💼',
        items: [
          'Thư xác nhận công tác của công ty',
          'Hợp đồng lao động',
          'Giấy phép kinh doanh (nếu tự kinh doanh)',
          'Giấy xác nhận đăng ký học (nếu là sinh viên)',
        ],
      },
    ],
    processSteps: [
      {
        title: 'Tư vấn & Chọn ĐSQ',
        desc: 'Xác định quốc gia nộp hồ sơ dựa trên hành trình (quốc gia ở lâu nhất hoặc điểm nhập cảnh đầu tiên).',
      },
      {
        title: 'Hoàn thiện hồ sơ',
        desc: 'Chuẩn bị toàn bộ giấy tờ, mua bảo hiểm du lịch, đặt khách sạn và chuẩn bị itinerary chuyên nghiệp.',
      },
      {
        title: 'Đặt lịch & Nộp hồ sơ',
        desc: 'Đặt lịch hẹn tại Trung tâm tiếp nhận visa (VFS Global/TLS Contact) và nộp hồ sơ.',
      },
      {
        title: 'Nhận hộ chiếu',
        desc: 'Theo dõi tiến trình, nhận hộ chiếu dán visa và kiểm tra ngày tháng chính xác.',
      },
    ],
    highlights: [
      {
        title: '27 quốc gia với 1 visa',
        desc: 'Visa Schengen cho phép đi tự do trong 27 quốc gia châu Âu không cần visa riêng lẻ.',
      },
      {
        title: 'Hỗ trợ chọn ĐSQ đúng',
        desc: 'Chọn sai Đại sứ quán là lỗi phổ biến nhất. Chúng tôi tư vấn chính xác dựa trên hành trình của bạn.',
      },
      {
        title: 'Bảo hiểm đúng chuẩn',
        desc: 'Hỗ trợ mua bảo hiểm du lịch đúng quy định, tránh bị từ chối vì bảo hiểm không hợp lệ.',
      },
    ],
    faqs: [
      {
        q: 'Tôi nên nộp hồ sơ tại Đại sứ quán nước nào?',
        a: 'Nộp tại ĐSQ của quốc gia bạn ở lâu nhất trong hành trình. Nếu thời gian ở các nước bằng nhau, nộp tại nước nhập cảnh đầu tiên.',
      },
      {
        q: 'Phí visa Schengen là bao nhiêu?',
        a: 'Phí visa chính thức là 80 EUR (~2.100.000đ), trẻ em 6–12 tuổi là 40 EUR. Ngoài ra có phí dịch vụ VFS/TLS khoảng 30-40 EUR. Phí AndyVisa tính riêng.',
      },
      {
        q: 'Visa Schengen có thể ở bao nhiêu ngày?',
        a: 'Visa du lịch thông thường cho phép ở tối đa 90 ngày trong mỗi 180 ngày. Visa thường được cấp đúng số ngày trong itinerary nên hãy lập kế hoạch kỹ.',
      },
      {
        q: 'Bao giờ nên nộp hồ sơ?',
        a: 'Nên nộp trước chuyến đi 3–6 tuần. Không được nộp trước 6 tháng. Mùa hè (tháng 5–8) lịch hẹn rất bận, nên đặt sớm.',
      },
      {
        q: 'Cần bảo hiểm du lịch loại nào?',
        a: 'Bảo hiểm phải bao phủ toàn bộ khu vực Schengen, tối thiểu 30.000 EUR, bao gồm chi phí y tế và hồi hương. Chúng tôi sẽ tư vấn gói phù hợp và giá tốt.',
      },
    ],
    reviews: [
      {
        author: 'Nguyễn Hương G.',
        location: 'TP.HCM',
        rating: 5,
        text: 'Tour 10 ngày 5 nước châu Âu. AndyVisa tư vấn nộp hồ sơ tại ĐSQ Pháp, chuẩn bị itinerary hoàn hảo. Visa ra đúng 15 ngày, cảm ơn team!',
        initials: 'HG',
        color: 'bg-purple-100 text-purple-700',
        visaType: 'Visa Schengen',
      },
      {
        author: 'Trần Công B.',
        location: 'Hà Nội',
        rating: 5,
        text: 'Tự làm trước bị từ chối vì nộp sai ĐSQ. Nhờ AndyVisa lần 2 được visa ngay. Team giải thích rất tận tình về quy tắc Schengen.',
        initials: 'CB',
        color: 'bg-blue-100 text-blue-700',
        visaType: 'Visa Schengen',
      },
    ],
    relatedSlugs: ['anh-quoc', 'usa', 'nhat-ban'],
  },

  {
    slug: 'trung-quoc',
    country: 'Trung Quốc',
    countryEn: 'China',
    flag: '🇨🇳',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Trung Quốc — Hướng dẫn xin visa nhanh 2026',
    description: 'Visa Trung Quốc L (du lịch), M (thương mại). Thủ tục nhanh, xử lý 3–4 ngày làm việc.',
    stats: { processingTime: '3–4 ngày', validity: '1–2 năm', entries: '1 hoặc nhiều lần', successRate: '98%' },
    visaTypes: [
      {
        id: 'L-tourist',
        name: 'Visa L — Du lịch',
        price: 'Từ 1.200.000đ',
        priceNum: 1200000,
        processingTime: '3–4 ngày làm việc',
        validity: '1 năm',
        entries: '1 hoặc 2 lần',
        stayDuration: 'Tối đa 30 ngày/lần',
        isPopular: true,
        features: [
          'Kiểm tra & hoàn thiện hồ sơ',
          'Điền form xin visa đúng chuẩn',
          'Nộp tại Đại sứ quán/Lãnh sự quán Trung Quốc',
          'Theo dõi và nhận kết quả',
        ],
        note: 'Phí visa do ĐSQ thu: khoảng 500.000–700.000đ.',
      },
      {
        id: 'M-business',
        name: 'Visa M — Thương mại',
        price: 'Từ 1.500.000đ',
        priceNum: 1500000,
        processingTime: '3–4 ngày làm việc',
        validity: '1–2 năm',
        entries: 'Nhiều lần',
        stayDuration: 'Tối đa 60–90 ngày/lần',
        features: [
          'Chuẩn bị thư mời từ đối tác Trung Quốc',
          'Hoàn thiện hồ sơ công ty',
          'Nộp và theo dõi kết quả',
        ],
      },
    ],
    documents: [
      { title: 'Giấy tờ cá nhân', emoji: '🪪', items: ['Hộ chiếu còn hạn ít nhất 6 tháng', 'CCCD bản gốc + bản sao', '2 ảnh thẻ 3.3x4.8cm nền trắng'] },
      { title: 'Kế hoạch chuyến đi', emoji: '✈️', items: ['Itinerary chi tiết', 'Xác nhận đặt phòng khách sạn', 'Vé máy bay khứ hồi'] },
      { title: 'Giấy tờ tài chính', emoji: '💰', items: ['Sao kê ngân hàng 3 tháng', 'Số dư tối thiểu 15–30 triệu đồng'] },
    ],
    processSteps: [
      { title: 'Chuẩn bị hồ sơ', desc: 'Hoàn thiện toàn bộ giấy tờ theo yêu cầu.' },
      { title: 'Điền form online', desc: 'Điền form xin visa trực tuyến tại website ĐSQ Trung Quốc.' },
      { title: 'Nộp hồ sơ', desc: 'Nộp hồ sơ tại Đại sứ quán hoặc Lãnh sự quán Trung Quốc.' },
      { title: 'Nhận visa', desc: 'Nhận hộ chiếu dán visa sau 3–4 ngày làm việc.' },
    ],
    highlights: [
      { title: 'Xử lý siêu nhanh', desc: 'Visa Trung Quốc là một trong những visa nhanh nhất — kết quả sau 3–4 ngày.' },
      { title: 'Giá dịch vụ tốt nhất', desc: 'Gói dịch vụ từ 1.200.000đ, phù hợp với mọi ngân sách.' },
      { title: 'Hỗ trợ toàn quốc', desc: 'Hỗ trợ nộp hồ sơ tại cả Hà Nội và TP.HCM.' },
    ],
    faqs: [
      { q: 'Phí visa Trung Quốc là bao nhiêu?', a: 'Phí visa do ĐSQ thu khoảng 500.000–700.000đ tùy loại visa. Phí dịch vụ AndyVisa tính riêng.' },
      { q: 'Có cần phỏng vấn không?', a: 'Thông thường không cần phỏng vấn với visa du lịch thông thường.' },
      { q: 'Thời gian nên nộp trước chuyến đi bao lâu?', a: 'Nên nộp trước 1–2 tuần. Tránh nộp quá gấp.' },
    ],
    reviews: [
      { author: 'Bùi Thị L.', location: 'Cần Thơ', rating: 5, text: 'Làm visa Trung Quốc cho đoàn 8 người, AndyVisa xử lý nhanh và chuyên nghiệp. Tất cả đều có visa sau 4 ngày.', initials: 'TL', color: 'bg-red-100 text-red-700', visaType: 'Visa Trung Quốc' },
    ],
    relatedSlugs: ['nhat-ban', 'han-quoc', 'dai-loan'],
  },

  {
    slug: 'anh-quoc',
    country: 'Anh Quốc',
    countryEn: 'United Kingdom',
    flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Anh Quốc — Standard Visitor Visa 2026',
    description: 'Dịch vụ visa Anh Quốc uy tín. Anh Quốc không thuộc Schengen — cần xin visa riêng.',
    stats: { processingTime: '15–20 ngày', validity: '2–10 năm', entries: 'Nhiều lần', successRate: '93%' },
    visaTypes: [
      {
        id: 'standard-visitor',
        name: 'Standard Visitor Visa — Du lịch & Thăm thân',
        price: 'Từ 3.000.000đ',
        priceNum: 3000000,
        processingTime: '15–20 ngày làm việc',
        validity: '2–10 năm',
        entries: 'Nhiều lần',
        stayDuration: 'Tối đa 6 tháng/lần',
        isPopular: true,
        features: [
          'Tư vấn chiến lược hồ sơ Visa Anh',
          'Hỗ trợ điền form online tại UK Visas',
          'Đặt lịch hẹn tại TLS Contact Center',
          'Chuẩn bị & review toàn bộ giấy tờ',
          'Thu thập sinh trắc học tại trung tâm',
          'Theo dõi và nhận hộ chiếu',
        ],
        note: 'Phí visa Anh 115 GBP (~3.600.000đ) và Immigration Health Surcharge tính thêm.',
      },
    ],
    documents: [
      { title: 'Giấy tờ cá nhân', emoji: '🪪', items: ['Hộ chiếu hiện tại + tất cả hộ chiếu cũ', 'CCCD bản gốc', '1 ảnh thẻ chuẩn UK Visa'] },
      { title: 'Giấy tờ tài chính', emoji: '💰', items: ['Sao kê ngân hàng 6 tháng', 'Số dư tối thiểu 100–200 triệu', 'Bảng lương, hợp đồng lao động', 'Bất động sản (nếu có)'] },
      { title: 'Kế hoạch chuyến đi', emoji: '✈️', items: ['Itinerary chi tiết', 'Xác nhận đặt phòng', 'Vé máy bay', 'Thư giải trình mục đích chuyến đi'] },
      { title: 'Giấy tờ ràng buộc VN', emoji: '🏠', items: ['Hợp đồng lao động', 'Giấy chứng nhận sở hữu tài sản', 'Giấy kết hôn / Sổ hộ khẩu'] },
    ],
    processSteps: [
      { title: 'Tư vấn & Đánh giá hồ sơ', desc: 'Phân tích hồ sơ, xác định điểm mạnh cần nhấn mạnh với ĐSQ Anh.' },
      { title: 'Điền form & Đặt lịch', desc: 'Điền form trực tuyến tại UK Visas and Immigration, đặt lịch hẹn sinh trắc học.' },
      { title: 'Nộp hồ sơ & Sinh trắc', desc: 'Nộp hồ sơ online, đến TLS Contact Center để thu thập vân tay và ảnh.' },
      { title: 'Nhận visa', desc: 'Hộ chiếu được gửi về sau 15–20 ngày làm việc.' },
    ],
    highlights: [
      { title: 'Visa dài hạn 10 năm', desc: 'Anh Quốc cấp visa du lịch 2–10 năm nhiều lần — tiết kiệm chi phí dài hạn.' },
      { title: 'Kinh nghiệm visa UK', desc: 'Visa Anh có yêu cầu khắt khe hơn. Chúng tôi biết chính xác cách trình bày hồ sơ.' },
      { title: 'Hỗ trợ sinh trắc học', desc: 'Hướng dẫn chi tiết quy trình sinh trắc học tại TLS Contact Center.' },
    ],
    faqs: [
      { q: 'Anh Quốc có thuộc Schengen không?', a: 'Không. Anh Quốc đã rời EU (Brexit) và có hệ thống visa riêng. Cần xin visa UK riêng dù đã có visa Schengen.' },
      { q: 'Phí visa Anh là bao nhiêu?', a: 'Phí visa Standard Visitor: 115 GBP (~3.600.000đ) cho 6 tháng. Visa 2 năm 400 GBP, 5 năm 771 GBP, 10 năm 963 GBP.' },
      { q: 'Sinh trắc học là gì? Có đau không?', a: 'Sinh trắc học là thu thập vân tay 10 ngón và chụp ảnh khuôn mặt. Hoàn toàn không đau, chỉ mất 5–10 phút tại TLS Contact Center.' },
      { q: 'Tỷ lệ từ chối visa Anh có cao không?', a: 'Visa Anh khắt khe hơn Schengen nhưng nếu hồ sơ đủ mạnh về tài chính và ràng buộc với Việt Nam, tỷ lệ thành công rất cao.' },
    ],
    reviews: [
      { author: 'Phan Thị H.', location: 'Hà Nội', rating: 5, text: 'Visa Anh khó hơn tôi nghĩ. May có AndyVisa tư vấn cách trình bày tài chính và viết thư giải trình. Visa 5 năm về tay trong 18 ngày!', initials: 'TH', color: 'bg-indigo-100 text-indigo-700', visaType: 'Visa Anh Quốc 5 năm' },
    ],
    relatedSlugs: ['schengen', 'usa', 'nhat-ban'],
  },

  {
    slug: 'dai-loan',
    country: 'Đài Loan',
    countryEn: 'Taiwan',
    flag: '🇹🇼',
    image: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?w=1400&h=600&fit=crop',
    heroTitle: 'Visa Đài Loan 2026 — Hướng dẫn đầy đủ',
    description: 'Visa Đài Loan du lịch, công tác. Nhiều điều kiện miễn visa — kiểm tra ngay xem bạn có cần làm không.',
    stats: { processingTime: '5–7 ngày', validity: '3 tháng – 1 năm', entries: '1 hoặc nhiều lần', successRate: '97%' },
    visaTypes: [
      {
        id: 'tourist',
        name: 'Visa Du lịch Đài Loan',
        price: 'Từ 1.000.000đ',
        priceNum: 1000000,
        processingTime: '5–7 ngày làm việc',
        validity: '3 tháng',
        entries: '1 lần',
        stayDuration: 'Tối đa 30–60 ngày',
        isPopular: true,
        features: [
          'Kiểm tra điều kiện miễn visa',
          'Hoàn thiện hồ sơ đầy đủ',
          'Điền form đúng chuẩn',
          'Nộp và theo dõi hồ sơ',
          'Nhận kết quả nhanh chóng',
        ],
        note: 'Nếu có visa Mỹ/Nhật/Anh/Schengen còn hiệu lực, bạn có thể miễn visa Đài Loan.',
      },
    ],
    documents: [
      { title: 'Giấy tờ cá nhân', emoji: '🪪', items: ['Hộ chiếu còn hạn 6 tháng', 'CCCD bản gốc + bản sao', '1 ảnh thẻ nền trắng'] },
      { title: 'Giấy tờ tài chính', emoji: '💰', items: ['Sao kê ngân hàng 3 tháng', 'Số dư tối thiểu 15–25 triệu'] },
      { title: 'Kế hoạch chuyến đi', emoji: '✈️', items: ['Itinerary chi tiết', 'Xác nhận đặt phòng', 'Vé máy bay khứ hồi'] },
      { title: 'Giấy tờ công việc', emoji: '💼', items: ['Thư xác nhận công tác', 'Hợp đồng lao động', 'Giấy phép KD (nếu tự KD)'] },
    ],
    processSteps: [
      { title: 'Kiểm tra miễn visa', desc: 'Xác định bạn có đủ điều kiện miễn visa hay không (tiết kiệm thời gian & chi phí).' },
      { title: 'Chuẩn bị hồ sơ', desc: 'Hoàn thiện giấy tờ theo yêu cầu của Văn phòng Kinh tế Đài Bắc.' },
      { title: 'Nộp hồ sơ', desc: 'Nộp tại Văn phòng Kinh tế và Văn hóa Đài Bắc tại Hà Nội hoặc TP.HCM.' },
      { title: 'Nhận visa', desc: 'Nhận hộ chiếu dán visa sau 5–7 ngày làm việc.' },
    ],
    highlights: [
      { title: 'Kiểm tra miễn visa', desc: 'Nếu bạn có visa Mỹ, Nhật, Anh hoặc Schengen còn hiệu lực, có thể nhập cảnh Đài Loan không cần visa.' },
      { title: 'Thủ tục đơn giản', desc: 'Visa Đài Loan ít phức tạp hơn nhiều so với Mỹ hay Châu Âu.' },
      { title: 'Giá dịch vụ thấp nhất', desc: 'Chỉ từ 1.000.000đ cho trọn gói dịch vụ.' },
    ],
    faqs: [
      { q: 'Tôi có cần visa Đài Loan không?', a: 'Nếu bạn đang có visa Mỹ/Nhật/Anh/Schengen còn hiệu lực (hoặc đã hết hạn trong 10 năm gần đây), bạn có thể miễn visa Đài Loan lên đến 30 ngày.' },
      { q: 'Phí visa Đài Loan là bao nhiêu?', a: 'Phí visa do Văn phòng Đài Bắc thu: khoảng 300.000đ (30 USD). Phí dịch vụ AndyVisa tính riêng.' },
      { q: 'Thời gian xử lý là bao lâu?', a: 'Thường 5–7 ngày làm việc. Có thể làm khẩn 1–2 ngày với phí phụ thu.' },
    ],
    reviews: [
      { author: 'Lý Kim T.', location: 'TP.HCM', rating: 5, text: 'AndyVisa kiểm tra cho mình và phát hiện ra mình có visa Nhật cũ đủ điều kiện miễn visa Đài Loan. Tiết kiệm được tiền và thời gian làm visa!', initials: 'KT', color: 'bg-teal-100 text-teal-700', visaType: 'Visa Đài Loan' },
    ],
    relatedSlugs: ['han-quoc', 'nhat-ban', 'trung-quoc'],
  },
];

export const getVisaDetail = (slug: string): VisaDetail | undefined =>
  VISA_DATA.find((v) => v.slug === slug);

export const getRelatedVisas = (slugs: string[]): VisaDetail[] =>
  slugs.map((s) => VISA_DATA.find((v) => v.slug === s)).filter(Boolean) as VisaDetail[];
