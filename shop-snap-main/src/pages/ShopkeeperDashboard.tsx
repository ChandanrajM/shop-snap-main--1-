import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { shopService } from "@/services/shopService";
import { productService } from "@/services/productService";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

const ShopkeeperDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");
  const [shop, setShop] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  // Settings Form State
  const [shopName, setShopName] = useState("");
  const [isOnline, setIsOnline] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    const loadShop = async () => {
      try {
        const shops = await shopService.getShopsByOwner(user.id);
        if (shops && shops.length > 0) {
          const s = shops[0];
          setShop(s);
          setShopName(s.name);
          setIsOnline(s.is_online);
          setImageUrl(s.image_url || "");
          setCategory(s.category || "");
          
          // Load Inventory
          const prods = await productService.getProductsByShop(s.id);
          if (prods) setProducts(prods);
        }
      } catch (e) {
        console.error(e);
      }
    };
    loadShop();
  }, [user, navigate]);

  const handleDeleteProduct = async (productId: string) => {
    try {
      await productService.deleteProduct(productId);
      setProducts(products.filter(p => p.id !== productId));
      toast.success("Product deleted");
    } catch (e: any) {
      toast.error("Failed to delete product");
    }
  };

  const handleUpdateShop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shop) return;
    try {
      await shopService.updateShop(shop.id, {
        name: shopName,
        is_online: isOnline,
        image_url: imageUrl,
        category: category,
      });
      toast.success("Shop updated successfully");
      setShop({ ...shop, name: shopName, is_online: isOnline, image_url: imageUrl, category: category });
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const domain = window.location.origin;
  const qrUrl = shop ? `${domain}/shop/${shop.id}` : domain;

  return (
    <div className="min-h-screen bg-background pb-safe theme-emerald">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 shadow-sm shadow-blue-900/5">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/profile')} className="p-2 hover:bg-surface-container rounded-full transition-colors flex items-center justify-center -ml-2">
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <span className="material-symbols-outlined text-primary">storefront</span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight font-headline">{shop ? shop.name : "Loading..."}</h1>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => { setIsOnline(!isOnline); }} className={`flex items-center px-3 py-1.5 rounded-full border ${isOnline ? 'bg-secondary-container/20 border-secondary-container/30' : 'bg-surface-container border-outline-variant/30'}`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${isOnline ? 'bg-secondary' : 'bg-outline'}`}></div>
            <span className={`text-[12px] font-bold uppercase tracking-wider ${isOnline ? 'text-on-secondary-container' : 'text-on-surface-variant'}`}>{isOnline ? 'Online' : 'Offline'}</span>
          </button>
          <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">notifications</span>
        </div>
      </header>

      <main className="pt-24 px-4 space-y-6 max-w-md mx-auto">
        {activeTab === 'orders' ? (
          <>
            {/* Business Health Bento Grid */}
            <section className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <p className="text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider mb-1">Today's Revenue</p>
                <h2 className="text-2xl font-extrabold text-primary font-headline">₹0</h2>
                <div className="flex items-center mt-2 text-secondary text-xs font-bold">
                  <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
                  0%
                </div>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <p className="text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider mb-1">Pending</p>
                <h2 className="text-2xl font-extrabold text-on-surface font-headline">₹0</h2>
                <div className="flex items-center mt-2 text-warning text-xs font-bold" style={{ color: "var(--warning)" }}>
                  <span className="material-symbols-outlined text-sm mr-1">schedule</span>
                  0 Orders
                </div>
              </div>
            </section>

            {/* Critical Stock Alerts - Leaving static representation as requested by theme */}
            <section className="bg-orange-100/50 p-4 rounded-xl border-l-4 border-orange-500">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-orange-600" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  <h3 className="text-sm font-bold text-orange-600 uppercase tracking-tight">Critical Stock Alerts</h3>
                </div>
                <span className="text-[11px] font-bold text-orange-600 uppercase underline">Manage</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center overflow-hidden">
                      <span className="material-symbols-outlined text-primary">inventory_2</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface">Example Item</p>
                      <p className="text-[11px] text-orange-600 font-bold">Only 2 units left</p>
                    </div>
                  </div>
                  <button className="bg-orange-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-md">Restock</button>
                </div>
              </div>
            </section>
          </>
        ) : activeTab === 'inventory' ? (
          <div className="space-y-6">
            <section className="space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-primary font-bold text-xs uppercase tracking-widest mb-1 block">Inventory Management</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Products</h2>
                </div>
              </div>
              <button onClick={() => toast("Add item modal opening...")} className="w-full h-14 bg-gradient-to-r from-primary to-primary-container text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(0,81,71,0.15)] active:scale-95 transition-transform">
                <span className="material-symbols-outlined">add_circle</span>
                Add Product
              </button>
              <button onClick={() => navigate(`/shop/${shop.id}`)} className="w-full h-12 mt-4 bg-transparent border-2 border-primary text-primary rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform hover:bg-primary/5">
                <span className="material-symbols-outlined">visibility</span>
                Preview Store
              </button>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-sm font-bold text-secondary tracking-wide uppercase">All Items ({products.length})</h3>
                <span className="material-symbols-outlined text-secondary">filter_list</span>
              </div>
              <div className="space-y-4 pb-20">
                {products.length === 0 ? (
                  <div className="text-center py-10 opacity-70">
                    <span className="material-symbols-outlined text-4xl mb-2">inventory_2</span>
                    <p>No products mapped yet.</p>
                  </div>
                ) : (
                  products.map(prod => (
                    <div key={prod.id} className="bg-surface-container-lowest p-4 rounded-2xl flex flex-col gap-4 shadow-sm border border-outline-variant/30">
                      <div className="flex items-start gap-4">
                        <img className="w-20 h-20 rounded-xl object-cover bg-surface-container shadow-sm border border-outline-variant/10" alt={prod.name} src={prod.image_url || "https://images.unsplash.com/photo-1441986300917-64674bd600d8"} />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="text-lg font-bold text-on-surface truncate">{prod.name}</h4>
                            <div className="flex gap-1 -mt-2 -mr-2">
                              <button onClick={() => toast("Edit modal opening...")} className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-primary active:bg-primary/10 rounded-full transition-colors">
                                <span className="material-symbols-outlined">edit</span>
                              </button>
                              <button onClick={() => handleDeleteProduct(prod.id)} className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-error active:bg-error/10 rounded-full transition-colors">
                                <span className="material-symbols-outlined">delete</span>
                              </button>
                            </div>
                          </div>
                          <div className="flex items-baseline gap-2 mt-0.5 group cursor-pointer active:opacity-70">
                            <span className="text-primary font-bold text-2xl tracking-tight">₹{prod.price}</span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            <span className="bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">{prod.category || "General"}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Visual Stock Pill */}
                      <div className="flex items-center justify-between bg-surface-container-low/50 p-3 rounded-xl border border-outline-variant/5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-primary uppercase tracking-wider">In Stock</span>
                        </div>
                        <div className="w-12 h-6 bg-primary rounded-full relative flex items-center px-1 cursor-pointer active:scale-95 transition-transform" onClick={() => toast("Stock toggled")}>
                          <div className="w-4 h-4 bg-white rounded-full ml-auto shadow-sm"></div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Settings Tab */}
            <section className="flex flex-col items-center bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/10 shadow-sm">
              <h2 className="text-xl font-bold font-headline mb-4">Your Shop QR Code</h2>
              <div className="bg-white p-4 rounded-xl border-4 border-primary/20 shadow-lg">
                <QRCodeSVG value={qrUrl} size={200} level="H" includeMargin />
              </div>
              <p className="text-sm text-on-surface-variant mt-4 text-center">Customers can scan this to instantly open your shop.</p>
              <button
                type="button"
                onClick={() => {
                  const svg = document.querySelector('svg');
                  if (!svg) return;
                  const svgData = new XMLSerializer().serializeToString(svg);
                  const canvas = document.createElement("canvas");
                  const ctx = canvas.getContext("2d");
                  const img = new Image();
                  img.onload = () => {
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx?.drawImage(img, 0, 0);
                    const pngFile = canvas.toDataURL("image/png");
                    const downloadLink = document.createElement("a");
                    downloadLink.download = "shop_qr.png";
                    downloadLink.href = `${pngFile}`;
                    downloadLink.click();
                  };
                  img.src = "data:image/svg+xml;base64," + btoa(svgData);
                }}
                className="mt-4 flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Download QR Code
              </button>
            </section>

            <section className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
              <h2 className="text-lg font-bold font-headline mb-4">Store Configuration</h2>
              <form onSubmit={handleUpdateShop} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Shop Name</label>
                  <input type="text" value={shopName} onChange={e => setShopName(e.target.value)} className="w-full bg-surface-container px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary border border-transparent focus:border-transparent text-sm font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Category</label>
                  <input type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full bg-surface-container px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary border border-transparent focus:border-transparent text-sm font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Image URL</label>
                  <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full bg-surface-container px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-primary border border-transparent focus:border-transparent text-sm font-medium" />
                </div>

                <div className="flex items-center justify-between py-2 border-t border-outline-variant/10 mt-4 pt-4">
                  <div>
                    <h4 className="font-bold text-on-surface text-sm">Store Visibility</h4>
                    <p className="text-xs text-on-surface-variant">Accepting orders right now</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={isOnline} onChange={e => setIsOnline(e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>

                <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all mt-4">
                  Save Changes
                </button>
              </form>
            </section>
          </div>
        )}
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-t-2xl z-50 pb-safe shadow-[0_-4px_24px_rgba(25,28,29,0.04)]">
        <button type="button" onClick={() => setActiveTab('orders')} className={`flex flex-col items-center justify-center px-5 py-2 rounded-xl transition-all ${activeTab === 'orders' ? 'bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-300' : 'text-slate-500 dark:text-slate-400 hover:text-blue-600'}`}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'orders' ? "'FILL' 1" : "'FILL' 0" }}>receipt_long</span>
          <span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Orders</span>
        </button>
        <button type="button" onClick={() => setActiveTab('inventory')} className={`flex flex-col items-center justify-center px-5 py-2 rounded-xl transition-all ${activeTab === 'inventory' ? 'bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-300' : 'text-slate-500 dark:text-slate-400 hover:text-blue-600'}`}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'inventory' ? "'FILL' 1" : "'FILL' 0" }}>inventory_2</span>
          <span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Inventory</span>
        </button>
        <button type="button" onClick={() => setActiveTab('settings')} className={`flex flex-col items-center justify-center px-5 py-2 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-300' : 'text-slate-500 dark:text-slate-400 hover:text-blue-600'}`}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'settings' ? "'FILL' 1" : "'FILL' 0" }}>settings</span>
          <span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Settings</span>
        </button>
      </nav>
    </div>
  );
};

export default ShopkeeperDashboard;
