// @ts-ignore
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { productName, description, category } = await req.json();
    if (!productName) {
      return new Response(JSON.stringify({ error: "productName is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // --- AI Image Generation Placeholder ---
    // Previously used Lovable AI gateway (LOVABLE_API_KEY + https://ai.gateway.lovable.dev/v1/chat/completions).
    // Replace the section below with your own image-generation provider (e.g. OpenAI DALL-E, Stability AI, etc.).
    //
    // Required env var: IMAGE_GEN_API_KEY  (set via `supabase secrets set IMAGE_GEN_API_KEY=<your-key>`)
    //
    // const IMAGE_GEN_API_KEY = Deno.env.get("IMAGE_GEN_API_KEY");
    // if (!IMAGE_GEN_API_KEY) throw new Error("IMAGE_GEN_API_KEY not configured");
    //
    // const prompt = `Generate a clean, professional product photo of "${productName}"...`;
    // const response = await fetch("<YOUR_IMAGE_GEN_ENDPOINT>", { ... });

    // Placeholder: return a generated placeholder image URL so the app doesn't crash
    const placeholderUrl = `https://placehold.co/600x400/e2e8f0/475569?text=${encodeURIComponent(productName)}`;

    return new Response(JSON.stringify({ image_url: placeholderUrl }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-product-image error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
