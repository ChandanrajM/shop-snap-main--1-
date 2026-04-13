import { supabase } from "@/lib/supabase/client";

export const orderService = {
  // Get all orders for the current user
  getUserOrders: async (userId: string) => {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        shops ( name ),
        order_items ( id, product_name, quantity, price )
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get all orders for a specific shop (for shopkeeper dashboard)
  getShopOrders: async (shopId: string) => {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items ( id, product_name, quantity, price )
      `)
      .eq("shop_id", shopId)
      .order("created_at", { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Update order status
  updateOrderStatus: async (orderId: string, status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled") => {
    const { data, error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", orderId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Create order transaction
  createOrderTransaction: async (userId: string, shopId: string, shopTotal: number, itemsToInsert: any[]) => {
    // 1. Create the order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: userId,
        shop_id: shopId,
        total: shopTotal,
        status: "pending",
      })
      .select("id")
      .single();

    if (orderError) throw orderError;

    // 2. Insert mapped order items
    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert.map((item) => ({ ...item, order_id: order.id })));

    if (itemsError) throw itemsError;
    return order;
  },
};
