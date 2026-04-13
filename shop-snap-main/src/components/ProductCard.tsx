import { ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image_url: string | null;
    description: string | null;
    stock?: number;
    is_deal?: boolean;
    is_trending?: boolean;
  };
  shopId: string;
  shopPhone?: string;
}

export function ProductCard({ product, shopId }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group rounded-[16px] overflow-hidden bg-white dark:bg-[#111111] shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 animate-fade-in translate-y-0">
      <div className="aspect-square overflow-hidden bg-[#f3f4f5] dark:bg-[#1a1a1a] relative rounded-t-[16px]">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">No image</div>
        )}
        {product.is_deal && (
          <span className="absolute top-2 left-2 bg-[#ba1a1a] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">DEAL</span>
        )}
        {product.is_trending && (
          <span className="absolute top-2 right-2 bg-[#ffb4a1] text-[#3c0800] text-[10px] font-bold px-2 py-0.5 rounded-full">🔥 HOT</span>
        )}
      </div>
      <div className="p-3 space-y-3 pb-4">
        <div>
          <h4 className="font-semibold text-card-foreground text-sm truncate font-body">{product.name}</h4>
          {product.description && <p className="text-xs text-muted-foreground line-clamp-1 font-body">{product.description}</p>}
        </div>
        <div className="flex items-center justify-between">
          <p className="font-bold text-lg text-foreground font-heading tracking-tight">₹{product.price}</p>
          <Button
            size="sm"
            className="h-8 w-8 p-0 rounded-full bg-gradient-to-br from-[#003ec7] to-[#0052ff] text-white hover:opacity-90 active:scale-95 transition-all shadow-[0_4px_12px_rgba(0,82,255,0.2)] border-0"
            onClick={(e) => { e.preventDefault(); addToCart(product.id, shopId); }}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
