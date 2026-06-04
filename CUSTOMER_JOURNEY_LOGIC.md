# AndyVisa — Customer Journey & Business Logic Flow

**Từ Khách Hàng → Nhân Viên Tiếp Nhận Hồ Sơ**

---

## 🔄 OVERVIEW FLOW DIAGRAM

```
CUSTOMER SIDE                    BACKEND                    STAFF SIDE
─────────────────────────────────────────────────────────────────────────

1. Visit Website
   ↓
2. Browse Services
   ↓
3. Search/Filter
   ├─ Search Bar
   ├─ Quick Tags
   └─ See 4 Main Services
   
4. View Service Detail
   ├─ Visa Requirements
   ├─ Pricing
   ├─ Timeline
   ├─ FAQs
   └─ Reviews
   
5. Request Consultation              5. Consultation Created
   ├─ Form submission:               ├─ Save to DB
   │  ├─ Name                        ├─ Generate ID
   │  ├─ Phone                       ├─ Timestamp
   │  ├─ Email                       ├─ Status: 'new'
   │  ├─ Visa Type                   └─ Send email ──────→ NOTIFICATION
   │  └─ Message
   └─ CTA: "Gửi yêu cầu"             
      Alternative: Chat with bot
      
6. Get Confirmation
   ├─ Show success message
   ├─ Display reference ID
   ├─ Redirect to "/thank-you"
   └─ Send confirmation email
                                                              ↓
                                       6. Staff Dashboard Alert
                                          ├─ New inquiry appears
                                          ├─ Badge count +1
                                          ├─ Sound notification
                                          └─ List updates in real-time
                                          
                                       7. Staff Action
                                          ├─ View inquiry details
                                          ├─ Click "Liên hệ khách"
                                          ├─ Mark status: 'contacted'
                                          └─ Log call/message ──→
                                          
7. Receive Contact            
   ├─ Phone call from staff
   ├─ Zalo message
   └─ Email followup         
                            
8. Schedule Consultation
   ├─ Discuss via chat/call
   ├─ Agree on next steps
   └─ Confirm appointment ───→ 8. Update status: 'scheduled'
   
9. Prepare Documents
   ├─ Receive checklist
   ├─ Collect documents
   └─ Upload documents   ───────→ 9. Staff reviews documents
                                    ├─ Checklist verification
                                    ├─ Request missing docs
                                    └─ Approve documents
                                    
10. Sign Contract & Pay        10. Process Payment
    ├─ Review service terms       ├─ Verify payment received
    ├─ e-Sign if needed          ├─ Update status: 'payment_received'
    └─ Payment gateway ────────→ └─ Generate invoice
    
11. Track Progress                11. Submit Visa Application
    ├─ Dashboard shows:            ├─ Prepare full dossier
    │  ├─ Current step          │  ├─ Submit to embassy
    │  ├─ Timeline              │  ├─ Update status: 'submitted'
    │  ├─ Document status       │  ├─ Track application number
    │  └─ Next action           │  └─ Send update to customer
    │                           │
    └─ Receive notifications       └─→ SMS/Email on progress
       ├─ Hồ sơ được chấp nhận
       ├─ Đang chờ đại sứ quán
       └─ Hộ chiếu sẵn sàng
       
12. Receive Visa/Passport    12. Deliver Results
    ├─ Collect document         ├─ Receive passport from embassy
    ├─ Visit office to pickup   ├─ Prepare delivery
    └─ Review success           └─ Deliver to customer
                                   ├─ Track proof
                                   └─ Final status: 'completed'

FEEDBACK & FOLLOW-UP
├─ Rate service (1-5 stars)
├─ Write review
└─ Survey (optional)
                            ↓
                    13. Staff Archive
                       ├─ Mark as 'completed'
                       ├─ Store all documents
                       └─ Send satisfaction form
```

---

## 📋 DETAILED CUSTOMER JOURNEY

### STAGE 1: DISCOVERY & RESEARCH

**User Actions:**
- Visit homepage
- Browse services section
- View service cards (Visa Mỹ, EU, Asia, Passport)
- Click on service type → go to `/services/[slug]`
- Read requirements, timeline, pricing

**Data Collected:** None yet

**System Activity:** Track page views (analytics optional)

---

### STAGE 2: LEAD GENERATION (Multiple Entry Points)

#### Option A: Form Submission (Service Detail Page)
**Location:** `/services/[slug]` - Right-side sticky form

