import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { QRScanner } from "@/components/QRScanner";
import { supabase } from "@/lib/supabase/client";
import { shopService } from "@/services/shopService";
import { productService } from "@/services/productService";

const Index = () => {
  const navigate = useNavigate();
  const [shops, setShops] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [locationName, setLocationName] = useState("Your Current Location");

  // Geolocation fetching
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.suburb || "Your Current Location";
          setLocationName(city);
        } catch (e) {
          console.error("Geocoding failed", e);
        }
      });
    }
  }, []);

  const fetchData = async () => {
    try {
      const shopData = await shopService.getApprovedShops();
      if (shopData) setShops(shopData);
      
      const productData = await productService.getTrending(6);
      if (productData) setProducts(productData);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredShops = shops.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter ? (s.category?.toLowerCase() === categoryFilter.toLowerCase()) : true;
    return matchSearch && matchCat;
  });

  return (
    <>
      <header className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center px-6 py-4 w-full">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">location_on</span>
          <div className="flex flex-col">
            <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant font-medium text-left">Delivery to</span>
            <h1 className="font-headline font-bold text-lg text-on-surface leading-tight text-left line-clamp-1 max-w-[200px]">{locationName}</h1>
          </div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors tap-scale">
          <span className="material-symbols-outlined text-on-surface">search</span>
        </button>
      </header>

      {showScanner && <QRScanner onClose={() => setShowScanner(false)} />}

      <main className="px-5 space-y-8 mt-4">
        {/* Hero: Scan Shop QR Section */}
        <section className="relative overflow-hidden rounded-2xl bg-primary p-8 flex flex-col items-center justify-center text-center shadow-2xl shadow-primary/20">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary-fixed/20 rounded-full blur-2xl"></div>
          <div className="relative z-10 space-y-6 w-full">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <span className="material-symbols-outlined text-white text-4xl">qr_code_scanner</span>
            </div>
            <div>
              <h2 className="font-headline text-3xl text-white font-extrabold tracking-tight">Scan Shop QR</h2>
              <p className="font-body text-white/80 text-sm mt-2 max-w-[260px] mx-auto">Instant checkout starts with a scan.</p>
            </div>
            <button onClick={() => setShowScanner(true)} className="w-full bg-white text-primary font-headline font-extrabold px-8 py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              Open Camera
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Categories */}
        <section className="space-y-4">
          <h3 className="font-headline text-lg font-bold text-on-surface">Explore</h3>
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">
            {[
              { icon: 'local_grocery_store', label: 'Grocery' },
              { icon: 'medical_services', label: 'Pharmacy' },
              { icon: 'edit_note', label: 'Stationery' },
              { icon: 'bakery_dining', label: 'Bakery' },
              { icon: 'liquor', label: 'Drinks' },
            ].map(cat => (
              <button key={cat.label} onClick={() => setCategoryFilter(categoryFilter === cat.label ? "" : cat.label)} className={`flex flex-col items-center gap-2 flex-shrink-0 tap-scale transition-opacity ${categoryFilter && categoryFilter !== cat.label ? 'opacity-50' : 'opacity-100'}`}>
                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-sm ${categoryFilter === cat.label ? 'bg-primary text-white scale-105' : 'bg-surface-container-high text-primary'}`}>
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span className={`font-label text-xs font-medium ${categoryFilter === cat.label ? 'text-primary' : 'text-on-surface-variant'}`}>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Products */}
        {products.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-lg font-bold text-on-surface">Trending Today</h3>
              <span className="text-secondary text-xs font-bold font-headline uppercase tracking-wide">View All</span>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {products.map(product => (
                <Link to={`/shop/${product.shop_id}`} key={product.id} className="flex-shrink-0 w-[140px] bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 tap-scale flex flex-col">
                  <div className="h-28 w-full bg-surface-container-high relative">
                    <img className="w-full h-full object-cover" src={product.image_url || "https://images.unsplash.com/photo-1542291026-7eec264c27ff"} alt={product.name} />
                    <div className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">Hot</div>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-headline font-bold text-sm text-on-surface line-clamp-1">{product.name}</h4>
                      <p className="font-body text-[10px] text-on-surface-variant line-clamp-1 mt-0.5">{product.shops?.name}</p>
                    </div>
                    <div className="mt-2 font-headline font-extrabold text-primary text-sm">
                      ₹{product.price}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Nearby Shops */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-lg font-bold text-on-surface">Shops Near You</h3>
            <span className="bg-secondary-fixed text-on-secondary-container text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">Live Map</span>
          </div>
          
          <div className="space-y-4">
            {filteredShops.length > 0 ? (
              filteredShops.map(shop => (
                <Link to={`/shop/${shop.id}`} key={shop.id} className={`bg-white rounded-2xl overflow-hidden flex shadow-sm border border-outline-variant/20 tap-scale ${!shop.is_online ? 'opacity-70' : ''}`}>
                  <img className={`w-24 h-28 object-cover ${!shop.is_online ? 'grayscale' : ''}`} src={shop.image_url || "https://images.unsplash.com/photo-1441986300917-64674bd600d8"} alt={shop.name} />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-headline font-bold text-on-surface text-sm">{shop.name}</h4>
                        {shop.is_online ? (
                          <span className="text-secondary text-[10px] font-bold flex items-center">
                            <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-1 animate-pulse"></span> OPEN
                          </span>
                        ) : (
                          <span className="text-error text-[10px] font-bold flex items-center">
                            <span className="w-1.5 h-1.5 bg-error rounded-full mr-1"></span> CLOSED
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[11px] text-on-surface-variant">{shop.category}</p>
                    </div>
                    <div className="flex items-center gap-4 border-t border-outline-variant/10 pt-2">
                      <div className="flex items-center font-bold text-on-surface text-xs">
                        <span className="material-symbols-outlined text-sm mr-1 text-primary">near_me</span>
                        200m
                      </div>
                      <div className="flex items-center text-on-surface-variant text-xs">
                        <span className="material-symbols-outlined text-sm mr-1 text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        4.8
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-8 text-on-surface-variant">No shops found globally</div>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
