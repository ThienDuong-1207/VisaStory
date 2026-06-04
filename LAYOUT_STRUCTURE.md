# AndyVisa Website - Layout & Cấu Trúc Chi Tiết

## 📋 Mục lục
1. [Layout Tổng Quát](#layout-tổng-quát)
2. [Cấu Trúc Các Sections](#cấu-trúc-các-sections)
3. [Chức Năng Chi Tiết](#chức-năng-chi-tiết)
4. [Cấu Trúc Database](#cấu-trúc-database)
5. [Navigation & Routes](#navigation--routes)

---

## Layout Tổng Quát

```
┌─────────────────────────────────────────────────────────────┐
│ ① HEADER (Sticky)                                           │
│  Logo | Menu (Visa Mỹ | Châu Âu | Châu Á | Passport) |    │
│  Hotline: 070.888.xxxx | [Tư vấn ngay] button              │
└─────────────────────────────────────────────────────────────┘

② HERO SECTION (Gradient #0A0F1E → #1A2540)
┌─────────────────────────────────────────────────────────────┐
│  Visa & Passport — Nhanh. Uy tín. Trọn gói                  │
│  Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên...  │
│                                                              │
│  [Bạn muốn làm visa đi đâu?]  [Loại dịch vụ ▼]  [Tư vấn]  │
│                                                              │
│  🇺🇸 Visa Mỹ | 🌍 Châu Âu | 🇯🇵 Nhật | 🇰🇷 Hàn |        │
│  🇨🇳 Trung Quốc | 📘 Passport khẩn                         │
└─────────────────────────────────────────────────────────────┘

③ TRENDING SERVICES (Horizontal Scroll)
┌─────────────────────────────────────────────────────────────┐
│ Dịch vụ phổ biến [HOT]                                      │
│                                                              │
│  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐    │
│  │ 🇺🇸  │  │ 🇫🇷  │  │ 🇯🇵  │  │ 🇰🇷  │  │ 🇨🇳  │  │ ⚡ │    │
│  │Mỹ   │  │SC... │  │Nhật │  │Hàn  │  │Trung│  │Pass.│    │
│  │5-7d │  │10-15d│  │5d   │  │3-5d │  │4d   │  │1-3d │    │
│  └─────┘  └─────┘  └─────┘  └─────┘  └─────┘  └─────┘    │
└─────────────────────────────────────────────────────────────┘

④ DỊCH VỤ CHÍNH (4 Large Cards)
┌─────────────────────────────────────────────────────────────┐
│  🇺🇸 Visa Mỹ  │  🌍 Visa Châu Âu  │  🌏 Visa Châu Á  │    │
│  Visa B1/B2   │  Schengen, Golden │  Trung, Hàn, Nhật │  │
│  EB-5, Du học │  Visa, Định cư    │  Đài Loan...       │  │
│  [Xem chi tiết►]  [Xem chi tiết►]   [Xem chi tiết►]    │  │
│                                                              │
│  📘 Passport                                                 │
│  Thường & Khẩn 1-3 ngày                                     │
│  [Xem chi tiết►]                                            │
└─────────────────────────────────────────────────────────────┘

⑤ STATISTICS (4 Large Numbers - Count-up Animation)
┌─────────────────────────────────────────────────────────────┐
│   10.000+          │  97%        │  50+        │  10 năm    │
│   Khách hàng       │  Hồ sơ      │  Quốc gia   │  Kinh      │
│   đã tin tưởng     │  thành công │  hỗ trợ     │  nghiệm    │
└─────────────────────────────────────────────────────────────┘

⑥ FAST VISA SERVICE (Highlight Block - Gradient)
┌─────────────────────────────────────────────────────────────┐
│ 🚀 Visa & Passport Khẩn Cấp — 1 đến 3 Ngày                 │
│ Cho những ai có thời hạn gấp! Hoàn tất thủ tục nhanh chóng  │
│                      [Tư vấn ngay]                          │
└─────────────────────────────────────────────────────────────┘

⑦ PROCESS (4 Steps - Horizontal Stepper)
┌─────────────────────────────────────────────────────────────┐
│   👥              📋              📤              ✅         │
│ Tư vấn miễn phí → Chuẩn bị → Nộp & Theo dõi → Kết quả     │
│  Bước 1          Hồ sơ            từ xa          nhận hồ sơ │
└─────────────────────────────────────────────────────────────┘

⑧ TESTIMONIALS (3-4 Review Cards)
┌─────────────────────────────────────────────────────────────┐
│  "Dịch vụ rất chuyên... ⭐⭐⭐⭐⭐"  │  Avg rating: 4.9/5    │
│  - Nguyễn Văn A                                             │
└─────────────────────────────────────────────────────────────┘

⑨ BLOG (3 Article Cards)
┌─────────────────────────────────────────────────────────────┐
│  [img]  │  [img]  │  [img]                                   │
│  Title  │  Title  │  Title                                   │
│  Excerpt│  Excerpt│  Excerpt                                 │
│  [Read]►│  [Read]►│  [Read]►                                │
└─────────────────────────────────────────────────────────────┘

⑩ FOOTER (4 columns + social)
┌─────────────────────────────────────────────────────────────┐
│  Về        │  Dịch vụ    │  Hỗ trợ      │  Pháp lý        │
│  AndyVisa  │  Visa Mỹ    │  FAQ         │  Điều khoản     │
│  Giới thiệu│  Visa EU    │  Hướng dẫn   │  Bảo mật        │
│  ...       │  Passport   │  Liên hệ     │  Cookie         │
│                                                              │
│  [fb] [yt] [ig] [zalo]   070.888.xxxx   © 2024 AndyVisa   │
└─────────────────────────────────────────────────────────────┘

[🔵 Zalo Chat - Floating Button (bottom-right, fixed)]
```

---

## Cấu Trúc Các Sections

### 1️⃣ HEADER
**Thành phần:**
- Logo (left) - 80px height, nền tối
- Navigation menu (center) - sticky on scroll:
  - Visa Mỹ (with dropdown: B1/B2, EB-5, Du học, Định cư)
  - Visa Châu Âu (with dropdown: Schengen, Golden Visa)
  - Visa Châu Á (with dropdown: Trung Quốc, Hàn, Nhật, Đài Loan)
  - Passport (with dropdown: Thường, Khẩn)
- Hotline (right) - "070.888.xxxx" màu cam #FF6B35
- CTA Button (right) - "Tư vấn ngay" màu cam #FF6B35, hover scale 1.05

**Styling:**
- Nền: #0A0F1E hoặc transparent khi không scroll
- Height: 64px
- Sticky position khi scroll down
- Box-shadow nhẹ khi sticky

**Props:**
```typescript
interface HeaderProps {
  isSticky: boolean;
  backgroundColor: string;
  onCtaClick: () => void;
}
```

---

### 2️⃣ HERO SECTION
**Thành phần:**
- Hero container: Full width, min-height: 600px
- Hero title: "Visa & Passport — **Nhanh. Uy tín. Trọn gói**"
- Search bar:
  - Placeholder: "Chọn loại visa bạn cần..."
  - Icon: magnifying glass
  - Input + dropdown button
- Quick filter tags (pill buttons):
  - 🇺🇸 Visa Mỹ
  - 🌍 Châu Âu
  - 🇯🇵 Nhật
  - 🇰🇷 Hàn
  - 🇨🇳 Trung Quốc
  - 📘 Passport khẩn

**Props:**
```typescript
interface HeroProps {
  onSearch: (query: string) => void;
  onTagClick: (tag: string) => void;
}
```

---

### 3️⃣ TRENDING SERVICES (Horizontal Scroll Cards)

**Section Styling:**
- Padding: 60px 24px
- Background: #0A0F1E
- Border-bottom: 1px solid rgba(255,255,255,0.05)

**Header:**
- Title: "Dịch vụ phổ biến" + badge "HOT" màu cam
- Font-size: 32px
- Margin-bottom: 40px

**Container:**
- Overflow-x: auto (scroll ngang)
- Overflow-y: hidden
- Scrollbar: ẩn (CSS: scrollbar-width: none)
- Padding-bottom: 16px (để lộ scrollbar effect)
- Gap: 16px
- Flex wrap: nowrap

**Mỗi Card:**
```
┌──────────────────┐
│    🇺🇸 (48px)    │
│                  │
│   Visa Mỹ B1/B2  │
│                  │
│  5-7 ngày làm    │
│     việc         │
│                  │
│ [Phổ biến] badge │
└──────────────────┘
```

**Card Properties:**
- Width: 160px (fixed, không shrink)
- Height: auto
- Background: #1A2540
- Border: 1px solid rgba(255,255,255,0.1)
- Border-radius: 16px
- Padding: 20px
- Text-align: center
- Flex-shrink: 0

**Card Content:**
1. **Flag Emoji**
   - Font-size: 48px
   - Margin-bottom: 12px

2. **Service Title**
   - Font-size: 16px
   - Font-weight: 600
   - Color: #FFFFFF
   - Margin-bottom: 8px

3. **Processing Time**
   - Font-size: 13px
   - Color: #A0AEC0
   - Margin-bottom: 12px

4. **Badge**
   - Display: inline-block
   - Font-size: 11px
   - Font-weight: 700
   - Padding: 4px 12px
   - Border-radius: 12px
   - Background: #FF6B35 (for "Phổ biến") or #FF4444 (for "Khẩn")
   - Color: #FFFFFF

**Card Hover Effect:**
- Background: #2D3748
- Border color: #FF6B35
- Transform: scale(1.03)
- Box-shadow: 0 8px 24px rgba(255, 107, 53, 0.15)
- Transition: 0.3s ease

**Card Data:**
```typescript
const trendingCards = [
  { flag: '🇺🇸', title: 'Visa Mỹ B1/B2', time: '5-7 ngày', badge: 'Phổ biến' },
  { flag: '🇫🇷', title: 'Visa Schengen', time: '10-15 ngày', badge: 'Phổ biến' },
  { flag: '🇯🇵', title: 'Visa Nhật Bản', time: '5 ngày', badge: 'Phổ biến' },
  { flag: '🇰🇷', title: 'Visa Hàn Quốc', time: '3-5 ngày', badge: 'Phổ biến' },
  { flag: '🇨🇳', title: 'Visa Trung Quốc', time: '4 ngày', badge: 'Phổ biến' },
  { flag: '🇹🇼', title: 'Visa Đài Loan', time: '7 ngày', badge: 'Phổ biến' },
  { flag: '📘', title: 'Passport thường', time: '7-10 ngày', badge: '' },
  { flag: '⚡', title: 'Passport khẩn', time: '1-3 ngày', badge: 'Khẩn' },
];
```

**Mobile Responsive:**
- Desktop: scroll ngang free
- Tablet: scroll ngang free
- Mobile: scroll ngang, padding right để user biết có thể scroll

**Props:**
```typescript
interface TrendingCard {
  flag: string;
  title: string;
  time: string;
  badge: string;
  onClick?: () => void;
}

interface TrendingServiceProps {
  cards: TrendingCard[];
  onCardClick: (title: string) => void;
}
```

---

### 4️⃣ STATISTICS SECTION (Count-up Animation)

**Section Styling:**
- Padding: 80px 24px
- Background: #0A0F1E
- Text-align: center

**Layout:**
- 4 columns on desktop (xl)
- 2 columns on tablet (lg)
- 1 column on mobile

**Container:**
- Display: grid
- Grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) 
- Gap: 40px horizontal, 24px vertical
- Max-width: 1200px
- Margin: 0 auto

**Vertical divider** (giữa các stat):
- Desktop: border-right 1px solid rgba(255,255,255,0.1)
- Last child: no border-right

**Mỗi Stat Item:**

```
    10.000+
    Khách hàng đã
    tin tưởng
```

**Content:**
1. **Number** (count-up animation)
   - Font: Inter / Be Vietnam Pro Bold
   - Font-size: 56px (desktop), 40px (mobile)
   - Color: #FF6B35 (hoặc #FFFFFF)
   - Line-height: 1.2
   - Margin-bottom: 8px
   - Animation: count-up từ 0 → số cuối, duration: 2s, ease-out
   - Triggered: khi section vào viewport (Intersection Observer)

2. **Label**
   - Font-size: 14px
   - Font-weight: 500
   - Color: #A0AEC0
   - Line-height: 1.6

**4 CHỈ SỐ:**
```typescript
const statistics = [
  { number: '10.000+', label: 'Khách hàng\nđã tin tưởng' },
  { number: '97%', label: 'Hồ sơ\nthành công' },
  { number: '50+', label: 'Quốc gia\nhỗ trợ' },
  { number: '10 năm', label: 'Kinh nghiệm\nchuyên môn' },
];
```

**Count-up Animation Function:**
```javascript
function animateCountUp(element, endValue, duration = 2000) {
  const startValue = 0;
  const startTime = Date.now();
  const isFloat = endValue.includes('.');
  
  function update() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.floor(startValue + (parseFloat(endValue) - startValue) * progress);
    
    element.textContent = current + (endValue.match(/[^\d.]/g) || []).join('');
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  update();
}
```

**Intersection Observer:**
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCountUp(entry.target);
      observer.unobserve(entry.target); // Chỉ chạy 1 lần
    }
  });
}, { threshold: 0.5 });