**Form Fields:**
```typescript
interface ConsultationFormData {
  fullName: string;           // Required, min 2 chars
  phoneNumber: string;        // Required, Vietnamese format
  email: string;              // Required, valid email
  visaType: string;           // Required, enum
  message?: string;           // Optional, max 500 chars
  agreeTerms: boolean;        // Required checkbox
  source: 'form' | 'chat' | 'phone'; // Default: 'form'
}
```

**Form Validation:**
- ✅ Full name: không rỗng, >= 2 ký tự
- ✅ Phone: Định dạng VN (0xxx xxx xxxx hoặc +84xxx)
- ✅ Email: valid email format
- ✅ Visa type: one of predefined options
- ✅ Agree to terms: must be true

**Submit Button:** "Gửi yêu cầu tư vấn"

---

#### Option B: Chat Bot (Floating Zalo)
**Location:** Floating button (bottom-right)

**Chat Flow:**
1. Click button → popup opens
2. Bot message: "Xin chào! 👋 Bạn cần tư vấn về visa nào?"
3. Quick reply buttons:
   - "Visa Mỹ"
   - "Visa Châu Âu/Châu Á"
   - "Passport khẩn"
4. User selects option → Bot replies with:
   ```
   "Cảm ơn! Để tôi ghi lại thông tin của bạn.
   
   Tên của bạn?"
   ```
5. Collect: Name → Phone → Email → Message
6. Confirm: "Bạn có muốn được gọi lại không?"
7. Submit to database

**Chat Message Storage:**
```typescript
interface ChatMessage {
  id: UUID;
  conversationId: UUID;
  senderType: 'user' | 'bot' | 'support';
  message: string;
  timestamp: Date;
}

interface Conversation {
  id: UUID;
  userId: string; // Zalo user ID
  userName: string;
  userPhone: string;
  userEmail: string;
  visaType: string;
  status: 'active' | 'closed' | 'transferred';
  createdAt: Date;
  updatedAt: Date;
}
```

---

#### Option C: Direct Phone/Hotline
**Location:** Header + Footer + Service pages

**Hotline:** 070.888.xxxx
- **Hours:** 08:00 - 18:00 (Mon-Sun)
- **Staff answers →** Takes details → **Creates consultation record**

---

### STAGE 3: CONSULTATION SUBMISSION

**When Form/Chat is Submitted:**

**Step 1: Frontend Validation**
```javascript
// Client-side validation
if (!isValidForm(data)) {
  showError("Vui lòng điền đầy đủ thông tin");
  return;
}

// Show loading state
setIsSubmitting(true);
```

**Step 2: Submit to Backend**
```typescript
// POST /api/consultations
const response = await fetch('/api/consultations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    fullName: "Nguyễn Văn A",
    phoneNumber: "0909888888",
    email: "user@example.com",
    visaType: "Visa Mỹ",
    message: "Xin visa du học",
    source: "form"
  })
});
```

**Step 3: Backend Processing**

```typescript
// API Route: /api/consultations (POST)

// 3a. Validate input
if (!isValidPhoneVN(phoneNumber)) {
  return { status: 400, error: "Invalid phone number" };
}

// 3b. Check for duplicates (same phone + same visa type within 24h)
const existingRecent = await supabase
  .from('consultations')
  .select('id')
  .eq('phone_number', phoneNumber)
  .eq('visa_type', visaType)
  .gt('created_at', new Date(Date.now() - 24*60*60*1000));

if (existingRecent.data?.length > 0) {
  return {
    status: 200,
    message: "Bạn đã gửi yêu cầu rồi. Chúng tôi sẽ liên hệ sớm."
  };
}

// 3c. Create consultation record
const consultation = await supabase
  .from('consultations')
  .insert({
    id: generateUUID(),
    full_name: fullName,
    phone_number: phoneNumber,
    email: email,
    visa_type: visaType,
    message: message,
    status: 'new',
    source: source,
    created_at: new Date(),
    updated_at: new Date(),
    assigned_staff: null,
    is_contacted: false,
    notes: ''
  })
  .select();

const newConsultation = consultation.data[0];

// 3d. Update statistics (increment count)
await updateStatistic('total_inquiries', 1);

// 3e. Send confirmation email to customer
await sendEmail({
  to: email,
  subject: "Xác nhận yêu cầu tư vấn - AndyVisa",
  template: 'consultation_confirmation',
  data: {
    customerName: fullName,
    referenceId: newConsultation.id,
    visaType: visaType,
    phone: COMPANY_HOTLINE
  }
});

// 3f. Send notification email to staff
await sendAdminNotification({
  type: 'new_consultation',
  consultationId: newConsultation.id,
  customerName: fullName,
  phoneNumber: phoneNumber,
  visaType: visaType,
  priority: visaType === 'Passport khẩn' ? 'high' : 'normal'
});

// 3g. Broadcast real-time update via WebSocket/Supabase Realtime
await publishRealtime('new_consultation', {
  consultationId: newConsultation.id,
  status: 'new'
});

return {
  status: 201,
  data: {
    id: newConsultation.id,
    message: "Yêu cầu đã được gửi thành công!",
    nextStep: "Chúng tôi sẽ liên hệ trong 1-2 giờ"
  }
};
```

