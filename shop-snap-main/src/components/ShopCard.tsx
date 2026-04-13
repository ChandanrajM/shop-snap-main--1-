import { Link } from "react-router-dom";
import { CheckCircle, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ShopCardProps {
  shop: {
    id: string;
    name: string;
    category: string;
    image_url: string | null;
    is_online: boolean;
    status: string;
    description?: string | null;
  };
}

export function ShopCard({ shop }: ShopCardProps) {
  return (
    <Link
      to={`/shop/${shop.id}`}
      className="group flex gap-3 rounded-[16px] overflow-hidden bg-white dark:bg-[#111111] shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 animate-fade-in p-3 translate-y-0"
    >
      <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-[#f3f4f5] dark:bg-[#1a1a1a] shrink-0">
        <img
          src={shop.image_url || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop"}
          alt={shop.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {shop.is_online && (
          <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-[#007146]" />
        )}
      </div>
      <div className="flex-1 min-w-0 py-0.5">
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-foreground text-[15px] truncate font-heading tracking-tight">{shop.name}</h3>
          {shop.status === "approved" && <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 font-body">{shop.category}</p>
        {shop.description && (
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2 font-body leading-relaxed">{shop.description}</p>
        )}
        <div className="flex items-center gap-1 mt-2.5">
          <Badge variant="secondary" className="text-[10px] px-2 py-0.5 rounded-md bg-[#e7e8e9] dark:bg-[#222222] text-[#434656] dark:text-[#c3c5d9] border-0">
            {shop.is_online ? "Open" : "Closed"}
          </Badge>
        </div>
      </div>
    </Link>
  );
}