// Observe tất cả .stat-number elements
```

**Props:**
```typescript
interface StatisticItem {
  number: string;
  label: string;
}

interface StatisticsProps {
  items: StatisticItem[];
  animationDuration?: number; // ms
}
```

---

### 5️⃣ FAST VISA SERVICE (Feature Highlight)

**Section Styling:**
- Padding: 60px 24px
- Background: linear-gradient(135deg, #0A0F1E 0%, #1A4D2E 100%) // gradient navy → teal
- Border-radius: 16px
- Margin: 60px 24px
- Max-width: 1200px
- Margin-left: auto
- Margin-right: auto
- Text-align: center

**Content Layout:**
- Display: flex
- Flex-direction: column
- Align-items: center
- Gap: 16px

**Components:**

1. **Icon/Emoji**
   - 🚀 (hoặc lightning bolt ⚡)
   - Font-size: 48px
   - Margin-bottom: 8px

2. **Title**
   - Text: "Visa & Passport Khẩn Cấp — 1 đến 3 Ngày"
   - Font: Inter Bold
   - Font-size: 32px (desktop), 24px (mobile)
   - Color: #FFFFFF
   - Max-width: 600px

3. **Description**
   - Text: "Cho những ai có thời hạn gấp!"
   - Font-size: 16px
   - Color: #E2E8F0 (slightly brighter than normal gray)
   - Max-width: 500px
   - Margin-top: 8px

4. **CTA Button**
   - Text: "Tư vấn ngay"
   - Background: #FF6B35
   - Color: #FFFFFF
   - Font-weight: 600
   - Padding: 14px 32px
   - Border-radius: 50px
   - Border: none
   - Cursor: pointer
   - Margin-top: 16px
   - Hover effect:
     - Background: #FF5722
     - Transform: scale(1.05)
     - Box-shadow: 0 8px 20px rgba(255, 107, 53, 0.4)
   - Transition: 0.3s ease

**Animation:**
- Fade-in when scrolling into view
- Slide-up from bottom: translateY 30px → 0

**Props:**
```typescript
interface FastVisaProps {
  onCtaClick: () => void;
  icon?: string; // "🚀" | "⚡"
}
```

---

### 6️⃣ PROCESS SECTION (4 Steps)
**Styling:**
- Nền: Gradient từ #0A0F1E sang #1A2540 (diagonal)
- Min-height: 600px
- Padding: 80px 24px
- Center alignment

**Thành phần:**
1. **Hero Title**
   - Text: "Visa & Passport — **Nhanh. Uy tín. Trọn gói**"
   - Font: Inter / Be Vietnam Pro Bold
   - Font-size: 48px (desktop), 32px (mobile)
   - Color: #FFFFFF
   - Line-height: 1.4
   - Max-width: 800px
   - Margin: 0 auto 16px

2. **Hero Subtitle**
   - Text: "Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên nghiệp"
   - Font-size: 16px
   - Color: #A0AEC0 (xám nhạt)
   - Margin: 0 auto 40px
   - Max-width: 600px

3. **Search Bar**
   - Layout: Flex horizontal
   - Background: #1A2540
   - Border: 1px solid rgba(255,255,255,0.1)
   - Border-radius: 50px
   - Padding: 12px 20px
   - Max-width: 600px
   - Margin: 0 auto 24px
   - Box-shadow: 0 4px 20px rgba(0,0,0,0.3)
   
   **Các input bên trong:**
   - Input text (flex: 1): "Bạn muốn làm visa đi đâu?"
   - Divider: 1px solid rgba(255,255,255,0.1)
   - Dropdown select: Visa Mỹ / Visa Châu Âu / Visa Châu Á / Passport
   - CTA Button: "Tư vấn ngay" màu cam #FF6B35
   
   **Interaction:**
   - Focus: glow effect, border color → #FF6B35
   - Hover: background → #2D3748
   - Click dropdown: hiển thị popup menu

4. **Quick Filter Tags (Pill Buttons)**
   - Layout: Flex wrap, justify-center, gap 12px
   - Mỗi tag:
     - Padding: 10px 20px
     - Border: 1px solid rgba(255,255,255,0.2)
     - Border-radius: 24px
     - Background: transparent
     - Color: #FFFFFF
     - Font-size: 14px
     - Cursor: pointer
   - Tag list:
     - 🇺🇸 Visa Mỹ
     - 🌍 Châu Âu
     - 🇯🇵 Nhật Bản
     - 🇰🇷 Hàn Quốc
     - 🇨🇳 Trung Quốc
     - 📘 Passport khẩn
   - Hover effect:
     - Border color → #FF6B35
     - Background → rgba(255, 107, 53, 0.1)
     - Scale: 1.05

**Animation:**
- Fade-in from bottom (opacity 0 → 1, transform translateY 20px → 0)
- Stagger delay: 0.1s giữa các elements
- Duration: 0.8s ease-out

**Props:**
```typescript
interface HeroProps {
  onSearch: (query: string) => void;
  onServiceSelect: (service: string) => void;
  onTagClick: (tag: string) => void;
}
```

---

### 7️⃣ PARTNERS & CERTIFICATIONS
**Layout:** Logo strip (auto-scroll on mobile, static on desktop)

**Logos to include:**
- Bộ Ngoại giao
- Đại sứ quán Mỹ, Châu Âu, Nhật, Hàn
- Media partners (VNExpress, Tuổi trẻ, etc.)
- Trusted badges

---

### 8️⃣ BLOG / NEWS SECTION
**Layout:** 3 cards grid (1 col mobile, 2 desktop, 3 desktop XL)

**Card Structure:**
```
┌──────────────────────┐
│   [Image/Thumbnail]  │
│                      │
│   Blog Title Here    │
│   Posted: 10 Apr 2026
│   Category: [Visa Mỹ]
│   [Đọc tiếp →]      │
└──────────────────────┘
```

**Data per card:**
- id (UUID)
- title (max 80 chars)
- excerpt (max 150 chars)
- category (visa_us | visa_eu | visa_asia | passport)
- image_url
- published_at
- slug (for URL)

---

### 9️⃣ CHATBOT (Floating Widget)
**Position:** Bottom-right corner, sticky
**Platform:** Zalo Chat (or custom chatbot)
**Features:**
- Toggle open/close
- Quick replies
- Live chat with support team
- Store customer inquiries

---

### 🔟 FOOTER
**Layout:** 5-column grid + copyright

**Columns:**
1. **Về AndyVisa**
   - Giới thiệu
   - Tầm nhìn & Sứ mệnh
   - Tin tức & Blog

2. **Dịch vụ**
   - Visa Mỹ
   - Visa Châu Âu
   - Visa Châu Á
   - Passport

3. **Hỗ trợ**
   - FAQ
   - Hướng dẫn
   - Liên hệ
   - Chính sách

4. **Pháp lý**
   - Điều khoản sử dụng
   - Chính sách bảo mật
   - Cookie Policy

5. **Theo dõi**
   - Facebook
   - YouTube
   - Instagram
   - Zalo

---

## Chức Năng Chi Tiết

### 🔎 Search & Filter
**Features:**
- Real-time search suggestion
- Filter by country/service type
- Filter by processing time (fast/normal)
- Filter by price range
- Save search preferences

**API endpoints needed:**
- `GET /api/search?q=query` → returns matching services
- `GET /api/services/filter?country=US&type=visa` → returns filtered services

---

### 📞 Contact & Consultation
**Features:**
- Form: Tên, Email, SĐT, Visa type, Message
- Auto-reply confirmation
- Store inquiry in database
- Contact support via Zalo Chat
- Calendar booking (optional)

**API endpoints needed:**
- `POST /api/consultations` → create new consultation request
- `GET /api/consultations/:id` → get consultation details
- Email notification to admin

---

### 📚 Blog System
**Features:**
- Display latest 3 articles on homepage
- Full blog listing page with pagination
- Categorized by visa type
- Search articles
- Related articles suggestion

**API endpoints needed:**
- `GET /api/blog?page=1&limit=10` → get paginated articles
- `GET /api/blog/:slug` → get single article
- `GET /api/blog/category/:category` → filter by category

---

### 💬 Chatbot
**Features:**
- Store conversation history
- Quick replies (FAQ)
- Transfer to human support
- Track customer interactions

**Database table:**
- `conversations` table
- `chat_messages` table

---

## Cấu Trúc Database (Supabase)

### 📊 Tables Overview

```sql
-- Users (Customers)
-- Services (Visa types & Packages)
-- Consultations (Inquiry form submissions)
-- Blog Articles
-- Chat Messages & Conversations
-- Contact Information
-- Statistics (for tracking)
```

---

### 📌 Table Schemas

#### 1️⃣ **services** (Dịch vụ visa)
```sql
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,           -- "Visa Mỹ"
  slug VARCHAR(255) UNIQUE NOT NULL,     -- "us-visa"
  country_code VARCHAR(2) NOT NULL,      -- "US"
  country_flag VARCHAR(20),              -- "🇺🇸"
  description TEXT,
  category VARCHAR(50) NOT NULL,         -- "visa_us", "visa_eu", "passport"
  services JSONB,                        -- ['B1/B2', 'EB-5', 'du học']
  processing_days INT,                   -- 7, 14, 30
  price_range VARCHAR(50),               -- "5,000,000 - 15,000,000 VND"
  is_fast_track BOOLEAN DEFAULT false,   -- true for 1-3 days
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

