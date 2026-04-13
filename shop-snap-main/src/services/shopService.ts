import { supabase } from "@/lib/supabase/client";

export const shopService = {
  // Fetch a single shop by ID
  getShopById: async (id: string) => {
    const { data, error } = await supabase
      .from("shops")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  // Fetch shops owned by a specific user
  getShopsByOwner: async (ownerId: string) => {
    const { data, error } = await supabase
      .from("shops")
      .select("id, name, category, status, is_online, image_url, address")
      .eq("owner_id", ownerId);
    if (error) throw error;
    return data;
  },

  // Fetch all pending shops (for admin)
  getPendingShops: async () => {
    const { data, error } = await supabase
      .from("shops")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  // Fetch all approved shops (for admin overview, if needed)
  getApprovedShops: async () => {
    const { data, error } = await supabase
      .from("shops")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  // Fetch ALL shops (Specifically formatted for Admin Panel)
  getAllShops: async () => {
    const { data, error } = await supabase
      .from("shops")
      .select("id, name, owner_name, category, phone, gst_number, address, status, created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  // Update shop status
  updateShopStatus: async (shopId: string, status: string) => {
    const { data, error } = await supabase
      .from("shops")
      .update({ status })
      .eq("id", shopId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Fetch online active shops (for customers)
  getOnlineShops: async () => {
    const { data, error } = await supabase
      .from("shops")
      .select("*")
      .eq("status", "approved")
      .eq("is_online", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  // Create a new shop
  createShop: async (payload: any) => {
    const { data, error } = await supabase
      .from("shops")
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Update an existing shop
  updateShop: async (id: string, payload: any) => {
    const { data, error } = await supabase
      .from("shops")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
