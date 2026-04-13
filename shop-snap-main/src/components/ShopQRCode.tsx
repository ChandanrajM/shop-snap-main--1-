import { QRCodeSVG } from "qrcode.react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

interface ShopQRCodeProps {
  shopId: string;
  shopName: string;
  size?: number;
}

const ShopQRCode = ({ shopId, shopName, size = 180 }: ShopQRCodeProps) => {
  const qrRef = useRef<HTMLDivElement>(null);
  const [qrCodeStr, setQrCodeStr] = useState<string | null>(null);

  useEffect(() => {
    const fetchQR = async () => {
      const { data } = await supabase
        .from("qr_codes")
        .select("code")
        .eq("shop_id", shopId)
        .maybeSingle();
      if (data) setQrCodeStr(data.code);
    };
    fetchQR();
  }, [shopId]);

  const shopUrl = qrCodeStr ? `${window.location.origin}/scan/${qrCodeStr}` : "";

  const downloadQR = () => {
    const svg = qrRef.current?.querySelector("svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    canvas.width = size * 2;
    canvas.height = size * 2;
    img.onload = () => {
      ctx?.drawImage(img, 0, 0, size * 2, size * 2);
      const link = document.createElement("a");
      link.download = `${shopName.replace(/\s+/g, "-")}-QR.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="flex flex-col items-center gap-3 p-4 rounded-lg border border-border bg-card">
      <p className="text-sm font-medium text-card-foreground">Shop QR Code</p>
      <div ref={qrRef} className="bg-white p-3 rounded-lg min-h-[180px] min-w-[180px] flex items-center justify-center">
        {qrCodeStr ? (
          <QRCodeSVG value={shopUrl} size={size} level="H" includeMargin />
        ) : (
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        )}
      </div>
      <p className="text-xs text-muted-foreground text-center break-all max-w-[200px]">{shopUrl}</p>
      <Button size="sm" variant="outline" className="gap-1.5" onClick={downloadQR}>
        <Download className="w-3.5 h-3.5" /> Download QR
      </Button>
    </div>
  );
};

export default ShopQRCode;
