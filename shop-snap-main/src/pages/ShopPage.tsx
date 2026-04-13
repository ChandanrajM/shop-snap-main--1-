import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { shopService } from "@/services/shopService";
import { productService } from "@/services/productService";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const ShopPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, removeFromCart, items, count, total } = useCart();
  const [shop, setShop] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchShopData = async () => {
      if (!id) return;
      try {
        const shopData = await shopService.getShopById(id);
        const productsData = await productService.getProductsByShop(id);
        if (shopData) setShop(shopData);
        if (productsData) setProducts(productsData);
      } catch (error) {
        console.error("Error fetching shop data:", error);
      }
    };
    fetchShopData();
  }, [id]);

  if (!shop) return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
      <p className="text-on-surface-variant font-medium text-sm">Locating Store...</p>
    </div>
  );

  const renderAddControl = (product: any, customClass?: string) => {
    const quantity = items.find((i) => i.product_id === product.id)?.quantity || 0;
    
    if (quantity > 0) {
      return (
        <div className={`flex items-center justify-between bg-primary text-white rounded-2xl shadow-lg h-9 w-24 px-1 transition-all ${customClass}`}>
          <button className="w-8 h-full flex items-center justify-center font-bold text-lg active:scale-90" onClick={(e) => { e.stopPropagation(); removeFromCart(product.id); }}>−</button>
          <span className="text-[13px] font-black">{quantity}</span>
          <button className="w-8 h-full flex items-center justify-center font-bold text-lg active:scale-90" onClick={(e) => { e.stopPropagation(); addToCart(product.id, shop.id); }}>+</button>
        </div>
      );
    }
    
    return (
      <button onClick={(e) => { e.stopPropagation(); addToCart(product.id, shop.id); }} className={`bg-primary text-white p-2 rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center ${customClass}`}>
         <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
      </button>
    );
  };

  const isOwner = user && shop.owner_id === user.id;

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface pb-[120px] theme-emerald">
      
      {/* Back to Manager Banner removed per user request */}

      {/* Top Navigation */}
      <nav className="bg-surface w-full top-0 sticky z-50 flex justify-between items-center px-6 py-4 border-b border-outline-variant/10 shadow-sm backdrop-blur-md bg-surface/90">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_back</button>
          <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 0" }}>storefront</span>
          <span className="font-headline font-bold text-lg tracking-tight text-primary truncate max-w-[150px]">{shop.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => window.location.href=`tel:1234567890`} className="material-symbols-outlined text-on-surface-variant p-2 rounded-full hover:bg-surface-container transition-colors">call</button>
          <button onClick={() => window.open('https://api.whatsapp.com/send?phone=1234567890', '_blank')} className="material-symbols-outlined text-on-surface-variant p-2 rounded-full hover:bg-surface-container transition-colors">chat</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 pt-4">
        
        {/* Hero Section / Store Identity */}
        <header className="mb-12 rounded-3xl overflow-hidden relative h-64 md:h-80 flex items-end shadow-sm">
          <img className="absolute inset-0 w-full h-full object-cover" alt={shop.name} src={shop.image_url || "https://images.unsplash.com/photo-1441986300917-64674bd600d8"} />
          <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/30 to-transparent"></div>
          <div className="relative p-6 md:p-12 w-full flex justify-between items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground bg-primary px-2.5 py-1 rounded-md shadow-md mb-3 inline-block">
                 {shop.is_online ? "Accepting Orders" : "Currently Offline"}
              </span>
              <h1 className="font-headline font-extrabold text-3xl md:text-5xl text-white mb-2 leading-tight">{shop.name}</h1>
              <p className="text-white/80 font-medium max-w-md text-sm">Fresh local essentials delivered to your doorstep within 30 minutes.</p>
            </div>
            <div className="hidden sm:flex bg-white/10 backdrop-blur-md rounded-2xl p-4 gap-6 border border-white/10">
              <div className="text-center">
                <span className="block text-white font-headline font-bold text-xl">4.9</span>
                <span className="text-white/60 text-xs uppercase tracking-widest font-bold">Rating</span>
              </div>
              <div className="text-center">
                <span className="block text-white font-headline font-bold text-xl">25m</span>
                <span className="text-white/60 text-xs uppercase tracking-widest font-bold">Delivery</span>
              </div>
            </div>
          </div>
        </header>

        {/* 1. Today's Deals (Carousel) */}
        {products.length > 0 && (
          <section className="mb-12">
            <div className="flex justify-between items-end mb-6">
              <div>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 inline-block">Flash Sale</span>
                <h2 className="font-headline font-bold text-2xl text-on-surface">Today's Deals</h2>
              </div>
              <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">View All <span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>
            <div className="flex overflow-x-auto gap-4 no-scrollbar pb-4 -mx-4 px-4 px-safe snap-x">
              {products.slice(0, 3).map((deal, i) => (
                <div key={`deal-${deal.id}`} className="min-w-[240px] md:min-w-[280px] bg-surface-container-lowest rounded-3xl p-4 transition-transform snap-start relative shadow-sm border border-outline-variant/10">
                  <div className="relative mb-4">
                    <img className="w-full h-40 object-cover rounded-2xl" alt={deal.name} src={deal.image_url} />
                    <span className="absolute top-2 left-2 bg-tertiary text-white text-[10px] font-bold px-2 py-1 rounded-lg">-{30 - (i*5)}%</span>
                  </div>
                  <h3 className="font-headline font-bold text-on-surface text-base md:text-lg mb-1 truncate">{deal.name}</h3>
                  <p className="text-secondary text-xs mb-3 uppercase tracking-wider">{deal.category}</p>
                  <div className="flex items-center justify-between h-10 w-full relative">
                    <div className="flex-1">
                      <span className="font-headline font-extrabold text-xl text-on-surface">₹{deal.price}</span>
                      <span className="text-secondary line-through text-xs ml-2">₹{(deal.price * 1.3).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-end absolute right-0">
                      {renderAddControl(deal)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Trending - Asymmetric Grid */}
        {products.length > 3 && (
          <section className="mb-12">
            <div className="mb-6">
              <span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 inline-block">Popular Now</span>
              <h2 className="font-headline font-bold text-2xl text-on-surface">Trending Products</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {/* Large Featured Item */}
              {(() => {
                const heroProd = products[3];
                return (
                  <div className="col-span-2 row-span-2 bg-surface-container-low rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group shadow-sm border border-outline-variant/5">
                    <img className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-500" alt={heroProd.name} src={heroProd.image_url} />
                    <div className="relative z-10">
                      <h3 className="font-headline font-extrabold text-2xl md:text-3xl text-primary mb-2 md:mb-4 leading-tight drop-shadow-sm">{heroProd.name}</h3>
                      <p className="text-on-surface font-medium text-sm mb-4 max-w-xs bg-white/50 backdrop-blur-sm p-2 rounded-xl inline-block">{heroProd.description || `Fresh ${heroProd.category} delivered directly to you.`}</p>
                    </div>
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-headline font-extrabold text-3xl text-on-surface drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">₹{heroProd.price}</span>
                      {renderAddControl(heroProd)}
                    </div>
                  </div>
                );
              })()}
              
              {/* Regular Trending Items */}
              {products.slice(4, 8).map(prod => (
                <div key={`trend-${prod.id}`} className="bg-surface-container-lowest rounded-3xl p-4 flex flex-col items-center text-center shadow-sm border border-outline-variant/10 relative group">
                  <img className="w-full aspect-square object-cover rounded-2xl mb-3" alt={prod.name} src={prod.image_url} />
                  <h4 className="font-headline font-bold text-on-surface text-sm mb-1 truncate w-full">{prod.name}</h4>
                  <span className="text-primary font-extrabold">₹{prod.price}</span>
                  
                  {/* Floating Action within generic trend grid */}
                  <div className="absolute top-2 right-2">
                     {renderAddControl(prod, "w-8 h-8 !p-0 shadow-lg scale-90")}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. Top Picks - Curated Selection */}
        {products.length > 5 && (
          <section className="mb-12">
            <div className="mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>award_star</span>
              <h2 className="font-headline font-bold text-2xl text-on-surface">Curated Top Picks</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4 md:gap-8">
               {products.slice(2, 4).map((pick, i) => (
                 <div key={`pick-${pick.id}`} className="flex gap-4 md:gap-6 items-center bg-surface-container-lowest p-4 md:p-6 rounded-3xl shadow-sm border border-outline-variant/10">
                   <div className="w-1/3 aspect-square overflow-hidden rounded-2xl">
                     <img className="w-full h-full object-cover" alt={pick.name} src={pick.image_url} />
                   </div>
                   <div className="w-2/3 flex flex-col h-full py-1">
                     <span className="text-primary font-bold text-[10px] uppercase tracking-widest mb-1 block">
                       {i === 0 ? "Staff Choice" : "Bestseller"}
                     </span>
                     <h3 className="font-headline font-bold text-lg md:text-xl mb-1 line-clamp-2">{pick.name}</h3>
                     <p className="text-secondary text-[11px] md:text-sm mb-3 line-clamp-2">{pick.description || pick.category}</p>
                     <div className="flex items-center justify-between mt-auto">
                        <span className="font-headline font-extrabold text-xl md:text-2xl">₹{pick.price}</span>
                        {renderAddControl(pick)}
                     </div>
                   </div>
                 </div>
               ))}
            </div>
          </section>
        )}

        {/* 4. All Products - Clean Vertical List/Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-headline font-bold text-2xl text-on-surface">Browse All Products</h2>
            <div className="flex gap-2">
              <button className="p-2 bg-surface-container rounded-xl text-on-surface-variant hover:bg-surface-variant transition-colors flex items-center justify-center">
                 <span className="material-symbols-outlined">filter_list</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => {
               const quantity = items.find((i) => i.product_id === product.id)?.quantity || 0;
               return (
                 <div key={`all-${product.id}`} className="group">
                   <div className="aspect-square rounded-[24px] bg-surface-container-highest overflow-hidden mb-3 relative border border-outline-variant/10 shadow-sm">
                     <img className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" alt={product.name} src={product.image_url} />
                     
                     {/* Overlay Bottom Align for precise Add placement */}
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                     <div className="absolute bottom-3 right-3 flex items-center justify-end">
                       {quantity > 0 ? (
                         <div className="flex items-center justify-between bg-primary text-white rounded-full shadow-xl h-9 w-[88px] px-1 transition-all">
                            <button className="w-8 h-full flex items-center justify-center font-bold text-lg" onClick={(e) => { e.stopPropagation(); removeFromCart(product.id); }}>−</button>
                            <span className="text-[13px] font-black">{quantity}</span>
                            <button className="w-8 h-full flex items-center justify-center font-bold text-lg" onClick={(e) => { e.stopPropagation(); addToCart(product.id, shop.id); }}>+</button>
                         </div>
                       ) : (
                         <button onClick={(e) => { e.stopPropagation(); addToCart(product.id, shop.id); }} className="bg-white/90 backdrop-blur border border-white/20 p-2 rounded-full shadow-lg transition-transform active:scale-95 duration-200 text-primary flex items-center justify-center">
                           <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
                         </button>
                       )}
                     </div>
                   </div>
                   
                   <div className="px-1">
                     <h4 className="font-bold text-[13px] text-on-surface mb-0.5 line-clamp-1 leading-tight">{product.name}</h4>
                     <div className="flex items-center justify-between mt-1.5">
                       <span className="font-headline font-black text-lg text-primary tracking-tight">₹{product.price}</span>
                       <span className="text-[9px] bg-secondary-container px-2 py-0.5 rounded-full text-secondary font-bold uppercase tracking-wider">{product.category}</span>
                     </div>
                   </div>
                 </div>
               )
            })}
          </div>
          
          {products.length === 0 && (
            <div className="text-center py-12">
               <span className="material-symbols-outlined text-4xl text-outline-variant mb-2">inventory_2</span>
               <p className="text-on-surface-variant font-medium">No products listed by this shop yet.</p>
            </div>
          )}
        </section>
      </main>

      {/* Checkout FAB (Contextual for Shopper) */}
      {count > 0 && (
        <button onClick={() => navigate("/cart")} className="fixed bottom-10 right-6 md:bottom-12 md:right-12 bg-primary text-white p-4 px-6 rounded-full shadow-[0_12px_24px_rgba(0,62,199,0.3)] flex items-center gap-3 active:scale-95 transition-all z-[100] animate-in zoom-in-95 font-body">
          <span className="relative flex items-center justify-center">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_basket</span>
            {count > 0 && <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border border-primary">{count}</span>}
          </span>
          <span className="font-headline font-extrabold text-base tracking-tight">₹{total}</span>
        </button>
      )}
    </div>
  );
};

export default ShopPage;
