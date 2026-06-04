export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryColor: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'dieu-can-biet-visa-my-b1b2',
    title: '10 Điều Cần Biết Trước Khi Xin Visa Mỹ B1/B2',
    excerpt: 'Hướng dẫn chi tiết về các yêu cầu, thủ tục và lưu ý quan trọng khi xin visa Mỹ B1/B2 để tăng tỷ lệ đậu visa.',
    category: 'Visa Mỹ',
    categoryColor: 'bg-blue-500/20 text-blue-400',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=400&fit=crop',
    date: '28 tháng 4, 2026',
    readTime: '8 phút đọc',
    author: 'Andy Nguyễn',
    content: `
## Visa Mỹ B1/B2 là gì?

Visa B1/B2 là loại visa du lịch và thương mại phổ biến nhất khi xin vào Mỹ. **B1** dành cho mục đích kinh doanh, hội họp, **B2** dành cho du lịch, thăm thân hoặc điều trị y tế.

## 1. Chuẩn bị hồ sơ đầy đủ

Bộ hồ sơ cơ bản bao gồm:
- Hộ chiếu còn hạn ít nhất 6 tháng
- Ảnh thẻ 5x5cm nền trắng theo chuẩn Mỹ
- Biểu mẫu DS-160 đã điền hoàn chỉnh
- Xác nhận lịch phỏng vấn (I-797)
- Phí visa 185 USD (không hoàn lại)

## 2. Chứng minh tài chính

Đây là yếu tố quan trọng nhất. Bạn cần chứng minh:
- Số dư tài khoản ngân hàng tối thiểu 50-100 triệu đồng (tùy hồ sơ)
- Sao kê 3-6 tháng gần nhất
- Tài sản bất động sản hoặc sổ tiết kiệm là lợi thế lớn

## 3. Chứng minh mối quan hệ với Việt Nam

Đại sứ quán Mỹ lo ngại ứng viên ở lại bất hợp pháp. Cần chứng minh:
- Có việc làm ổn định (hợp đồng lao động, thư xác nhận của công ty)
- Có gia đình tại Việt Nam
- Có tài sản hoặc doanh nghiệp

## 4. Mục đích chuyến đi rõ ràng

Chuẩn bị itinerary chi tiết: khách sạn, điểm tham quan, ngày đi-về cụ thể. Vé máy bay và khách sạn không nhất thiết phải mua trước nhưng có thì tốt.

## 5. Phỏng vấn tại Đại sứ quán

Phỏng vấn thường chỉ kéo dài 2-5 phút. Một số câu hỏi thường gặp:
- "Mục đích đi Mỹ của bạn là gì?"
- "Bạn làm nghề gì? Thu nhập bao nhiêu?"
- "Ai trả chi phí chuyến đi?"
- "Bạn có người thân ở Mỹ không?"

Trả lời ngắn gọn, tự tin, trung thực.

## 6. Những lý do thường bị từ chối

- Hồ sơ tài chính yếu
- Đã từng vi phạm thời hạn visa tại Mỹ hoặc nước khác
- Không có việc làm hoặc ràng buộc tại Việt Nam
- Trả lời mâu thuẫn với hồ sơ

## 7. Thời gian xử lý

Sau phỏng vấn, visa thường được cấp trong 3-5 ngày làm việc. Trường hợp phức tạp có thể cần 60-90 ngày để xử lý bổ sung (Administrative Processing).

## Cần hỗ trợ?

AndyVisa có đội ngũ chuyên gia với hơn 10 năm kinh nghiệm visa Mỹ, tỷ lệ thành công 97%. Liên hệ để được tư vấn miễn phí!
    `.trim(),
  },
  {
    id: '2',
    slug: 'visa-schengen-chi-tiet-2026',
    title: 'Quy Trình Xin Visa Schengen Chi Tiết 2026',
    excerpt: 'Tất cả những gì bạn cần biết để xin visa Schengen: yêu cầu tài chính, bảo hiểm du lịch, và cách chuẩn bị hồ sơ hoàn hảo.',
    category: 'Visa Châu Âu',
    categoryColor: 'bg-purple-500/20 text-purple-400',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
    date: '22 tháng 4, 2026',
    readTime: '10 phút đọc',
    author: 'Minh Châu',
    content: `
## Visa Schengen là gì?

Visa Schengen cho phép bạn đi lại tự do trong 27 quốc gia châu Âu chỉ với một loại visa duy nhất, bao gồm Pháp, Đức, Ý, Tây Ban Nha, Bồ Đào Nha và nhiều quốc gia khác.

## Ai cấp visa Schengen?

Bạn nộp hồ sơ tại **Đại sứ quán của quốc gia chính** trong hành trình (quốc gia bạn ở lâu nhất, hoặc điểm nhập cảnh đầu tiên nếu thời gian bằng nhau).

## Hồ sơ cơ bản

- Hộ chiếu (còn ít nhất 3 tháng sau ngày về)
- 2 ảnh 3.5x4.5cm nền trắng
- Biểu mẫu xin visa đã điền và ký
- Bảo hiểm du lịch tối thiểu 30.000 EUR
- Itinerary chi tiết (khách sạn đặt trước hoặc xác nhận)
- Vé máy bay khứ hồi

## Yêu cầu tài chính

Mức tối thiểu thường được áp dụng là **50-100 EUR/ngày** tùy quốc gia. Cụ thể:
- Pháp: 65 EUR/ngày
- Đức: 45-65 EUR/ngày
- Ý: 50 EUR/ngày

Chứng minh bằng sao kê ngân hàng 3 tháng gần nhất.

## Bảo hiểm du lịch

Bắt buộc phải có bảo hiểm du lịch hợp lệ:
- Phạm vi bảo hiểm: toàn bộ khu vực Schengen
- Mức bảo hiểm tối thiểu: 30.000 EUR
- Bao gồm: tai nạn, bệnh tật, hồi hương khẩn cấp

## Lịch hẹn và phỏng vấn

Đặt lịch hẹn sớm vì các Đại sứ quán châu Âu thường có lịch bận, đặc biệt mùa hè. Phí visa: 80 EUR (khoảng 2.100.000đ).

## Thời gian xử lý

Thông thường 10-15 ngày làm việc. Nộp hồ sơ trước ít nhất 3-6 tuần so với ngày dự định đi.

## Lưu ý quan trọng

Visa Schengen thường cấp đúng số ngày trong itinerary. Nếu muốn linh hoạt, hãy xin visa dài hơn ngày dự kiến thực tế một chút.
    `.trim(),
  },
  {
    id: '3',
    slug: 'passport-khan-cap-1-3-ngay',
    title: 'Hướng Dẫn Cấp Passport Khẩn Cấp 1-3 Ngày',
    excerpt: 'Cách chuẩn bị hồ sơ và thủ tục cấp passport khẩn cấp với thời gian nhanh nhất cho những trường hợp gấp.',
    category: 'Passport',
    categoryColor: 'bg-green-500/20 text-green-400',
    image: 'https://images.unsplash.com/photo-1548591528-5b87b4c5d4fd?w=800&h=400&fit=crop',
    date: '15 tháng 4, 2026',
    readTime: '6 phút đọc',
    author: 'Quang Huy',
    content: `
## Khi nào cần Passport khẩn?

Có nhiều tình huống cần cấp hộ chiếu gấp:
- Hộ chiếu hết hạn hoặc bị mất trước chuyến đi
- Có vé máy bay trong 1-3 ngày tới
- Trường hợp khẩn cấp về gia đình ở nước ngoài
- Phát sinh công việc đột xuất cần đi nước ngoài

## Điều kiện để được cấp khẩn

Cơ quan cấp passport yêu cầu chứng minh lý do khẩn cấp:
- **Vé máy bay** hoặc **thư mời** xác nhận thời gian bay
- Giấy tờ chứng minh lý do (văn bản công ty, giấy mời họp quốc tế, v.v.)
- Passport cũ (nếu gia hạn hoặc cấp lại)

## Hồ sơ cần chuẩn bị

1. Tờ khai xin cấp hộ chiếu (mẫu X01)
2. CMND/CCCD bản gốc + photocopy
3. Hộ chiếu cũ (nếu có) bản gốc
4. 2 ảnh thẻ 4x6cm nền trắng (chụp trong vòng 6 tháng)
5. Giấy tờ chứng minh lý do khẩn cấp

## Các bước thực hiện

**Cách 1: Tự làm tại Phòng Quản lý Xuất nhập cảnh**
- Nộp hồ sơ trực tiếp, xếp hàng từ sáng sớm
- Giải thích rõ lý do khẩn cấp
- Thường mất 1-3 ngày làm việc
- Phí: 200.000đ (thường) + 100.000đ (khẩn) = 300.000đ

**Cách 2: Dùng dịch vụ AndyVisa**
- Không cần xếp hàng, nộp hồ sơ thay bạn
- Theo dõi tiến độ và thông báo kịp thời
- Hỗ trợ 7 ngày/tuần, kể cả cuối tuần
- Đảm bảo đúng hẹn hoặc hoàn tiền

## Lưu ý quan trọng

- Passport mới cấp khẩn thường **chỉ có giá trị 1 năm** thay vì 10 năm như thông thường
- Nên cấp passport thông thường nếu có thời gian để tránh phiền phức sau này
- Một số quốc gia yêu cầu passport còn hạn ít nhất 6 tháng, kiểm tra kỹ trước khi đặt vé

## Cần hỗ trợ gấp?

Gọi ngay **070.888.xxxx** — đội ngũ AndyVisa hỗ trợ 24/7 cho các trường hợp khẩn cấp!
    `.trim(),
  },
  {
    id: '4',
    slug: 'visa-nhat-ban-kinh-nghiem',
    title: 'Kinh Nghiệm Xin Visa Nhật Bản — Tất Tần Tật 2026',
    excerpt: 'Chia sẻ kinh nghiệm thực tế xin visa Nhật Bản: hồ sơ cần gì, bao nhiêu tiền phải có trong tài khoản, và những lỗi thường gặp.',
    category: 'Visa Châu Á',
    categoryColor: 'bg-red-500/20 text-red-400',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=400&fit=crop',
    date: '10 tháng 4, 2026',
    readTime: '9 phút đọc',
    author: 'Andy Nguyễn',
    content: `
## Visa Nhật Bản — Không khó như bạn nghĩ

Nhật Bản là một trong những quốc gia có tỷ lệ cấp visa cao nhất cho người Việt Nam, lên tới 90%+ nếu hồ sơ đầy đủ và đúng yêu cầu.

## Điều kiện cơ bản

Đại sứ quán Nhật không công bố tiêu chí cụ thể, nhưng qua thực tế cho thấy:
- Tài chính ổn định (sổ ngân hàng dương)
- Có việc làm hoặc kinh doanh rõ ràng
- Không có vi phạm pháp luật

## Hồ sơ xin visa Nhật

**Giấy tờ cá nhân:**
- Hộ chiếu (còn hạn 6 tháng sau ngày về)
- CCCD bản gốc + 1 bản sao
- 1 ảnh 4.5x4.5cm nền trắng (chụp trong 6 tháng)

**Giấy tờ tài chính:**
- Sao kê ngân hàng 3 tháng gần nhất (số dư tối thiểu 30-50 triệu)
- Bảng lương hoặc hợp đồng lao động

**Kế hoạch chuyến đi:**
- Itinerary chi tiết từng ngày
- Xác nhận đặt khách sạn (booking.com có thể hủy được)
- Vé khứ hồi (hoặc đặt tạm)

## Tài chính cần bao nhiêu?

Không có quy định cứng, nhưng thực tế:
- Đi một mình: 30-50 triệu
- Đi cả gia đình: 50-100 triệu

Quan trọng hơn là sao kê phải thể hiện **dòng tiền đều đặn**, không nên nạp tiền gấp ngay trước khi nộp.

## Thời gian và phí

- Phí visa: Miễn phí (Nhật Bản miễn phí visa cho người Việt từ 2023)
- Thời gian xử lý: 3-5 ngày làm việc

## Những lỗi hay gặp

1. Sao kê có khoảng trống lớn (không dùng TK lâu ngày)
2. Itinerary quá sơ sài, không logic
3. Ảnh không đúng quy cách (nền không trắng hoàn toàn)
4. Thiếu giấy tờ công việc

## Visa nhiều lần

Nếu bạn đã có lịch sử đi Nhật tốt (không ở quá hạn), lần tiếp theo có thể xin visa 3 năm hoặc 5 năm, cho phép nhập cảnh nhiều lần.
    `.trim(),
  },
  {
    id: '5',
    slug: 'visa-han-quoc-du-lich',
    title: 'Visa Hàn Quốc: Có Cần Chứng Minh Tài Chính Không?',
    excerpt: 'Hàn Quốc nổi tiếng là dễ cấp visa — nhưng thực tế đã thay đổi. Cùng tìm hiểu những yêu cầu mới nhất năm 2026.',
    category: 'Visa Châu Á',
    categoryColor: 'bg-red-500/20 text-red-400',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&h=400&fit=crop',
    date: '5 tháng 4, 2026',
    readTime: '7 phút đọc',
    author: 'Minh Châu',
    content: `
## Visa Hàn Quốc 2026

Hàn Quốc tiếp tục là điểm đến được yêu thích của người Việt với số lượng xin visa tăng đều mỗi năm.

## Phân loại visa

- **C-3-9**: Visa du lịch thông thường (90 ngày)
- **C-3-2**: Visa thăm thân
- **C-1**: Visa quá cảnh

## Hồ sơ cơ bản

1. Hộ chiếu + CCCD bản sao
2. 1 ảnh 3.5x4.5cm
3. Tờ khai visa đã điền online
4. Xác nhận đặt chỗ (khách sạn, Airbnb)
5. Vé máy bay khứ hồi

## Chứng minh tài chính

Không bắt buộc với mọi trường hợp, nhưng **nên có**:
- Sao kê 3 tháng với số dư tối thiểu 20-30 triệu
- Hợp đồng lao động hoặc giấy phép kinh doanh

## Lưu ý

- Phí visa: 50 USD (khoảng 1.300.000đ)
- Thời gian: 3-5 ngày làm việc
- Tỷ lệ đậu rất cao nếu hồ sơ đầy đủ

Đặc biệt, nếu bạn đã từng có visa Mỹ, Anh, hoặc Schengen còn hiệu lực, quy trình xin visa Hàn sẽ đơn giản hơn nhiều.
    `.trim(),
  },
  {
    id: '6',
    slug: 'dinh-cu-chau-au-golden-visa',
    title: 'Golden Visa Châu Âu: Con Đường Định Cư Cho Người Việt',
    excerpt: 'Tổng quan các chương trình Golden Visa tại Bồ Đào Nha, Hy Lạp và các lựa chọn định cư châu Âu phù hợp với người Việt Nam.',
    category: 'Visa Châu Âu',
    categoryColor: 'bg-purple-500/20 text-purple-400',
    image: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&h=400&fit=crop',
    date: '1 tháng 4, 2026',
    readTime: '12 phút đọc',
    author: 'Andy Nguyễn',
    content: `
## Golden Visa là gì?

Golden Visa (hay còn gọi là Residence by Investment) là chương trình cư trú dài hạn tại các quốc gia châu Âu thông qua đầu tư. Đây là con đường hợp pháp và phổ biến nhất để người Việt Nam định cư tại EU.

## Các chương trình nổi bật

### Bồ Đào Nha (phổ biến nhất)
- Đầu tư tối thiểu: 500.000 EUR (bất động sản) hoặc 250.000 EUR (nghệ thuật/văn hóa)
- Cư trú: không bắt buộc ở liên tục
- Sau 5 năm: được xin quốc tịch
- Cho phép đi lại tự do Schengen

### Hy Lạp (rẻ nhất châu Âu)
- Đầu tư tối thiểu: 250.000 EUR (bất động sản)
- Phù hợp với nhà đầu tư ngân sách vừa
- Không yêu cầu cư trú thường xuyên

### Malta
- Đầu tư + đóng góp từ 700.000 EUR
- Lấy quốc tịch Malta sau 1 năm
- Hộ chiếu Malta = hộ chiếu EU, tự do đi 180+ quốc gia

## Lợi ích của Golden Visa

- Giáo dục châu Âu cho con cái
- Chăm sóc y tế chất lượng cao
- Đi lại tự do 26 nước Schengen
- Đầu tư sinh lời (bất động sản châu Âu tăng giá đều)
- Con đường đến quốc tịch EU

## Quy trình

1. Tư vấn và lựa chọn quốc gia phù hợp
2. Chọn bất động sản hoặc hình thức đầu tư
3. Chuẩn bị hồ sơ (thường mất 2-3 tháng)
4. Nộp hồ sơ và thanh toán đầu tư
5. Nhận Residence Permit (6-12 tháng)

## Liên hệ tư vấn

Đây là quyết định lớn, cần tư vấn chuyên sâu từ chuyên gia có kinh nghiệm. AndyVisa đã hỗ trợ nhiều gia đình Việt Nam thành công với chương trình Golden Visa. Gọi ngay để được tư vấn miễn phí!
    `.trim(),
  },
];

export const getBlogPost = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug);
