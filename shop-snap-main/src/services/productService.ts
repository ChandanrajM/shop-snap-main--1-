import { supabase } from "@/lib/supabase/client";

export const productService = {
  // Get all products for a specific shop
  getProductsByShop: async (shopId: string) => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("shop_id", shopId);
    if (error) throw error;
    return data;
  },

  // Get active deals globally
  getDeals: async (limit = 6) => {
    const { data, error } = await supabase
      .from("products")
      .select("*, shops!inner(name, status)")
      .eq("is_deal", true)
      .eq("shops.status", "approved")
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Get trending products globally
  getTrending: async (limit = 6) => {
    const { data, error } = await supabase
      .from("products")
      .select("*, shops!inner(name, status)")
      .eq("is_trending", true)
      .eq("shops.status", "approved")
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Get all products globally
  getAllProducts: async (limit = 20) => {
    const { data, error } = await supabase
      .from("products")
      .select("*, shops!inner(name, status)")
      .eq("shops.status", "approved")
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Generate an AI image via edge function
  generateAIImage: async (productName: string, description?: string, category?: string) => {
    const { data, error } = await supabase.functions.invoke("generate-product-image", {
      body: { productName, description, category },
    });
    if (error) throw error;
    return data?.image_url;
  },

  // Create product
  createProduct: async (payload: any) => {
    const { data, error } = await supabase
      .from("products")
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Update product
  updateProduct: async (id: string, payload: any) => {
    const { data, error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Delete product
  deleteProduct: async (id: string) => {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);
    if (error) throw error;
    return true;
  },
};
