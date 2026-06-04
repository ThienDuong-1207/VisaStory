# AndyVisa — Design & Development Specifications

**Version:** 1.0  
**Date:** April 2026  
**Based on:** Visa2fly.com Design Pattern

---

## 📐 SECTION 1: HEADER (Sticky Navigation)

### Layout & Position
- **Position:** sticky (top: 0)
- **Height:** 64px
- **Background:** #0A0F1E (or transparent, on-scroll: add background)
- **Z-index:** 100
- **Box-shadow:** 0 2px 8px rgba(0,0,0,0.3) (on scroll)

### Components (Left to Right)
1. **Logo** (left)
   - Width: auto, Max-width: 150px
   - Height: 40px
   - Margin-left: 24px
   - Brand name: "AndyVisa"

2. **Navigation Menu** (center)
   - Layout: Flex horizontal
   - Gap: 32px
   - Font-size: 14px
   - Font-weight: 500
   - Color: #FFFFFF
   - Text-case: normal
   
   **Menu items:**
   ```
   - Visa Mỹ (with dropdown)
     ├── Visa B1/B2
     ├── EB-5 (Đầu tư)
     ├── EB-2 NIW
     ├── Du học (F-1)
     └── Định cư GC
   
   - Visa Châu Âu (with dropdown)
     ├── Schengen Visa
     ├── Golden Visa (Bồ Đào Nha/Hy Lạp)
     └── Định cư
   
   - Visa Châu Á (with dropdown)
     ├── Trung Quốc
     ├── Hàn Quốc
     ├── Nhật Bản
     └── Đài Loan
   
   - Passport (with dropdown)
     ├── Passport thường
     └── Passport khẩn
   ```

   - Hover effect:
     - Color: #FF6B35
     - Border-bottom: 2px solid #FF6B35
     - Transition: 0.3s ease

3. **Hotline** (right)
   - Font-size: 14px
   - Font-weight: 600
   - Color: #FF6B35
   - Text: "📞 070.888.xxxx"
   - Margin-right: 20px
   - Cursor: pointer (link to tel:)

4. **CTA Button** (right)
   - Text: "Tư vấn ngay"
   - Background: #FF6B35
   - Color: #FFFFFF
   - Font-weight: 600
   - Padding: 10px 24px
   - Border-radius: 24px
   - Border: none
   - Cursor: pointer
   - Margin-right: 24px
   - Hover effect:
     - Background: #FF5722
     - Box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3)
     - Transform: translateY(-2px)
   - Transition: 0.3s ease

### Dropdown Menu Styling
- **Background:** #1A2540
- **Border:** 1px solid rgba(255,255,255,0.1)
- **Border-radius:** 8px
- **Padding:** 12px 0
- **Min-width:** 200px
- **Box-shadow:** 0 8px 24px rgba(0,0,0,0.4)
- **Position:** absolute (top: 100%, left: 0)

**Dropdown items:**
- **Padding:** 12px 16px
- **Font-size:** 13px
- **Color:** #A0AEC0
- **Hover:** background #2D3748, color #FFFFFF

### Mobile Responsive (< 768px)
- Hamburger menu instead of nav items
- Logo centered
- Hotline + CTA stacked vertically in mobile menu

---

## 🎬 SECTION 2: HERO SECTION