---

### STAGE 4: CUSTOMER CONFIRMATION

**What Customer Sees:**

1. **Success Message (Frontend)**
   ```
   ✅ Yêu cầu tư vấn đã được gửi thành công!
   
   Mã tham chiếu: [UUID shortened to 8 chars]
   Dịch vụ: Visa Mỹ
   Số điện thoại: 0909****88
   
   Chúng tôi sẽ liên hệ bạn trong 1-2 giờ.
   ```

2. **Redirect** to `/thank-you?ref=[ID]`

3. **Thank You Page**
   - Display ref ID (can save/screenshot)
   - Show next steps
   - FAQ about process
   - Button: "Quay về trang chủ" or "Xem dịch vụ khác"

4. **Confirmation Email**
   ```
   Subject: "Xác nhận yêu cầu tư vấn - AndyVisa"
   
   Kính gửi Nguyễn Văn A,
   
   Cảm ơn bạn đã gửi yêu cầu tư vấn dịch vụ Visa Mỹ.
   
   Mã tham chiếu: [ID]
   Loại dịch vụ: Visa Mỹ
   Ngày gửi: [Date]
   
   Chúng tôi sẽ liên hệ bạn qua số điện thoại 0909888888 
   hoặc qua email này trong vòng 1-2 giờ làm việc.
   
   Hotline: 070.888.xxxx
   Giờ làm việc: 08:00 - 18:00 (Thứ 2 - Chủ nhật)
   
   Trân trọng,
   Đội ngũ AndyVisa
   ```

---

## 👥 STAFF SIDE - ADMINISTRATION PANEL

### STAGE 5: STAFF DASHBOARD

**URL:** `/admin/dashboard` (Protected, requires login)

**Permissions:** Role-based access
- `admin` - full access
- `staff` - can view, contact, update status
- `finance` - payment/invoice only

**Staff Dashboard Layout:**

```
┌─────────────────────────────────────────────────────┐
│ STAFF DASHBOARD - New Inquiries                      │
├─────────────────────────────────────────────────────┤
│                                                      │
│ 🔔 3 New Consultations | ⭐ 2 High Priority        │
│                                                      │
│ ┌─────────────────────────────────────────────────┐ │
│ │ QUICK FILTERS                                   │ │
│ │ [Status: All ▼] [Type: All ▼] [Date: Today ▼]  │ │
│ │ [Search by name/phone]                          │ │
│ └─────────────────────────────────────────────────┘ │
│                                                      │
│ ┌─────────────────────────────────────────────────┐ │
│ │ INQUIRY #1 (NEW) ⭐⭐ HIGH PRIORITY              │ │
│ ├─────────────────────────────────────────────────┤ │
│ │ Name: Nguyễn Văn A                              │ │
│ │ Phone: 0909888888                               │ │
│ │ Email: user@example.com                         │ │
│ │ Visa Type: Passport khẩn ⚡                     │ │
│ │ Message: "Cần làm passport trong 2 ngày"        │ │
│ │ Source: form                                     │ │
│ │ Submitted: Today 10:15 AM (5 min ago)           │ │
│ │ Assigned: [Not assigned]                         │ │
│ │                                                  │ │
│ │ [Contact Now] [Assign to me] [View Details] [X] │ │
│ └─────────────────────────────────────────────────┘ │
│ ... more inquiries below ...                         │
│                                                      │
└─────────────────────────────────────────────────────┘
```

**DATA DISPLAYED:**
```typescript
interface ConsultationDisplay {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  visaType: string;
  message: string;
  createdAt: Date;
  status: 'new' | 'contacted' | 'scheduled' | 'processing' | 'completed';
  assignedStaff?: string; // name of staff
  isPriority: boolean; // if Passport khẩn or high-value service
  source: 'form' | 'chat' | 'phone';
  lastContactedAt?: Date;
  contactMethod?: 'call' | 'zalo' | 'email'; // how staff plans to contact
  nextAction?: string; // what needs to be done
}
```

