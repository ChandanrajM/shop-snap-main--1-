import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const CartPage = () => {
  const { user } = useAuth();
  const { items, total, loading, updateQuantity, removeFromCart } = useCart();

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <ShoppingCart className="w-10 h-10 text-muted-foreground mx-auto" />
          <p className="font-semibold text-foreground">Sign in to view your cart</p>
          <Link to="/auth"><Button className="bg-primary text-primary-foreground">Sign In</Button></Link>
        </div>
      </div>
    );
  }

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Loading cart...</p></div>;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto" />
          <p className="font-semibold text-foreground text-lg">Your cart is empty</p>
          <p className="text-muted-foreground text-sm">Browse shops and add products</p>
          <Link to="/"><Button className="bg-primary text-primary-foreground">Browse Shops</Button></Link>
        </div>
      </div>
    );
  }

  // Group items by shop
  const grouped = items.reduce((acc, item) => {
    const key = item.shop_id;
    if (!acc[key]) acc[key] = { shopName: item.shop?.name || "Shop", items: [] };
    acc[key].items.push(item);
    return acc;
  }, {} as Record<string, { shopName: string; items: typeof items }>);

  return (
    <div className="min-h-screen bg-background animate-in fade-in zoom-in-95 duration-300">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => window.history.back()} className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined text-foreground">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-foreground">Your Cart</h1>
        </div>
      </header>

      <main className="container max-w-lg mx-auto px-4 py-4 space-y-4">
        {Object.entries(grouped).map(([shopId, group]) => (
          <div key={shopId} className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-2.5 bg-muted/50 border-b border-border">
              <p className="font-semibold text-card-foreground text-sm">{group.shopName}</p>
            </div>
            <div className="divide-y divide-border">
              {group.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3">
                  {item.product?.image_url ? (
                    <img src={item.product.image_url} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">No img</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-card-foreground text-sm truncate">{item.product?.name}</p>
                    <p className="text-primary font-bold text-sm">₹{item.product?.price}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className={`w-7 h-7 rounded-full border border-border flex items-center justify-center ${
                          item.quantity >= (item.product?.stock ?? 999)
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-muted"
                        }`}
                        disabled={item.quantity >= (item.product?.stock ?? 999)}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-card-foreground text-sm">₹{((item.product?.price || 0) * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="mt-1 text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="rounded-xl border border-border bg-card p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium text-card-foreground">₹{total.toFixed(2)}</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="font-bold text-card-foreground">Total</span>
            <span className="font-bold text-primary text-lg">₹{total.toFixed(2)}</span>
          </div>
        </div>

        <Link to="/checkout">
          <Button className="w-full bg-primary text-primary-foreground h-12 text-base font-semibold">
            Checkout · ₹{total.toFixed(2)}
          </Button>
        </Link>
      </main>
    </div>
  );
};

export default CartPage;
