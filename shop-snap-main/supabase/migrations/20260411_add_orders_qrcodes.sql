-- ============================================================
-- Migration: Add orders and qr_codes tables
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- (Run AFTER setup.sql has been applied)
-- ============================================================

-- Order status enum
CREATE TYPE public.order_status AS ENUM ('pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled');

-- Orders table
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  status order_status NOT NULL DEFAULT 'pending',
  total NUMERIC NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Order items (line items for each order)
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  price NUMERIC NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- QR codes table
CREATE TABLE public.qr_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL UNIQUE,
  code TEXT NOT NULL UNIQUE DEFAULT gen_random_uuid()::TEXT,
  scan_count INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.qr_codes ENABLE ROW LEVEL SECURITY;

-- ========================
-- RLS Policies: orders
-- ========================

-- Users can view their own orders
CREATE POLICY "Users can view their own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

-- Shop owners can view orders for their shops
CREATE POLICY "Shop owners can view shop orders" ON public.orders
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.shops WHERE shops.id = orders.shop_id AND shops.owner_id = auth.uid())
  );

-- Users can create orders
CREATE POLICY "Users can create orders" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Shop owners can update order status
CREATE POLICY "Shop owners can update order status" ON public.orders
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.shops WHERE shops.id = orders.shop_id AND shops.owner_id = auth.uid())
  );

-- Admins can manage all orders
CREATE POLICY "Admins can manage all orders" ON public.orders
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- ========================
-- RLS Policies: order_items
-- ========================

-- Users can view their own order items
CREATE POLICY "Users can view their order items" ON public.order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

-- Shop owners can view order items for their shops
CREATE POLICY "Shop owners can view order items" ON public.order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders
      JOIN public.shops ON shops.id = orders.shop_id
      WHERE orders.id = order_items.order_id AND shops.owner_id = auth.uid()
    )
  );

-- Users can create order items (for their own orders)
CREATE POLICY "Users can create order items" ON public.order_items
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
  );

-- ========================
-- RLS Policies: qr_codes
-- ========================

-- Anyone can view active QR codes (needed for scanning)
CREATE POLICY "Anyone can view active QR codes" ON public.qr_codes
  FOR SELECT USING (is_active = true);

-- Shop owners can manage their QR codes
CREATE POLICY "Shop owners can manage QR codes" ON public.qr_codes
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.shops WHERE shops.id = qr_codes.shop_id AND shops.owner_id = auth.uid())
  );

-- Admins can manage all QR codes
CREATE POLICY "Admins can manage all QR codes" ON public.qr_codes
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- ========================
-- Triggers
-- ========================

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_qr_codes_updated_at BEFORE UPDATE ON public.qr_codes
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create QR code when a shop is approved
CREATE OR REPLACE FUNCTION public.auto_create_qr_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status <> 'approved') THEN
    INSERT INTO public.qr_codes (shop_id)
    VALUES (NEW.id)
    ON CONFLICT (shop_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER auto_qr_on_shop_approval
  AFTER INSERT OR UPDATE ON public.shops
  FOR EACH ROW EXECUTE FUNCTION public.auto_create_qr_code();

-- Increment scan count function (callable from client)
CREATE OR REPLACE FUNCTION public.increment_scan_count(qr_id UUID)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.qr_codes SET scan_count = scan_count + 1 WHERE id = qr_id;
$$;

-- Enable realtime
DO $$ BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.orders; EXCEPTION WHEN OTHERS THEN NULL; END $$;
DO $$ BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.qr_codes; EXCEPTION WHEN OTHERS THEN NULL; END $$;