**FEATURES:**
- ✅ Real-time updates (via Supabase Realtime)
- ✅ Sound notification when new inquiry arrives
- ✅ Priority badge (high > normal)
- ✅ Filter & search
- ✅ Bulk assign
- ✅ Status update quick buttons
- ✅ Call history log
- ✅ Document checklist

---

### STAGE 6: STAFF CONTACT ACTION

**Scenario: Staff clicks "Contact Now"**

**Action 1: Mark as "Contacted" + Assign**
```typescript
// PATCH /api/consultations/[id]
const updateResult = await supabase
  .from('consultations')
  .update({
    status: 'contacted',
    assigned_staff: currentStaff.id,
    assigned_staff_name: currentStaff.name,
    last_contacted_at: new Date(),
    updated_at: new Date()
  })
  .eq('id', consultationId);

// Update dashboard in real-time
await publishRealtime('consultation_updated', {
  consultationId: id,
  status: 'contacted',
  assignedStaff: currentStaff.name
});
```

**Action 2: Contact Customer**

**Option A: Phone Call**
1. Click "Call" button
2. Opens phone dial pad (tel: link)
3. Staff dials customer
4. Opens call log form:
   ```
   Call to: 0909888888 (Nguyễn Văn A)
   
   Duration: [auto-track]
   Outcome: [dropdown]
   - Answered (tươI sáng)
   - Didn't answer
   - Wrong number
   - Can't reach (busy)
   
   Notes: [textarea]
   Next step: [Select]
   - Schedule consultation
   - Send documents list
   - Need more info
   - Other...
   
   [Save Call Log]
   ```

**Option B: Zalo Message**
1. Click "Zalo" button
2. Opens Zalo chat with customer (QR or direct link)
3. Pre-filled template:
   ```
   "Xin chào Nguyễn Văn A 👋 
   
   Mình là [Staff Name] từ AndyVisa.
   
   Chúng tôi vừa nhận được yêu cầu tư vấn dịch vụ Visa Mỹ của bạn.
   
   Để có thể hỗ trợ tốt nhất, bạn có thể cho mình biết:
   - Bạn đã có hộ chiếu chưa?
   - Mục đích là gì? (du lịch/du học/công tác/định cư)
   - Thời gian dự kiến?
   
   Chúng tôi sẵn sàng hỗ trợ! 😊"
   ```

**Option C: Email**
1. Click "Email" button
2. Compose automatically:
   ```
   To: user@example.com
   Subject: Re: Yêu cầu tư vấn Visa Mỹ - AndyVisa
   
   [Staff can customize template]
   ```

---

### STAGE 7: CONSULTATION SCHEDULING

**After initial contact, staff schedules consultation:**

**Staff Portal - Update Consultation:**
```
Consultation Details: Nguyễn Văn A

Status: ○ New  ● Contacted  ○ Scheduled  ○ Processing  ○ Completed

Scheduled Consultation:
├─ Date: [Date picker]
├─ Time: [Time picker]
├─ Duration: 30 min
├─ Meeting Type: ○ Phone  ○ Zalo  ● Video Call (Zoom/Google Meet)
├─ Meeting Link: [Auto-generate]
└─ Notes for customer: "Vui lòng chuẩn bị..."

[Generate Meeting Link] [Send to Customer] [Save]
```

**Confirmation Email to Customer:**
```
Subject: "Lịch tư vấn - Visa Mỹ (AndyVisa)"

Kính gửi Nguyễn Văn A,

Chúng tôi đã lên lịch tư vấn dịch vụ Visa Mỹ cho bạn:

📅 Ngày: Thứ 5, 1 tháng 5, 2025
⏰ Giờ: 14:00 - 14:30
🎥 Hình thức: Video call (Zoom)

Link tham gia: [Zoom Link]

Vui lòng chuẩn bị:
- Hộ chiếu (nếu có)
- Giấy tờ liên quan
- Danh sách câu hỏi

Nếu không thể tham gia, vui lòng thông báo sớm.

Hotline: 070.888.xxxx

Trân trọng,
[Staff Name]
AndyVisa
```

**Database Update:**
```typescript
// Status changes to: 'scheduled'

interface ScheduledConsultation {
  consultationId: UUID;
  scheduledDate: Date;
  scheduledTime: string; // "14:00"
  duration: number; // minutes
  meetingType: 'phone' | 'zalo' | 'video';
  meetingLink?: string;
  reminderSent: boolean;
  consultationNotes?: string;
}
```

