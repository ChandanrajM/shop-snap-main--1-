import { Home, ShoppingCart, User, HelpCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { QRScanner } from "@/components/QRScanner";

const BottomNav = () => {
  const location = useLocation();
  const { count } = useCart();
  const isActive = (path: string) => location.pathname === path;
  const [showScanner, setShowScanner] = useState(false);

  const isImmersive = location.pathname.startsWith('/dashboard') || 
                      location.pathname.startsWith('/checkout') || 
                      location.pathname.startsWith('/shop') || 
                      location.pathname.startsWith('/cart') || 
                      location.pathname.startsWith('/scan');

  if (isImmersive) return null;

  return (
    <>
      <nav className="fixed bottom-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-white/90 backdrop-blur-2xl shadow-[0_-8px_32px_rgba(0,0,0,0.06)] z-50">
        <Link to="/" className={cn("flex flex-col items-center justify-center px-4 py-1 tap-scale", isActive("/") ? "text-primary" : "text-on-surface-variant")}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive("/") ? "'FILL' 1" : "'FILL' 0" }}>home</span>
          <span className={"font-label text-[10px] tracking-tight mt-1 " + (isActive("/") ? "font-bold" : "font-medium")}>Home</span>
        </Link>
        <Link to="/orders" className={cn("flex flex-col items-center justify-center px-4 py-1 tap-scale", isActive("/orders") ? "text-primary" : "text-on-surface-variant")}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive("/orders") ? "'FILL' 1" : "'FILL' 0" }}>receipt_long</span>
          <span className={"font-label text-[10px] tracking-tight mt-1 " + (isActive("/orders") ? "font-bold" : "font-medium")}>Orders</span>
        </Link>
        <Link to="/cart" className={cn("flex flex-col items-center justify-center px-4 py-1 tap-scale relative", isActive("/cart") ? "text-primary" : "text-on-surface-variant")}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive("/cart") ? "'FILL' 1" : "'FILL' 0" }}>shopping_cart</span>
          {count > 0 && (
            <span className="absolute top-0 right-3 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">
              {count > 9 ? "9+" : count}
            </span>
          )}
          <span className={"font-label text-[10px] tracking-tight mt-1 " + (isActive("/cart") ? "font-bold" : "font-medium")}>Cart</span>
        </Link>
        <Link to="/support" className={cn("flex flex-col items-center justify-center px-4 py-1 tap-scale", isActive("/support") ? "text-primary" : "text-on-surface-variant")}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive("/support") ? "'FILL' 1" : "'FILL' 0" }}>support_agent</span>
          <span className={"font-label text-[10px] tracking-tight mt-1 " + (isActive("/support") ? "font-bold" : "font-medium")}>Support</span>
        </Link>
        <Link to="/profile" className={cn("flex flex-col items-center justify-center px-4 py-1 tap-scale", isActive("/profile") ? "text-primary" : "text-on-surface-variant")}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive("/profile") ? "'FILL' 1" : "'FILL' 0" }}>person</span>
          <span className={"font-label text-[10px] tracking-tight mt-1 " + (isActive("/profile") ? "font-bold" : "font-medium")}>Profile</span>
        </Link>
      </nav>
      {/* Primary FAB - Only shown on Home */}
      {location.pathname === '/' && (
        <div className="fixed bottom-24 right-6 md:hidden z-50">
          <button onClick={() => setShowScanner(true)} className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_12px_24px_rgba(0,62,199,0.3)] hover:scale-105 active:scale-90 transition-all duration-200">
            <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
          </button>
        </div>
      )}

      {showScanner && <QRScanner onClose={() => setShowScanner(false)} />}
    </>
  );
};

export default BottomNav;
