'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, FileText, ChevronDown, ChevronUp, AlertCircle, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { VisaDetail, VisaType } from '@/lib/visaData';

interface UploadedFile {
  file: File;
  preview?: string;
  uploading: boolean;
  done: boolean;
  error?: string;
  path?: string;
}

interface FilesByCategory {
  [category: string]: UploadedFile[];
}

type Step = 1 | 2 | 3;

export default function ApplyForm({ visa }: { visa: VisaDetail }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Step 1 fields
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    passport_number: '',
    travel_date: '',
    notes: '',
    visa_type_id: visa.visaTypes[0]?.id || '',
  });

  // Step 2 — files per category
  const [filesByCategory, setFilesByCategory] = useState<FilesByCategory>({});
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(visa.documents.map((g) => [slugify(g.title), true]))
  );

  const selectedVisaType = visa.visaTypes.find((vt) => vt.id === form.visa_type_id) as VisaType;

  function slugify(str: string) {
    return str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function toggleCategory(key: string) {
    setOpenCategories((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function addFiles(category: string, files: FileList | null) {
    if (!files) return;
    const newFiles: UploadedFile[] = Array.from(files).map((file) => ({
      file,
      uploading: false,
      done: false,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }));
    setFilesByCategory((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), ...newFiles],
    }));
  }

  function removeFile(category: string, index: number) {
    setFilesByCategory((prev) => {
      const arr = [...(prev[category] || [])];
      if (arr[index]?.preview) URL.revokeObjectURL(arr[index].preview!);
      arr.splice(index, 1);
      return { ...prev, [category]: arr };
    });
  }

  function validateStep1() {
    if (!form.customer_name.trim()) return 'Vui lòng nhập họ tên';
    if (!form.customer_email.trim() || !/\S+@\S+\.\S+/.test(form.customer_email)) return 'Email không hợp lệ';
    if (!form.customer_phone.trim() || form.customer_phone.length < 9) return 'Số điện thoại không hợp lệ';
    return '';
  }

  function countTotalFiles() {
    return Object.values(filesByCategory).reduce((sum, arr) => sum + arr.length, 0);
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError('');

    try {
      // 1. Create order
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visa_slug: visa.slug,
          visa_type_id: form.visa_type_id,
          visa_type_name: selectedVisaType?.name || visa.visaTypes[0].name,
          country: visa.country,
          customer_name: form.customer_name,
          customer_email: form.customer_email,
          customer_phone: form.customer_phone,
          passport_number: form.passport_number,
          travel_date: form.travel_date || null,
          notes: form.notes,
        }),
      });

      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || 'Tạo đơn thất bại');

      const orderId = orderData.order.id;

      // 2. Upload files directly to Supabase Storage
      const allUploads: Promise<void>[] = [];

      for (const [category, files] of Object.entries(filesByCategory)) {
        for (const uf of files) {
          if (!uf.file) continue;
          const upload = async () => {
            const ext = uf.file.name.split('.').pop();
            const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
            const path = `orders/${orderId}/${category}/${safeName}`;

            const { error: uploadError } = await supabase.storage
              .from('order-documents')
              .upload(path, uf.file, { contentType: uf.file.type });

            if (uploadError) throw new Error(uploadError.message);

            // Save document metadata
            await fetch(`/api/orders/${orderId}/documents`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                category,
                category_label: visa.documents.find((g) => slugify(g.title) === category)?.title || category,
                file_name: uf.file.name,
                file_path: path,
                file_size: uf.file.size,
                mime_type: uf.file.type,
              }),
            });
          };
          allUploads.push(upload());
        }
      }

      await Promise.all(allUploads);

      // 3. Redirect to success
      router.push(`/apply/success?orderId=${orderId}&code=${orderData.order.order_code}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng thử lại');
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* ── STEP 1: Personal Info ── */}
      {step === 1 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-gray-900">Thông tin cá nhân</h2>

          {/* Visa type selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Loại visa <span className="text-red-500">*</span>
            </label>
            <select
              name="visa_type_id"
              value={form.visa_type_id}
              onChange={handleFormChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
            >
              {visa.visaTypes.map((vt) => (
                <option key={vt.id} value={vt.id}>
                  {vt.name} — {vt.price}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Họ và tên <span className="text-red-500">*</span>
              </label>
              <input
                name="customer_name"
                value={form.customer_name}
                onChange={handleFormChange}
                placeholder="Nguyễn Văn A"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Số điện thoại <span className="text-red-500">*</span>
              </label>
              <input
                name="customer_phone"
                value={form.customer_phone}
                onChange={handleFormChange}
                placeholder="0912 345 678"
                type="tel"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              name="customer_email"
              value={form.customer_email}
              onChange={handleFormChange}
              placeholder="email@example.com"
              type="email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
            />
            <p className="text-xs text-gray-400 mt-1">Thông báo kết quả sẽ gửi qua email này</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Số hộ chiếu</label>
              <input
                name="passport_number"
                value={form.passport_number}
                onChange={handleFormChange}
                placeholder="B1234567"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Ngày dự định đi</label>
              <input
                name="travel_date"
                value={form.travel_date}
                onChange={handleFormChange}
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Ghi chú thêm</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleFormChange}
              rows={3}
              placeholder="Mục đích đi, yêu cầu đặc biệt..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent resize-none"
            />
          </div>

          <button
            onClick={() => {
              const err = validateStep1();
              if (err) { setError(err); return; }
              setError('');
              setStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-primary w-full py-3.5 text-base"
          >
            Tiếp theo: Upload hồ sơ →
          </button>
          {error && (
            <p className="text-red-500 text-sm flex items-center gap-1.5">
              <AlertCircle size={14} /> {error}
            </p>
          )}
        </div>
      )}

      {/* ── STEP 2: Document Upload ── */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm text-orange-800 flex gap-2">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <span>
              Upload các giấy tờ bên dưới. Có thể bổ sung sau — nhân viên sẽ liên hệ nếu thiếu.
            </span>
          </div>

          {visa.documents.map((group) => {
            const key = slugify(group.title);
            const isOpen = openCategories[key];
            const files = filesByCategory[key] || [];
            return (
              <DocumentUploadGroup
                key={key}
                groupKey={key}
                title={group.title}
                emoji={group.emoji}
                items={group.items}
                files={files}
                isOpen={isOpen}
                onToggle={() => toggleCategory(key)}
                onAddFiles={(fl) => addFiles(key, fl)}
                onRemove={(i) => removeFile(key, i)}
              />
            );
          })}

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              ← Quay lại
            </button>
            <button
              onClick={() => {
                setError('');
                setStep(3);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-[2] btn-primary py-3.5 text-base"
            >
              Xem lại và Gửi đơn →
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 3: Confirm ── */}
      {step === 3 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-gray-900">Xác nhận thông tin</h2>

          {/* Summary */}
          <div className="space-y-3">
            <SummaryRow label="Loại visa" value={selectedVisaType?.name || ''} />
            <SummaryRow label="Họ tên" value={form.customer_name} />
            <SummaryRow label="Email" value={form.customer_email} />
            <SummaryRow label="Điện thoại" value={form.customer_phone} />
            {form.passport_number && <SummaryRow label="Hộ chiếu" value={form.passport_number} />}
            {form.travel_date && <SummaryRow label="Ngày đi" value={form.travel_date} />}
            {form.notes && <SummaryRow label="Ghi chú" value={form.notes} />}
          </div>

          {/* File count */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Hồ sơ đã chọn:</p>
            {countTotalFiles() === 0 ? (
              <p className="text-sm text-gray-400">Chưa upload file nào (bạn có thể bổ sung sau)</p>
            ) : (
              <div className="space-y-1">
                {Object.entries(filesByCategory).map(([cat, files]) =>
                  files.length > 0 ? (
                    <div key={cat} className="flex justify-between text-sm">
                      <span className="text-gray-600">{visa.documents.find((g) => slugify(g.title) === cat)?.title || cat}</span>
                      <span className="font-medium text-gray-900">{files.length} file</span>
                    </div>
                  ) : null
                )}
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
            Sau khi gửi đơn, nhân viên sẽ xem xét hồ sơ và thông báo chi phí qua email{' '}
            <strong>{form.customer_email}</strong> trong vòng 24h làm việc.
          </div>

          {error && (
            <p className="text-red-500 text-sm flex items-center gap-1.5">
              <AlertCircle size={14} /> {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              disabled={submitting}
              className="flex-1 py-3.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              ← Quay lại
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-[2] btn-primary py-3.5 text-base flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Đang gửi...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Gửi đơn đăng ký
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ──

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900 text-right max-w-xs">{value}</span>
    </div>
  );
}

interface DocumentUploadGroupProps {
  groupKey?: string;
  title: string;
  emoji: string;
  items: string[];
  files: UploadedFile[];
  isOpen: boolean;
  onToggle: () => void;
  onAddFiles: (files: FileList | null) => void;
  onRemove: (index: number) => void;
}

function DocumentUploadGroup({
  groupKey: _groupKey,
  title,
  emoji,
  items,
  files,
  isOpen,
  onToggle,
  onAddFiles,
  onRemove,
}: DocumentUploadGroupProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{emoji}</span>
          <div className="text-left">
            <p className="font-semibold text-gray-900 text-sm">{title}</p>
            <p className="text-xs text-gray-400">{items.length} giấy tờ cần thiết</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {files.length > 0 && (
            <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
              {files.length} file
            </span>
          )}
          {isOpen ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 space-y-4 border-t border-gray-100">
          {/* Required docs list */}
          <div className="pt-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Cần chuẩn bị:</p>
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-brand-accent mt-0.5 flex-shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Upload zone */}
          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onAddFiles(e.dataTransfer.files); }}
            className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-brand-accent/50 hover:bg-orange-50/30 transition-all cursor-pointer"
          >
            <Upload size={24} className="text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">Kéo thả hoặc click để upload</p>
            <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG · Tối đa 10MB/file</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.heic"
              className="hidden"
              onChange={(e) => onAddFiles(e.target.files)}
            />
          </div>

          {/* Uploaded files list */}
          {files.length > 0 && (
            <div className="space-y-2">
              {files.map((uf, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
                  {uf.preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={uf.preview} alt={uf.file.name} className="w-8 h-8 rounded object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-8 h-8 bg-brand-accent/10 rounded flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-brand-accent" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{uf.file.name}</p>
                    <p className="text-xs text-gray-400">{(uf.file.size / 1024).toFixed(0)} KB</p>
                  </div>
                  <button
                    onClick={() => onRemove(i)}
                    className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