#### 2️⃣ **consultations** (Yêu cầu tư vấn)
```sql
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  visa_type VARCHAR(100) NOT NULL,       -- "Visa Mỹ", "Passport", etc.
  message TEXT,
  status VARCHAR(50) DEFAULT 'new',      -- "new", "contacted", "completed"
  source VARCHAR(50) DEFAULT 'form',     -- "form", "chat", "phone"
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_created ON consultations(created_at DESC);
```

#### 3️⃣ **blog_articles** (Bài viết blog)
```sql
CREATE TABLE blog_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt VARCHAR(500),
  content TEXT NOT NULL,                 -- Markdown or HTML
  category VARCHAR(100) NOT NULL,        -- "visa_us", "visa_eu", "passport"
  author VARCHAR(255),
  image_url VARCHAR(500),
  thumbnail_url VARCHAR(500),
  published_at TIMESTAMP,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_blog_published ON blog_articles(published_at DESC);
CREATE INDEX idx_blog_category ON blog_articles(category);
```

#### 4️⃣ **conversations** (Cuộc trò chuyện chatbot)
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255),                  -- Zalo ID or unique identifier
  user_name VARCHAR(255),
  user_phone VARCHAR(20),
  status VARCHAR(50) DEFAULT 'active',   -- "active", "closed", "transferred"
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

