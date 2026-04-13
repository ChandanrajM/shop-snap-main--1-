import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { CartProvider } from "@/hooks/useCart";
import BottomNav from "@/components/BottomNav";
import Index from "./pages/Index";
import ShopPage from "./pages/ShopPage";
import RegisterShop from "./pages/RegisterShop";
import AuthPage from "./pages/AuthPage";
import AdminPanel from "./pages/AdminPanel";
import ShopkeeperDashboard from "./pages/ShopkeeperDashboard";
import ProfilePage from "./pages/ProfilePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import NotFound from "./pages/NotFound";
import ScanRedirect from "./pages/ScanRedirect";
import MyOrdersPage from "./pages/MyOrdersPage";
import SupportPage from "./pages/SupportPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <div className="pb-14">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/scan/:code" element={<ScanRedirect />} />
                <Route path="/shop/:id" element={<ShopPage />} />
                <Route path="/orders" element={<MyOrdersPage />} />
                <Route path="/register" element={<RegisterShop />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/dashboard" element={<ShopkeeperDashboard />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <BottomNav />
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
