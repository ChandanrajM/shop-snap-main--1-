import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Package, Clock, CheckCircle2, ChevronRight, Store } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { orderService } from "@/services/orderService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const data = await orderService.getUserOrders(user.id);
        setOrders(data || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-success text-success-foreground hover:bg-success/80";
      case "cancelled": return "bg-destructive text-destructive-foreground hover:bg-destructive/80";
      case "ready": return "bg-primary text-primary-foreground hover:bg-primary/80";
      case "preparing": return "bg-warning text-warning-foreground hover:bg-warning/80";
      default: return "bg-secondary text-secondary-foreground hover:bg-secondary/80";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered": return <CheckCircle2 className="w-4 h-4 mr-1" />;
      case "cancelled": return <Package className="w-4 h-4 mr-1" />;
      default: return <Clock className="w-4 h-4 mr-1" />;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <Package className="w-12 h-12 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Sign in to view orders</h2>
        <Link to="/auth"><Button>Sign In</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <Link to="/profile" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </Link>
          <h1 className="text-lg font-bold text-foreground">My Orders</h1>
        </div>
      </header>

      <main className="container max-w-lg mx-auto p-4 space-y-4">
        {loading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center p-8 bg-card rounded-xl border border-border mt-4">
            {/* Standard "empty state" */}
            <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-foreground">No orders yet</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">You haven't placed any orders.</p>
            <Link to="/"><Button variant="outline">Browse Shops</Button></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-card rounded-xl border border-border overflow-hidden flex flex-col">
                <div className="px-4 py-3 border-b border-border bg-muted/30 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold text-sm">{order.shops?.name || "Unknown Shop"}</span>
                  </div>
                  <Badge variant="secondary" className={`capitalize ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </Badge>
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="space-y-1">
                    {order.order_items?.map((item: any) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.quantity}x {item.product_name}</span>
                        <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-3 border-t border-border flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                    <div className="font-bold text-primary">
                      Total: ₹{order.total.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyOrdersPage;