### Container
- **Height:** min-height 600px (desktop), 500px (mobile)
- **Padding:** 80px 24px (desktop), 60px 24px (mobile)
- **Background:** Linear-gradient(135deg, #0A0F1E 0%, #1A2540 100%)
- **Display:** Flex
- **Flex-direction:** column
- **Align-items:** center
- **Justify-content:** center
- **Text-align:** center

### Title
- **Content:** "Visa & Passport — Nhanh. Uy tín. Trọn gói"
- **Font:** Inter or Be Vietnam Pro Bold
- **Font-size:** 48px (desktop), 32px (tablet), 28px (mobile)
- **Font-weight:** 700
- **Color:** #FFFFFF
- **Line-height:** 1.4
- **Max-width:** 800px
- **Margin-bottom:** 16px
- **Animation:** fadeInDown 0.8s ease-out

### Subtitle
- **Content:** "Hỗ trợ làm visa Mỹ, Châu Âu, Châu Á và Passport chuyên nghiệp"
- **Font-size:** 16px (desktop), 14px (mobile)
- **Color:** #A0AEC0
- **Max-width:** 650px
- **Margin-bottom:** 40px
- **Font-weight:** 400
- **Animation:** fadeInUp 0.8s ease-out (delay 0.1s)

### Search Bar
- **Background:** #1A2540
- **Border:** 1px solid rgba(255,255,255,0.1)
- **Border-radius:** 50px
- **Padding:** 12px 20px
- **Max-width:** 600px
- **Width:** 100% (on mobile)
- **Display:** flex
- **Align-items:** center
- **Gap:** 12px
- **Box-shadow:** 0 4px 20px rgba(0,0,0,0.3)
- **Margin-bottom:** 24px
- **Animation:** fadeInUp 0.8s ease-out (delay 0.2s)

**Components inside:**
1. **Input Text**
   - Placeholder: "Bạn muốn làm visa đi đâu?"
   - Flex: 1
   - Background: transparent
   - Border: none
   - Color: #FFFFFF
   - Font-size: 14px
   - Outline: none
   - &::placeholder: color #A0AEC0

2. **Divider**
   - Border-right: 1px solid rgba(255,255,255,0.1)
   - Height: 24px
   - Margin: 0 8px

3. **Dropdown Select**
   - Padding: 0 12px
   - Background: transparent
   - Border: none
   - Color: #FFFFFF
   - Font-size: 14px
   - Cursor: pointer
   - Min-width: 150px
   - Options: Visa Mỹ | Visa Châu Âu | Visa Châu Á | Passport

4. **CTA Button**
   - Text: "Tư vấn ngay"
   - Background: #FF6B35
   - Color: #FFFFFF
   - Border: none
   - Border-radius: 40px
   - Padding: 10px 20px
   - Font-weight: 600
   - Font-size: 13px
   - Cursor: pointer
   - Hover: background #FF5722, scale 1.05
   - Transition: 0.3s ease

### Quick Filter Tags
- **Layout:** Flex, wrap, justify-center
- **Gap:** 12px
- **Margin-bottom:** 0

**Each Tag:**
- **Padding:** 10px 20px
- **Border:** 1px solid rgba(255,255,255,0.2)
- **Border-radius:** 24px
- **Background:** transparent
- **Color:** #FFFFFF
- **Font-size:** 13px
- **Font-weight:** 500
- **Cursor:** pointer
- **Hover effect:**
  - Border-color: #FF6B35
  - Background: rgba(255, 107, 53, 0.1)
  - Transform: scale(1.05)
  - Transition: 0.3s ease

**Tags:**
- 🇺🇸 Visa Mỹ
- 🌍 Châu Âu
- 🇯🇵 Nhật Bản
- 🇰🇷 Hàn Quốc
- 🇨🇳 Trung Quốc
- 📘 Passport khẩn

---

## 🔥 SECTION 3: TRENDING SERVICES (Horizontal Scroll)

### Container
- **Padding:** 60px 24px
- **Background:** #0A0F1E
- **Border-bottom:** 1px solid rgba(255,255,255,0.05)
- **Overflow-x:** auto
- **Overflow-y:** hidden
- **Scrollbar:** hidden (CSS: scrollbar-width: none, &::-webkit-scrollbar: display none)

### Section Header
- **Title:** "Dịch vụ phổ biến"
- **Font-size:** 28px
- **Font-weight:** 600
- **Color:** #FFFFFF
- **Margin-bottom:** 40px

**Badge "HOT":**
- Display: inline-block
- Background: #FF6B35
- Color: #FFFFFF
- Font-size: 11px
- Padding: 4px 12px
- Border-radius: 12px
- Margin-left: 12px

### Cards Container
- **Display:** flex
- **Gap:** 16px
- **Padding-bottom:** 16px
- **Width:** 100%
- **Snap-type:** x mandatory (for smooth scroll)

### Each Card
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

**Styling:**
- **Width:** 160px
- **Height:** auto
- **Flex-shrink:** 0
- **Background:** #1A2540
- **Border:** 1px solid rgba(255,255,255,0.1)
- **Border-radius:** 16px
- **Padding:** 20px
- **Text-align:** center
- **Cursor:** pointer
- **Scroll-snap-align:** center

**Hover effect:**
- Background: #2D3748
- Border-color: #FF6B35
- Transform: scale(1.03)
- Box-shadow: 0 8px 24px rgba(255, 107, 53, 0.15)
- Transition: 0.3s ease

**Card Content:**

1. **Flag Emoji**
   - Font-size: 48px
   - Margin-bottom: 12px
   - Line-height: 1

2. **Service Title**
   - Font-size: 16px
   - Font-weight: 600
   - Color: #FFFFFF
   - Margin-bottom: 8px
   - Max-width: 100%
   - Word-wrap: break-word

3. **Processing Time**
   - Font-size: 13px
   - Color: #A0AEC0
   - Margin-bottom: 12px
   - Font-weight: 400

4. **Badge**
   - Display: inline-block
   - Font-size: 11px
   - Font-weight: 700
   - Padding: 4px 12px
   - Border-radius: 12px
   - Background: #FF6B35 (Phổ biến) | #FF4444 (Khẩn)
   - Color: #FFFFFF

### Card Data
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

---

## 📊 SECTION 4: STATISTICS (Count-up Numbers)

### Container
- **Padding:** 80px 24px
- **Background:** #0A0F1E
- **Text-align:** center
- **Display:** grid
- **Grid-template-columns:** repeat(auto-fit, minmax(200px, 1fr))
- **Gap:** 40px
- **Max-width:** 1200px
- **Margin:** 0 auto

### Each Stat
```
    10.000+
    Khách hàng đã
    tin tưởng
```

**Number** (with count-up animation):
- **Font:** Inter Bold
- **Font-size:** 56px (desktop), 40px (mobile)
- **Font-weight:** 700
- **Color:** #FF6B35 or #FFFFFF
- **Margin-bottom:** 8px
- **Line-height:** 1.2

**Animation Function:**
```javascript
function animateCountUp(element, endValue, duration = 2000) {
  const startValue = 0;
  const startTime = Date.now();
  const isNumber = !isNaN(parseInt(endValue));
  
  function update() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    if (isNumber) {
      const current = Math.floor(startValue + (parseInt(endValue) - startValue) * progress);
      element.textContent = current + endValue.replace(/\d/g, '');
    }
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  update();
}

// Use with Intersection Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.hasAttribute('data-animated')) {
      const endValue = entry.target.textContent;
      animateCountUp(entry.target, endValue);
      entry.target.setAttribute('data-animated', 'true');
    }
  });
}, { threshold: 0.5 });
```

**Label:**
- **Font-size:** 14px
- **Font-weight:** 500
- **Color:** #A0AEC0
- **Line-height:** 1.6

**Vertical divider** (desktop only):
- Border-right: 1px solid rgba(255,255,255,0.1)
- Last-child: no border

### 4 Statistics Data
```typescript
const statistics = [
  { number: '10.000+', label: 'Khách hàng\nđã tin tưởng' },
  { number: '97%', label: 'Hồ sơ\nthành công' },
  { number: '50+', label: 'Quốc gia\nhỗ trợ' },
  { number: '10 năm', label: 'Kinh nghiệm\nchuyên môn' },
];
```

---

## ⚡ SECTION 5: FAST VISA SERVICE (Gradient Highlight)

### Container
- **Padding:** 60px 40px
- **Background:** linear-gradient(135deg, #0A0F1E 0%, #1A4D2E 100%)
- **Border-radius:** 16px
- **Margin:** 60px 24px
- **Max-width:** 1200px
- **Margin-left:** auto
- **Margin-right:** auto
- **Display:** flex
- **Flex-direction:** column
- **Align-items:** center
- **Text-align:** center
- **Gap:** 16px
- **Box-shadow:** 0 8px 32px rgba(0, 200, 150, 0.1)

### Icon
- **Content:** 🚀 or ⚡
- **Font-size:** 48px
- **Margin-bottom:** 8px

### Title
- **Content:** "Visa & Passport Khẩn Cấp — 1 đến 3 Ngày"
- **Font:** Inter Bold
- **Font-size:** 32px (desktop), 24px (mobile)
- **Font-weight:** 700
- **Color:** #FFFFFF
- **Max-width:** 600px

### Description
- **Content:** "Cho những ai có thời hạn gấp! Hoàn tất thủ tục nhanh chóng"
- **Font-size:** 16px
- **Color:** #E2E8F0
- **Max-width:** 500px
- **Margin-top:** 8px
- **Font-weight:** 400

### CTA Button
- **Text:** "Tư vấn ngay"
- **Background:** #FF6B35
- **Color:** #FFFFFF
- **Font-weight:** 600
- **Padding:** 14px 32px
- **Border-radius:** 50px
- **Border:** none
- **Font-size:** 15px
- **Cursor:** pointer
- **Margin-top:** 16px
- **Hover:**
  - Background: #FF5722
  - Transform: scale(1.05)
  - Box-shadow: 0 8px 20px rgba(255, 107, 53, 0.4)
- **Transition:** 0.3s ease

### Animation
- Fade-in on scroll
- Slide-up: translateY 30px → 0
- Duration: 0.8s ease-out

---

## 🔄 SECTION 6: PROCESS (4 Steps Stepper)

### Container
- **Padding:** 80px 24px
- **Background:** #0A0F1E
- **Border-bottom:** 1px solid rgba(255,255,255,0.05)
- **Display:** flex
- **Justify-content:** center
- **Align-items:** center
- **Gap:** 20px
- **Flex-wrap:** wrap (on mobile)
- **Max-width:** 1200px
- **Margin:** 0 auto

### Section Header
- **Title:** "Quy trình làm visa — đơn giản 4 bước"
- **Font-size:** 32px
- **Font-weight:** 600
- **Color:** #FFFFFF
- **Text-align:** center
- **Margin-bottom:** 60px
- **Width:** 100%

### Each Step
```
        👥
    Tư vấn miễn phí
    Bước 1
```

**Icon Circle:**
- **Width/Height:** 56px
- **Background:** #1A2540
- **Border:** 2px solid rgba(255,255,255,0.1)
- **Border-radius:** 50%
- **Display:** flex
- **Align-items:** center
- **Justify-content:** center
- **Font-size:** 28px
- **Margin-bottom:** 12px

**Title:**
- **Font-size:** 18px
- **Font-weight:** 600
- **Color:** #FFFFFF
- **Text-align:** center
- **Max-width:** 150px

**Description (optional):**
- **Font-size:** 13px
- **Color:** #A0AEC0
- **Text-align:** center
- **Margin-top:** 4px

**Arrow (desktop only):**
- **Symbol:** →
- **Font-size:** 24px
- **Color:** rgba(255,255,255,0.2)
- **Margin:** 0 16px
- **Display:** none on mobile

### Step Hover
- Icon circle background: #1A4D2E
- Transform: scale(1.1)
- Transition: 0.3s ease

### 4 Steps Data
```typescript
const processSteps = [
  { icon: '👥', title: 'Tư vấn miễn phí', step: 'Bước 1' },
  { icon: '📋', title: 'Chuẩn bị hồ sơ', step: 'Bước 2' },
  { icon: '📤', title: 'Nộp & Theo dõi', step: 'Bước 3' },
  { icon: '✅', title: 'Nhận kết quả', step: 'Bước 4' },
];
```

### Mobile Responsive (< 768px)
- Flex-direction: column
- Gap: 24px
- Arrow: rotate 90deg (↓) or hidden
- Full-width steps

---

## ⭐ SECTION 7: TESTIMONIALS (3-4 Review Cards)

### Container
- **Padding:** 60px 24px
- **Background:** #0A0F1E
- **Display:** grid
- **Grid-template-columns:** repeat(auto-fit, minmax(300px, 1fr))
- **Gap:** 24px
- **Max-width:** 1200px
- **Margin:** 0 auto

### Section Header
- **Title:** "Khách hàng nói về chúng tôi"
- **Font-size:** 32px
- **Margin-bottom:** 40px
- **Text-align:** center
- **Width:** 100%

### Each Review Card
- **Background:** #1A2540
- **Border:** 1px solid rgba(255,255,255,0.1)
- **Border-radius:** 12px
- **Padding:** 24px
- **Hover:**
  - Border-color: #FF6B35
  - Box-shadow: 0 8px 24px rgba(255, 107, 53, 0.15)
  - Transform: translateY(-4px)
- **Transition:** 0.3s ease

**Content:**
1. **Stars** (rating)
   - ⭐ ⭐ ⭐ ⭐ ⭐ (5 stars)
   - Font-size: 16px
   - Margin-bottom: 12px

2. **Review Text**
   - Font-size: 14px
   - Color: #E2E8F0
   - Line-height: 1.6
   - Margin-bottom: 16px
   - Max-height: 80px
   - Overflow: hidden

3. **Author Info**
   - Font-size: 13px
   - Font-weight: 600
   - Color: #FFFFFF
   - Margin-bottom: 4px

4. **Location/Service**
   - Font-size: 12px
   - Color: #A0AEC0

---

## 📰 SECTION 8: BLOG (3 Latest Articles)

### Container
- **Padding:** 60px 24px
- **Background:** #0A0F1E
- **Border-bottom:** 1px solid rgba(255,255,255,0.05)
- **Display:** grid
- **Grid-template-columns:** repeat(auto-fit, minmax(300px, 1fr))
- **Gap:** 32px
- **Max-width:** 1200px
- **Margin:** 0 auto

### Section Header
- **Title:** "Blog & Tin tức"
- **Font-size:** 32px
- **Font-weight:** 600
- **Color:** #FFFFFF
- **Margin-bottom:** 40px
- **Width:** 100%

### Each Article Card
- **Background:** #1A2540
- **Border-radius:** 12px
- **Overflow:** hidden
- **Hover:**
  - Box-shadow: 0 8px 24px rgba(255, 107, 53, 0.15)
  - Transform: translateY(-4px)
- **Transition:** 0.3s
- **Cursor:** pointer

**Card Structure:**

1. **Image/Thumbnail**
   - Width: 100%
   - Height: 200px
   - Object-fit: cover
   - Background: #2D3748

2. **Content** (Padding: 24px)
   - **Category Badge:**
     - Font-size: 11px
     - Padding: 4px 12px
     - Background: rgba(255, 107, 53, 0.2)
     - Color: #FF6B35
     - Border-radius: 4px
     - Text: visa_us | visa_eu | visa_asia | passport

   - **Title:**
     - Font-size: 18px
     - Font-weight: 600
     - Color: #FFFFFF
     - Max-width: 100%
     - Margin: 12px 0

   - **Excerpt:**
     - Font-size: 14px
     - Color: #A0AEC0
     - Max-height: 60px
     - Overflow: hidden
     - Line-height: 1.5
     - Margin-bottom: 12px

   - **Meta** (Published date + Author):
     - Font-size: 12px
     - Color: #A0AEC0
     - Margin-bottom: 12px

   - **Read More Button:**
     - Text: "Đọc tiếp →" or "Learn more"
     - Color: #FF6B35
     - Font-size: 13px
     - Font-weight: 600
     - Cursor: pointer
     - Hover: color #FFFFFF

---

## 💬 SECTION 9: FLOATING ZALO CHATBOT

### Floating Button
- **Position:** fixed
- **Bottom:** 24px
- **Right:** 24px
- **Width/Height:** 56px
- **Background:** #0068FF (Zalo blue)
- **Border-radius:** 50%
- **Display:** flex
- **Align-items:** center
- **Justify-content:** center
- **Cursor:** pointer
- **Z-index:** 50
- **Box-shadow:** 0 4px 12px rgba(0, 104, 255, 0.3)

**Pulse Animation:**
```css
@keyframes pulse {
  0% { 
    box-shadow: 0 0 0 0 rgba(0, 104, 255, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(0, 104, 255, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(0, 104, 255, 0);
  }
}

animation: pulse 2s infinite;
```

**Icon:**
- **SVG Zalo icon**
- **Color:** #FFFFFF
- **Width/Height:** 28px

**Tooltip (on hover):**
- **Content:** "Chat Zalo tư vấn miễn phí"
- **Position:** absolute
- **Bottom:** 70px
- **Right:** 0
- **Background:** rgba(0,0,0,0.8)
- **Color:** #FFFFFF
- **Padding:** 8px 12px
- **Border-radius:** 4px
- **Font-size:** 12px
- **White-space:** nowrap
- **Pointer-events:** none
- **Opacity:** 0 (visible on button hover)

### Chat Popup (on button click)
- **Position:** fixed (or absolute relative to button)
- **Bottom:** 100px (above button)
- **Right:** 24px
- **Width:** 280px
- **Maximum height:** 420px
- **Background:** #FFFFFF
- **Border-radius:** 12px
- **Box-shadow:** 0 4px 24px rgba(0,0,0,0.3)
- **Z-index:** 50
- **Animation:** slideUp 0.3s ease-out

**Popup Structure:**

1. **Header**
   - **Background:** #0068FF
   - **Padding:** 16px
   - **Display:** flex
   - **Align-items:** center
   - **Gap:** 12px
   - **Border-radius:** 12px 12px 0 0

   - **Avatar:** 36px circle, background image
   - **Name:** "Tư vấn viên VisaPro"
   - **Online indicator:** green dot (width: 8px, height: 8px)
   - **Close button:** X (top-right)

2. **Message Area**
   - **Padding:** 16px
   - **Min-height:** 150px
   - **Background:** #F5F5F5
   - **Overflow-y:** auto

   - **Bot message:**
     - "Xin chào! 👋 Bạn cần tư vấn về dịch vụ visa nào?"
     - Background: #FFFFFF
     - Padding: 12px
     - Border-radius: 8px
     - Border-left: 3px solid #0068FF
     - Font-size: 13px
     - Color: #333333

3. **Quick Reply Buttons**
   - **Padding:** 16px
   - **Display:** grid
   - **Gap:** 8px

   - **Each button:**
     - Width: 100%
     - Padding: 12px
     - Background: #F0F0F0
     - Border: none
     - Border-radius: 8px
     - Font-size: 13px
     - Color: #333333
     - Cursor: pointer
     - Hover: background #E0E0E0

   - **Buttons:**
     1. "Visa Mỹ"
     2. "Visa Châu Âu / Châu Á"
     3. "Passport khẩn cấp"

4. **Footer**
   - **Padding:** 12px 16px
   - **Border-top:** 1px solid #E5E5E5
   - **Display:** flex
   - **Gap:** 8px

   - **Zalo Link Button:**
     - Text: "Mở Zalo"
     - Background: #0068FF
     - Color: #FFFFFF
     - Padding: 10px 16px
     - Border-radius: 6px
     - Font-size: 12px
     - Font-weight: 600
     - Flex: 1
     - Cursor: pointer
     - Link: https://zalo.me/[PHONE_NUMBER]

### Animation
- **Open:** slideUp 0.3s ease-out (translateY: 30px → 0)
- **Close:** slideDown 0.3s ease-in (translateY: 0 → 30px)

---

## 🔗 SECTION 10: FOOTER

### Container
- **Padding:** 60px 24px 24px
- **Background:** #0A0F1E
- **Border-top:** 1px solid rgba(255,255,255,0.05)

### Main Footer Content
- **Display:** grid
- **Grid-template-columns:** repeat(auto-fit, minmax(200px, 1fr))
- **Gap:** 40px
- **Max-width:** 1200px
- **Margin:** 0 auto
- **Margin-bottom:** 40px

### Footer Column

**Heading:**
- **Font-size:** 16px
- **Font-weight:** 600
- **Color:** #FFFFFF
- **Margin-bottom:** 16px

**Links:**
- **Font-size:** 13px
- **Color:** #A0AEC0
- **Line-height:** 1.8
- **Hover:** color #FF6B35
- **Transition:** 0.3s

### 4 Footer Columns

**Column 1: Về AndyVisa**
- Giới thiệu
- Tầm nhìn & Sứ mệnh
- Tin tức & Blog
- Liên hệ chúng tôi

**Column 2: Dịch vụ**
- Visa Mỹ
- Visa Châu Âu
- Visa Châu Á
- Passport

**Column 3: Hỗ trợ**
- FAQ (Câu hỏi thường gặp)
- Hướng dẫn & Tutorial
- Liên hệ
- Theo dõi đơn

**Column 4: Pháp lý**
- Điều khoản sử dụng
- Chính sách bảo mật
- Chính sách cookie
- Chính sách hoàn tiền

### Bottom Section

**Divider:**
- Border-top: 1px solid rgba(255,255,255,0.05)
- Padding-top: 24px

**Layout:** Flex between, align-center

**Left Side:**
- **Text:** "© 2024 AndyVisa. All rights reserved."
- **Font-size:** 12px
- **Color:** #A0AEC0

**Center:**
- **Hotline:** "📞 070.888.xxxx"
- **Font-size:** 13px
- **Color:** #FF6B35
- **Font-weight:** 600

**Right Side - Social Links:**
- **Gap:** 16px
- **Display:** flex

- **Icons:** 32px circles
  - Facebook
  - YouTube
  - Instagram
  - Zalo

- **Styling:**
  - Background: rgba(255,107,53,0.1)
  - Color: #FF6B35
  - Border-radius: 50%
  - Display: flex / align-center / justify-center
  - Hover: background #FF6B35, color #FFFFFF

---

## 🎨 Global Color Palette

| Element | Color | Usage |
|---------|-------|-------|
| Primary Background | #0A0F1E | Main page background |
| Secondary Background | #0D1B2A | Darker regions |
| Card Background | #1A2540 | Cards, containers |
| Card Border | rgba(255,255,255,0.1) | Subtle borders |
| Text - Primary | #FFFFFF | Main text, titles |
| Text - Secondary | #A0AEC0 | Subtitles, descriptions |
| Text - Tertiary | #E2E8F0 | Light gray text |
| Accent - Primary | #FF6B35 | CTA buttons, highlights |
| Accent - Dark | #FF5722 | Button hover |
| Success | #00C896 | Positive indicators |
| Warning | #FFB800 | Warnings |
| Zalo Blue | #0068FF | Chat button |
| Border Divider | #2D3748 | Divider lines |

---

## 📱 Responsive Breakpoints

| Device | Width | CSS |
|--------|-------|-----|
| Mobile | < 640px | @media (max-width: 640px) |
| Tablet | 640px - 1024px | @media (min-width: 640px) |
| Desktop | > 1024px | @media (min-width: 1024px) |
| Large Desktop | > 1280px | @media (min-width: 1280px) |

**Default:** Mobile-first approach

---

## 🚀 Performance & SEO

- **Lighthouse:** Target 90+ score
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1
- **Images:** Next.js Image optimization, lazy loading
- **Fonts:** Google Fonts (Inter, Be Vietnam Pro) - preload subsets
- **Meta Tags:** All pages with title, description, og:image
- **Structured Data:** Schema.org for services
- **Sitemap:** /sitemap.xml
- **Robots.txt:** Allow all crawlers

---

## 📝 Component Structure

```
components/
├── Header.tsx
├── Hero.tsx
├── TrendingServices.tsx
├── Statistics.tsx
├── FastVisaService.tsx
├── Process.tsx
├── Testimonials.tsx
├── Blog.tsx
├── ChatbotZalo.tsx
├── Footer.tsx
├── Common/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   └── ...
```

---

**Document Version:** 1.0  
**Last Updated:** April 2026  
**Status:** ✅ Ready for Development
