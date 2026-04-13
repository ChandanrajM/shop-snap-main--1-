import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Store, Plus, Shield, LogOut, ChevronRight, Settings, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { shopService } from "@/services/shopService";

interface Shop {
  id: string;
  name: string;
  category: string;
  status: string;
}

const ProfilePage = () => {
  const { user, isAdmin, isShopkeeper, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [shops, setShops] = useState<Shop[]>([]);

  useEffect(() => {
    if (!user) return;
    shopService.getShopsByOwner(user.id).then((data) => {
      if (data) setShops(data);
    });
  }, [user]);

  if (authLoading) return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-background px-4 pt-16">
        <div className="text-center space-y-4 max-w-sm mx-auto">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto">
            <User className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Welcome to Nearby</h2>
          <p className="text-muted-foreground text-sm">Sign in to manage your shops, cart, and more</p>
          <Link to="/auth">
            <Button className="w-full bg-primary text-primary-foreground">Sign In / Sign Up</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background border-b border-border px-4 pt-6 pb-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-foreground text-lg truncate">{user.email}</h1>
              <p className="text-sm text-muted-foreground">
                {isAdmin ? "Admin" : isShopkeeper ? "Shopkeeper" : "Customer"}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto px-4 py-4 space-y-4">
        {/* My Shops */}
        <section className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-card-foreground flex items-center gap-2">
              <Store className="w-4 h-4" /> My Shops
            </h2>
            <Link to="/register">
              <Button size="sm" variant="ghost" className="gap-1 text-primary">
                <Plus className="w-3.5 h-3.5" /> Add Shop
              </Button>
            </Link>
          </div>
          {shops.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-muted-foreground text-sm">No shops yet</p>
              <Link to="/register">
                <Button size="sm" variant="outline" className="mt-2">Register Your First Shop</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {shops.map((shop) => (
                <Link
                  key={shop.id}
                  to="/dashboard"
                  className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <p className="font-medium text-card-foreground text-sm">{shop.name}</p>
                    <p className="text-xs text-muted-foreground">{shop.category} • {shop.status}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Actions */}
        <section className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="divide-y divide-border">
            <Link to="/orders" className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm">My Orders</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          </div>
        </section>

        {/* Admin */}
        {isAdmin && (
          <Link to="/admin" className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-medium text-card-foreground">Admin Panel</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </Link>
        )}

        {/* Sign Out */}
        <Button
          variant="outline"
          className="w-full text-destructive border-destructive/30 gap-2"
          onClick={async () => { await signOut(); navigate("/"); }}
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </Button>
      </main>
    </div>
  );
};

export default ProfilePage;
