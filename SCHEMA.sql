-- ============================================================
-- AndyVisa Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- 1. Profiles (extends auth.users with role)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer', 'staff', 'manager', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on auth.users insert
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- 2. Orders
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT UNIQUE NOT NULL,

  -- Visa info
  visa_slug TEXT NOT NULL,
  visa_type_id TEXT NOT NULL,
  visa_type_name TEXT NOT NULL,
  country TEXT NOT NULL,

  -- Customer info (anon-friendly, no auth required)
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  passport_number TEXT,
  travel_date DATE,
  notes TEXT,

  -- Pricing (set by staff after review)
  quoted_price BIGINT,         -- in VND
  quoted_note TEXT,            -- staff note on pricing
  missing_docs TEXT[],         -- list of missing document names

  -- Status flow: new → reviewing → quoted → paid → processing → submitted → approved/rejected
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewing', 'quoted', 'paid', 'processing', 'submitted', 'approved', 'rejected', 'cancelled')),

  -- Auth (optional — for logged-in customers)
  user_id UUID REFERENCES profiles(id),

  -- Payment
  payment_method TEXT CHECK (payment_method IN ('vnpay', 'momo', 'bank_transfer')),
  payment_ref TEXT,
  paid_at TIMESTAMPTZ,

  -- Staff assigned
  assigned_to UUID REFERENCES profiles(id),

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-generate short order code (e.g. "AV-X4K8P2")
CREATE OR REPLACE FUNCTION generate_order_code()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code TEXT := 'AV-';
  i INT;
BEGIN
  FOR i IN 1..6 LOOP
    code := code || substr(chars, floor(random() * length(chars) + 1)::INT, 1);
  END LOOP;
  NEW.order_code := code;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER set_order_code
  BEFORE INSERT ON orders
  FOR EACH ROW
  WHEN (NEW.order_code IS NULL OR NEW.order_code = '')
  EXECUTE FUNCTION generate_order_code();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 3. Order Documents
CREATE TABLE IF NOT EXISTS order_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  category TEXT NOT NULL,       -- e.g. "passport", "photo", "financial"
  category_label TEXT,          -- display name, e.g. "Hộ chiếu"
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,      -- Supabase Storage path
  file_size BIGINT,
  mime_type TEXT,
  -- Staff review of individual documents
  status TEXT DEFAULT 'pending'
    CHECK (status IN ('pending', 'ok', 'missing', 'expired', 'invalid')),
  staff_note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Order Status History (full audit trail)
CREATE TABLE IF NOT EXISTS order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  note TEXT,
  changed_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_status_history ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own
CREATE POLICY "profiles_self" ON profiles
  FOR ALL USING (auth.uid() = id);

-- Staff/admin/manager can read all profiles
CREATE POLICY "profiles_staff_read" ON profiles
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('staff', 'manager', 'admin'))
  );

-- Orders: anon can insert (create order without login)
CREATE POLICY "orders_insert_anon" ON orders
  FOR INSERT WITH CHECK (true);

-- Customers can view their own orders by email (using order_code + email match via function)
CREATE POLICY "orders_select_by_user" ON orders
  FOR SELECT USING (
    user_id = auth.uid()
    OR auth.uid() IS NULL  -- allow service role
  );

-- Staff/manager/admin can see all orders
CREATE POLICY "orders_staff_all" ON orders
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('staff', 'manager', 'admin'))
  );

-- Order documents: same pattern
CREATE POLICY "order_docs_insert_anon" ON order_documents
  FOR INSERT WITH CHECK (true);

CREATE POLICY "order_docs_staff_all" ON order_documents
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('staff', 'manager', 'admin'))
  );

CREATE POLICY "order_status_history_staff_all" ON order_status_history
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role IN ('staff', 'manager', 'admin'))
  );

CREATE POLICY "order_status_history_insert_anon" ON order_status_history
  FOR INSERT WITH CHECK (true);

-- ============================================================
-- STORAGE BUCKET
-- ============================================================
-- Run in Supabase Dashboard → Storage → Create bucket "order-documents"
-- Settings: Private bucket (not public)
-- Then add these policies:

-- INSERT policy: anyone can upload (will be path-restricted in app)
-- SELECT policy: authenticated staff/manager/admin only

-- ============================================================
-- SEED: Create first admin user
-- After running schema, go to Supabase Auth → Add User, then:
-- UPDATE profiles SET role = 'admin' WHERE id = '<user-id>';
-- ============================================================
