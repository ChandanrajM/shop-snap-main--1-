import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase/client";
import { Loader2, QrCode } from "lucide-react";

/**
 * /scan/:code route – resolves a QR code to a shop and redirects.
 * No login required. Fast lookup via qr_codes table.
 */
const ScanRedirect = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) { setError("Invalid QR code"); return; }

    const resolve = async () => {
      // Look up QR code → shop_id
      const { data, error: dbErr } = await supabase
        .from("qr_codes")
        .select("id, shop_id, is_active")
        .eq("code", code)
        .maybeSingle();

      if (dbErr || !data) {
        setError("This QR code is not recognized.");
        return;
      }

      if (!data.is_active) {
        setError("This QR code is no longer active.");
        return;
      }

      // Increment scan count (fire-and-forget)
      supabase.rpc("increment_scan_count", { qr_id: data.id }).then();

      // Redirect to the shop storefront
      navigate(`/shop/${data.shop_id}`, { replace: true });
    };

    resolve();
  }, [code, navigate]);

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
            <QrCode className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-lg font-bold text-foreground">QR Code Error</h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="text-primary font-medium text-sm hover:underline"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-3">
        <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
        <p className="text-muted-foreground text-sm">Opening shop...</p>
      </div>
    </div>
  );
};

export default ScanRedirect;