---

### STAGE 8: DOCUMENT COLLECTION

**During/After Consultation, Staff Provides Checklist:**

**Customer Receives:**
1. Email with document checklist PDF
2. Google Drive folder link (shared)
3. Chat message with instructions

**Document Checklist for Visa Mỹ:**
```
□ Hộ chiếu (passport)
  - Valid for at least 6 months
  - All pages clear copy

□ Ảnh 4x6cm
  - 2-4 photos
  - White background
  - Recent (within 6 months)

□ Giấy khai sinh
  - Original + photocopy
  - Notarized

□ Bằng cấp/Chứng chỉ
  - High school diploma
  - College degree (if applicable)

□ Giấy tờ tài chính
  - Bank statement (last 6 months)
  - Income letter from employer
  - Tax return (if self-employed)

□ Biểu mẫu / Forms
  - Form DS-160 (filled online)
  - Form I-134 (if applicable)

□ Tài liệu hôn nhân
  - Marriage certificate (if married)
  - Divorce decree (if applicable)

□ Giấy tờ khác
  - Police clearance
  - Medical examination results (if required)
```

**Customer Portal - Upload Documents:**

```
Consultation: Nguyễn Văn A - Visa Mỹ

📋 Danh sách tài liệu:

[✅] Hộ chiếu
     Uploaded: 2025-05-03 10:15
     Status: Approved ✓

[❌] Ảnh 4x6cm (MISSING)
     Notes: "Ảnh chưa đủ chất lượng"
     [Re-upload]

[⏳] Giấy khai sinh
     Uploaded: 2025-05-02 15:30
     Status: Pending review

[❌] Bằng cấp
     Not uploaded
     [Upload Now]

Progress: 3/10 documents
Status: ⏳ Awaiting customer documents

[Send message to staff]
```

**Document Upload Flow (Frontend):**
```typescript
// POST /api/documents/upload
const uploadDocument = async (consultationId, documentType, file) => {
  // 1. Validate file
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
  
  if (file.size > maxSize) {
    throw new Error("File quá lớn (max 10MB)");
  }
  
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Định dạng file không hợp lệ");
  }
  
  // 2. Upload to Supabase Storage
  const fileName = `${consultationId}/${documentType}/${Date.now()}_${file.name}`;
  const { data, error } = await supabase.storage
    .from('consultation-documents')
    .upload(fileName, file);
  
  // 3. Create document record
  await supabase
    .from('documents')
    .insert({
      id: generateUUID(),
      consultation_id: consultationId,
      document_type: documentType,
      file_name: file.name,
      file_path: data.path,
      file_size: file.size,
      status: 'pending_review', // pending_review | approved | rejected | reupload_required
      uploaded_at: new Date(),
      reviewed_by: null,
      review_notes: null
    });
  
  // 4. Notify staff
  await publishRealtime('document_uploaded', {
    consultationId,
    documentType,
    status: 'pending'
  });
  
  return {
    status: 'success',
    message: 'Tài liệu đã được tải lên thành công'
  };
};
```

**Staff Review Documents:**

```
Admin Panel - Document Management

Consultation: Nguyễn Văn A (0909888888)
Visa Type: Visa Mỹ
Status: processing

┌─────────────────────────────────┐
│ Document Review Queue           │
├─────────────────────────────────┤
│                                 │
│ Hộ chiếu (Passport)            │
│ Submitted: 2025-05-03 10:15    │
│ [View/Download] [Approve] [X]  │
│                                 │
│ Ảnh 4x6cm                       │
│ ❌ Quality issue detected       │
│ [View] [Reject] [Request again]│
│ Staff note: "Ảnh bị mờ, chụp lại"
│                                 │
│ Giấy khai sinh                  │
│ Submitted: 2025-05-02 15:30    │
│ [View] [Approve] [Reject]      │
│                                 │
└─────────────────────────────────┘
```

**Database:**
```typescript
interface Document {
  id: UUID;
  consultationId: UUID;
  documentType: string; // 'passport' | 'photos' | 'birth_certificate'...
  fileName: string;
  filePath: string; // storage path
  fileSize: number;
  mimeType: string;
  status: 'pending_review' | 'approved' | 'rejected' | 'reupload_required';
  uploadedAt: Date;
  reviewedBy?: string; // staff ID
  reviewedAt?: Date;
  reviewNotes?: string; // feedback for customer
}
```

