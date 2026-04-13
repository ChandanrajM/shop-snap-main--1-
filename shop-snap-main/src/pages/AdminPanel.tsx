import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, Clock, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase/client";
import { shopService } from "@/services/shopService";
import { toast } from "sonner";

interface ShopRow {
  id: string;
  name: string;
  owner_name: string;
  category: string;
  phone: string;
  gst_number: string | null;
  address: string;
  status: string;
  created_at: string;
}

const AdminPanel = () => {
  const { isAdmin, loading: authLoading } = useAuth();
  const [shops, setShops] = useState<ShopRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchShops = async () => {
    try {
      const data = await shopService.getAllShops();
      if (data) setShops(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!authLoading && isAdmin) fetchShops();
  }, [authLoading, isAdmin]);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel("admin-shops")
      .on("postgres_changes", { event: "*", schema: "public", table: "shops" }, () => {
        fetchShops();
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const updateStatus = async (shopId: string, status: string) => {
    try {
      await shopService.updateShopStatus(shopId, status);
      toast.success(`Shop ${status}`);
    } catch (e: any) {
      toast.error(e.message || "Failed to update status");
    }
  };

  if (authLoading) return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <p className="text-destructive font-semibold">Access Denied</p>
          <p className="text-muted-foreground text-sm">You need admin privileges to access this panel.</p>
          <Link to="/"><Button variant="outline" size="sm">Go Home</Button></Link>
        </div>
      </div>
    );
  }

  const pending = shops.filter((s) => s.status === "pending");
  const others = shops.filter((s) => s.status !== "pending");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </Link>
          <h1 className="text-lg font-bold text-foreground">Admin Panel</h1>
          <Badge variant="secondary" className="ml-auto">{pending.length} pending</Badge>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-4 space-y-6">
        {/* Pending */}
        <section>
          <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-warning" /> Pending Approval ({pending.length})
          </h2>
          {pending.length === 0 && <p className="text-muted-foreground text-sm">No pending shops</p>}
          <div className="space-y-3">
            {pending.map((shop) => (
              <div key={shop.id} className="p-4 rounded-lg border border-border bg-card space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-card-foreground">{shop.name}</h3>
                    <p className="text-sm text-muted-foreground">by {shop.owner_name} • {shop.category}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">Pending</Badge>
                </div>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <p>📞 {shop.phone}</p>
                  {shop.gst_number && <p>GST: {shop.gst_number}</p>}
                  <p>📍 {shop.address}</p>
                </div>
                <div className="flex gap-2 pt-1">
                  <Button size="sm" className="bg-success text-success-foreground flex-1" onClick={() => updateStatus(shop.id, "approved")}>
                    <CheckCircle className="w-3.5 h-3.5 mr-1" /> Approve
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-destructive border-destructive/30" onClick={() => updateStatus(shop.id, "rejected")}>
                    <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All shops */}
        <section>
          <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Store className="w-4 h-4" /> All Shops ({others.length})
          </h2>
          <div className="space-y-2">
            {others.map((shop) => (
              <div key={shop.id} className="p-3 rounded-lg border border-border bg-card flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-card-foreground text-sm">{shop.name}</h3>
                  <p className="text-xs text-muted-foreground">{shop.category} • {shop.owner_name}</p>
                </div>
                <Badge className={shop.status === "approved" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"} >
                  {shop.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminPanel;