#### 5️⃣ **chat_messages** (Tin nhắn chat)
```sql
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_type VARCHAR(50) NOT NULL,      -- "user", "bot", "support"
  sender_name VARCHAR(255),
  message TEXT NOT NULL,
  message_type VARCHAR(50) DEFAULT 'text', -- "text", "image", "file"
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_chat_conversation ON chat_messages(conversation_id);
```

#### 6️⃣ **contact_info** (Thông tin liên hệ)
```sql
CREATE TABLE contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  address TEXT,
  zalo_id VARCHAR(255),
  facebook_url VARCHAR(500),
  working_hours JSONB,                   -- {"mon": "9-18", "tue": "9-18"}
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

#### 7️⃣ **statistics** (Số liệu thống kê)
```sql
CREATE TABLE statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_name VARCHAR(255) NOT NULL,    -- "total_customers", "success_rate"
  metric_value INT OR DECIMAL,
  updated_at TIMESTAMP DEFAULT now()
);

-- Example data:
-- ("total_customers", 10000)
-- ("success_rate", 97)
-- ("countries_supported", 50)
-- ("years_experience", 10)
```

---

## Navigation & Routes

### 📍 Next.js App Router Structure
```
src/
├── app/
│   ├── (home)/
│   │   └── page.tsx              # Homepage
│   ├── services/
│   │   ├── page.tsx              # All services listing
│   │   └── [slug]/
│   │       └── page.tsx          # Service detail page
│   ├── blog/
│   │   ├── page.tsx              # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx          # Blog article detail
│   ├── contact/
│   │   └── page.tsx              # Contact/Consultation form
│   ├── about/
│   │   └── page.tsx              # About us page
│   ├── api/
│   │   ├── services/
│   │   │   └── route.ts          # GET /api/services
│   │   ├── search/
│   │   │   └── route.ts          # GET /api/search?q=
│   │   ├── consultations/
│   │   │   └── route.ts          # POST /api/consultations
│   │   ├── blog/
│   │   │   └── route.ts          # GET /api/blog
│   │   └── chat/
│   │       └── route.ts          # POST /api/chat
│   └── layout.tsx                # Root layout
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── TrendingServices.tsx
│   ├── Statistics.tsx
│   ├── FastVisaService.tsx
│   ├── Process.tsx
│   ├── Partners.tsx
│   ├── BlogSection.tsx
│   ├── Chatbot.tsx
│   ├── Footer.tsx
│   └── ...
├── lib/
│   ├── supabase.ts               # Supabase client
│   └── utils.ts
├── styles/
│   └── globals.css               # Tailwind styles
└── types/
    └── index.ts                  # TypeScript interfaces