---

### STAGE 9: PAYMENT & CONTRACT

**When all documents approved, staff triggers payment stage:**

```
Consultation Status: PAYMENT PENDING

Service: Visa Mỹ (B1/B2)
Package: Premium (includes embassy interview coaching)
Price: 4,999,000 VND

Services included:
✅ Document preparation & review
✅ Application form filling
✅ Interview coaching
✅ 24/7 support
✅ 1-year visa validity guarantee

Payment Methods:
○ Bank transfer
● Credit card (Visa/Mastercard/JCB)
○ Cash at office

[Proceed to Payment]
```

**Payment Integration (e.g., Stripe/Paypal/Momo):**
```typescript
// POST /api/payments/create
const createPayment = async (consultationId, amount) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'vnd',
          product_data: {
            name: 'Visa Mỹ - Premium Package',
            description: 'Dịch vụ tư vấn và xin visa Mỹ',
            metadata: { consultationId }
          },
          unit_amount: amount * 100 // Stripe uses cents
        },
        quantity: 1
      }
    ],
    mode: 'payment',
    success_url: `${domainUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${domainUrl}/payment-cancelled`
  });
  
  // Save payment record
  await supabase
    .from('payments')
    .insert({
      id: generateUUID(),
      consultation_id: consultationId,
      amount: amount,
      currency: 'VND',
      payment_method: 'stripe',
      stripe_session_id: session.id,
      status: 'pending',
      created_at: new Date()
    });
  
  return { sessionId: session.id, paymentUrl: session.url };
};
```

**Payment Webhook (when payment confirmed):**
```typescript
// Handle Stripe webhook
export const handleStripeWebhook = async (req, res) => {
  const event = req.body;
  
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const consultationId = session.metadata.consultationId;
    
    // Update payment status
    await supabase
      .from('payments')
      .update({
        status: 'completed',
        stripe_payment_intent: session.payment_intent,
        completed_at: new Date()
      })
      .eq('stripe_session_id', session.id);
    
    // Update consultation status
    await supabase
      .from('consultations')
      .update({
        status: 'processing',
        payment_received: true,
        payment_received_at: new Date()
      })
      .eq('id', consultationId);
    
    // Generate invoice
    const invoice = await generateInvoice(consultationId);
    
    // Send confirmation email
    await sendEmail({
      to: session.customer_email,
      subject: 'Thanh toán thành công - Hóa đơn #' + invoice.number,
      template: 'payment_confirmation',
      attachments: [
        { filename: 'Invoice.pdf', content: invoice.pdf }
      ]
    });
    
    // Send notification to staff
    await sendAdminNotification({
      type: 'payment_received',
      consultationId: consultationId,
      amount: session.amount_total / 100
    });
  }
};
```

**Customer Sees:**
- ✅ Payment confirmed email
- ✅ Invoice PDF
- ✅ Dashboard: Status changes to "Processing"

**Staff Sees:**
- ✅ Payment notification
- ✅ Can now proceed with visa application

---

### STAGE 10: VISA APPLICATION SUBMISSION

**Staff Prepares Full Dossier:**

```
Admin: Application Submission

Consultation: Nguyễn Văn A
Status: PROCESSING
Documents Status: ✅ All approved

┌─────────────────────────────────────────┐
│ Visa Application Checklist               │
├─────────────────────────────────────────┤
│ ✅ Original documents verified          │
│ ✅ Forms DS-160 submitted               │
│ ✅ Photos confirmed                     │
│ ✅ Payment received                     │
│ ✅ Contract signed                      │
│                                         │
│ Ready to submit: YES                    │
│                                         │
│ Embassy: U.S. Embassy Hanoi             │
│ Application Category: B1/B2             │
│ Interview Date: [To be scheduled]      │
│                                         │
│ [Submit Application to Embassy]         │
│ [Print Cover Letter]                    │
│ [Schedule Interview]                    │
│ [Send Instructions to Customer]         │
└─────────────────────────────────────────┘
```

**When submitted:**
```typescript
// PATCH /api/consultations/[id]/submit
const submitApplication = async (consultationId) => {
  const application = {
    embassySubmissionDate: new Date(),
    embassyApplicationNumber: generateAppNumber(),
    embassyName: 'U.S. Embassy Hanoi',
    estimatedInterviewDate: calculateInterviewDate(), // ~1-2 weeks
    status: 'submitted'
  };
  
  // Update consultation
  await supabase
    .from('consultations')
    .update({
      status: 'processing',
      application_submitted_at: application.embassySubmissionDate,
      embassy_name: application.embassyName,
      application_number: application.embassyApplicationNumber,
      estimated_interview_date: application.estimatedInterviewDate
    })
    .eq('id', consultationId);
  
  // Create timeline entry
  await supabase
    .from('application_timeline')
    .insert({
      consultation_id: consultationId,
      event: 'submitted_to_embassy',
      description: `Hồ sơ được nộp lên ${application.embassyName}`,
      event_date: new Date(),
      details: {
        applicationNumber: application.embassyApplicationNumber
      }
    });
  
  // Send email to customer
  await sendEmail({
    to: customer.email,
    subject: 'Hồ sơ visa của bạn đã được nộp lên đại sứ quán',
    template: 'application_submitted',
    data: {
      applicationNumber: application.embassyApplicationNumber,
      embassyName: application.embassyName,
      nextSteps: 'Chờ liên hệ từ đại sứ quán để xếp lịch phỏng vấn'
    }
  });
  
  // Send SMS
  await sendSMS(customer.phone, `Hồ sơ visa của bạn đã được nộp. Mã ứng dụng: ${application.embassyApplicationNumber}`);
  
  // Broadcast real-time update
  await publishRealtime('consultation_updated', {
    consultationId,
    status: 'submitted',
    applicationNumber: application.embassyApplicationNumber
  });
};
```

**Customer Receives:**
- ✅ Email with application number & next steps
- ✅ SMS confirmation
- ✅ Dashboard shows: "Hồ sơ đang chú ý tại Đại sứ quán"

---

### STAGE 11: INTERVIEW SCHEDULING & TRACKING

**Customer Portal - Real-time Tracking:**

```
Application Timeline

─────────────────────────────────────────────

✅ Yêu cầu tư vấn
   📅 2025-05-01 10:15
   Visa Mỹ (B1/B2)

✅ Tư vấn đã thực hiện
   📅 2025-05-05 14:00
   Video call với [Staff Name]

✅ Hồ sơ hoàn chỉnh
   📅 2025-05-10
   Tất cả tài liệu được phê duyệt

✅ Thanh toán hoàn tất
   📅 2025-05-12
   Số tiền: 4,999,000 VND

✅ Nộp lên Đại sứ quán
   📅 2025-05-15 09:00
   Mã ứng dụng: UE-2025-12345
   Đại sứ quán: U.S. Embassy Hanoi

⏳ Chờ lịch phỏng vấn
   📅 Dự kiến: 2025-06-01 ± 5 ngày
   Status: Chờ Đại sứ quán liên hệ

────────────────────────────────────────────
```

**When embassy calls for interview:**
```typescript
// Staff/Customer calls in: Embassy scheduled interview
// POST /api/consultations/[id]/schedule-interview

const scheduleInterview = async (consultationId, interviewDetails) => {
  await supabase
    .from('application_timeline')
    .insert({
      consultation_id: consultationId,
      event: 'interview_scheduled',
      event_date: interviewDetails.interviewDate,
      details: {
        time: interviewDetails.time,
        location: interviewDetails.location,
        instructions: interviewDetails.instructions
      }
    });
  
  // Send interview prep email
  await sendEmail({
    to: customer.email,
    template: 'interview_scheduled',
    data: {
      interviewDate: interviewDetails.interviewDate,
      time: interviewDetails.time,
      location: interviewDetails.location,
      tips: [
        '• Mang theo hộ chiếu + bản ghi danh',
        '• Đến sớm 15-20 phút',
        '• Trang phục chính thức',
        '• Mang theo tài liệu hỗ trợ'
      ]
    }
  });
  
  // Send reminder SMS
  const daysBefore = 7;
  // Schedule SMS for 7 days before interview
};
```

---

### STAGE 12: FINAL DELIVERY

**Interview Result:**

**Case 1: APPROVED ✅**
```
Department of State

Dear Mr. Nguyễn Văn A,

Your passport has been returned with your visa.

Visa Number: 0123456789
Classification: B1/B2
Valid: 2025-05-21 to 2030-05-20
```

**Customer is notified:**
```typescript
// When passport arrives at company office
await supabase
  .from('application_timeline')
  .insert({
    event: 'visa_approved',
    description: 'Visa được phê duyệt từ đại sứ quán',
    event_date: new Date()
  });

// Send notification
await sendEmail({
  template: 'visa_approved',
  data: {
    visaDetails: approvalData
  }
});

// Update consultation status
await supabase
  .from('consultations')
  .update({ status: 'completed' })
  .eq('id', consultationId);
```

**Customer Portal:**
```
🎉 VISA APPROVED!

Your U.S. Visa has been approved!

Visa Details:
├─ Visa Number: 0123456789
├─ Type: B1/B2 (Business/Tourist)
├─ Valid: May 21, 2025 - May 20, 2030
└─ Multiple entries: Yes

Next Steps:
1. Liên hệ AndyVisa để nhận hộ chiếu
2. Office Hours: 08:00 - 18:00 (Mon-Sun)
3. Address: [Office address]
4. Phone: 070.888.xxxx

[Schedule Pickup] [Download Visa Letter]
```

**Case 2: DENIED ❌ or INTERVIEW REQUIRED**
```
Embassy requests additional documents or reschedules interview.

Staff contacts customer → Provides additional docs → Resubmits
```

---

### STAGE 13: FEEDBACK & CLOSURE

**After successful visa delivery:**

**Customer Gets:**
1. **Feedback Survey**
   ```
   Please rate your experience:
   
   □ Service quality: ⭐⭐⭐⭐⭐
   □ Staff professionalism: ⭐⭐⭐⭐⭐
   □ Communication: ⭐⭐⭐⭐⭐
   □ Value for money: ⭐⭐⭐⭐⭐
   
   [Write review]
   [Submit]
   ```

2. **Refund/Guarantee Option**
   - If visa is denied (per contract terms), refund up to 70%
   - Staff handles refund processing

3. **Archive & Secure Storage**
   ```
   Your documents will be stored securely for 3 years.
   You can request copies anytime.
   ```

**Staff Marks as Completed:**
```
[Mark as Completed]
├─ Consultation status → 'completed'
├─ Archive all documents
├─ Send follow-up survey
└─ Store for future reference
```

---

## 📊 DATABASE SCHEMA SUMMARY

### Key Tables

**consultations**
```
id (UUID)
full_name (VARCHAR)
phone_number (VARCHAR)
email (VARCHAR)
visa_type (VARCHAR)
message (TEXT)
status (ENUM) - new | contacted | scheduled | processing | completed
assigned_staff (UUID/FK to staff)
source (ENUM) - form | chat | phone
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
payment_received (BOOLEAN)
application_number (VARCHAR)
estimated_interview_date (DATE)
```

**documents**
```
id (UUID)
consultation_id (UUID/FK)
document_type (VARCHAR)
file_path (VARCHAR)
status (ENUM) - pending_review | approved | rejected
reviewed_at (TIMESTAMP)
reviewed_by (UUID/FK to staff)
```

**payments**
```
id (UUID)
consultation_id (UUID/FK)
amount (DECIMAL)
currency (VARCHAR)
status (ENUM) - pending | completed | failed
payment_method (VARCHAR)
stripe_session_id (VARCHAR)
created_at (TIMESTAMP)
completed_at (TIMESTAMP)
```

**application_timeline**
```
id (UUID)
consultation_id (UUID/FK)
event (VARCHAR) - submitted_to_embassy | interview_scheduled | visa_approved | etc
description (TEXT)
event_date (TIMESTAMP)
details (JSONB)
created_at (TIMESTAMP)
```

**conversations (Zalo Chat)**
```
id (UUID)
user_id (VARCHAR)
user_name (VARCHAR)
status (ENUM) - active | closed
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

**chat_messages**
```
id (UUID)
conversation_id (UUID/FK)
sender_type (ENUM) - user | bot | support
message (TEXT)
created_at (TIMESTAMP)
```

---

## 📧 EMAIL NOTIFICATIONS

| Trigger | Recipient | Subject |
|---------|-----------|---------|
| Form submitted | Customer + Staff | Consultation confirmation + Notification |
| Document rejected | Customer + Staff | Document feedback + Reupload request |
| Payment received | Customer + Staff | Invoice + CTA to submit docs |
| Application submitted | Customer + Staff | Confirmation + Application # |
| Interview scheduled | Customer + Staff | Interview details + Prep tips |
| Visa approved | Customer + Staff | Congratulations + Pickup info |
| Visa denied | Customer + Staff | Result + Next steps/refund |

---

## 🔔 REAL-TIME NOTIFICATIONS

**Using Supabase Realtime or WebSocket:**
- New consultation arrives
- Document uploaded/reviewed
- Status changes
- Interview scheduled
- Visa result

---

**Document Status:** COMPLETE ✅

