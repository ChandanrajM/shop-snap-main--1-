import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface CartItem {
  id: string;
  product_id: string;
  shop_id: string;
  quantity: number;
  product?: {
    name: string;
    price: number;
    image_url: string | null;
    stock: number;
  };
  shop?: {
    name: string;
  };
}

interface CartContextType {
  items: CartItem[];
  count: number;
  total: number;
  loading: boolean;
  addToCart: (productId: string, shopId: string) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setItems([]); return; }
    setLoading(true);
    const { data } = await supabase
      .from("cart_items")
      .select("id, product_id, shop_id, quantity, products(name, price, image_url, stock), shops(name)")
      .eq("user_id", user.id);
    if (data) {
      setItems(data.map((d: any) => ({
        id: d.id,
        product_id: d.product_id,
        shop_id: d.shop_id,
        quantity: d.quantity,
        product: d.products,
        shop: d.shops,
      })));
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (productId: string, shopId: string) => {
    if (!user) { toast.error("Sign in to add to cart"); return; }
    
    // Quick local check if we already have it in state
    const existing = items.find(i => i.product_id === productId);
    
    // We need to know the max stock. If not locally cached via existing.product.stock, we query it.
    let maxStock = existing?.product?.stock;
    if (typeof maxStock !== 'number') {
      const { data: pData } = await supabase.from("products").select("stock").eq("id", productId).single();
      maxStock = pData?.stock || 0;
    }

    if (maxStock <= 0 || (existing && existing.quantity >= maxStock)) {
      toast.error("Maximum stock level reached!");
      return;
    }

    if (existing) {
      await updateQuantity(existing.id, existing.quantity + 1, maxStock);
      return;
    }
    const { error } = await supabase.from("cart_items").insert({
      user_id: user.id,
      product_id: productId,
      shop_id: shopId,
      quantity: 1,
    });
    if (error) toast.error(error.message);
    else { toast.success("Added to cart"); fetchCart(); }
  };

  const removeFromCart = async (itemId: string) => {
    const { error } = await supabase.from("cart_items").delete().eq("id", itemId);
    if (error) toast.error(error.message);
    else fetchCart();
  };

  const updateQuantity = async (itemId: string, quantity: number, maxStockOverride?: number) => {
    if (quantity <= 0) { await removeFromCart(itemId); return; }
    
    const item = items.find(i => i.id === itemId);
    const maxStock = maxStockOverride ?? item?.product?.stock ?? 999;
    
    if (quantity > maxStock) {
      toast.error("Maximum stock level reached!");
      return;
    }

    const { error } = await supabase.from("cart_items").update({ quantity }).eq("id", itemId);
    if (error) toast.error(error.message);
    else fetchCart();
  };

  const clearCart = async () => {
    if (!user) return;
    await supabase.from("cart_items").delete().eq("user_id", user.id);
    setItems([]);
  };

  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, total, loading, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