```

### 🔗 Routes Map
| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Homepage |
| `/services` | Services List | All visa services |
| `/services/[slug]` | Service Detail | Single service page |
| `/blog` | Blog List | All blog articles |
| `/blog/[slug]` | Blog Detail | Single article |
| `/contact` | Contact Form | Consultation form |
| `/about` | About Page | Company info |
| `/api/services` | API | Get services list |
| `/api/search` | API | Search services |
| `/api/consultations` | API | Submit consultation |
| `/api/blog` | API | Get blog articles |
| `/api/chat` | API | Chat messages |

---

## 🎨 Màu Sắc (Color Scheme)
```
Nền chính:         #0A0F1E (Navy Đen)
Nền phụ:           #0D1B2A (Navy Đậm)
Card background:   #1A2540 (Xanh Đậm Nhạt)
Text chính:        #FFFFFF (Trắng)
Text ghi chú:      #A0AEC0 (Xám Nhạt)
Accent (CTA):      #FF6B35 (Cam Nóng)
Success:           #00C896 (Xanh Lá)
Warning:           #FFB800 (Vàng)
Border:            #2D3748 (Xam Đen)
```

---

## 📱 Responsive Breakpoints
- **Mobile:** < 640px (Tailwind: `sm`)
- **Tablet:** 640px - 1024px (Tailwind: `md`, `lg`)
- **Desktop:** > 1024px (Tailwind: `xl`, `2xl`)

---

## 🚀 Performance & SEO Targets
- **Lighthouse Score:** 90+
- **Core Web Vitals:** Green
- **Mobile-first:** Designed for mobile first
- **SEO:** Meta tags, structured data, sitemap
- **Load time:** < 2 seconds
- **Image optimization:** Next.js Image component

---

**Tài liệu này sẽ được cập nhật khi cấu trúc phát triển.**
