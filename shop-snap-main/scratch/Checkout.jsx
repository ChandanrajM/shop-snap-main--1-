
<!-- TopAppBar -->
<header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl">
<div className="flex items-center justify-between px-4 h-16 w-full max-w-md mx-auto">
<div className="flex items-center gap-3">
<button className="material-symbols-outlined text-blue-600 dark:text-blue-400 p-2 hover:bg-gray-100/50 rounded-full transition-colors">arrow_back</button>
<h1 className="font-plus-jakarta-sans font-bold text-lg dark:text-gray-100">Checkout</h1>
</div>
<button className="flex items-center gap-1 text-primary font-bold text-sm px-3 py-1.5 rounded-full bg-primary/10" onclick="document.getElementById('receipt-modal').classList.remove('hidden')">
<span className="material-symbols-outlined text-sm">receipt</span>
                Receipt
            </button>
</div>
</header>
<main className="pt-20 px-4 w-full max-w-md mx-auto">
<!-- Store Identity Section -->
<section className="mb-6 flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl border border-surface-container">
<div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-container-high shrink-0">
<img className="w-full h-full object-cover" data-alt="Interior of a modern artisan pantry shop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC09rH5GN1vCo9qg3NWueYCpo1EgOjPmSYo2UES3c-iGQQrmrtrRD2fZzHbyUP6sp7Hr5GXypEYeeoF0oVNwtujgsb_k2hPlYY8I1I_IJAwlMRYgbA-SQG4_LRt405-nyXzYX00tumKrEMQZrodYtnI1YTT7X9QlDRuMfb1d9ety9Uhd-pNTSD7dvwA54U0Daaka08h8XcLka5ccXPjPhJZqQ0XHmqU2rWbihsuucn6cqskjDTAZhzovqIZ3Fiyu7GCx5niUT5Z3NE"/>
</div>
<div>
<h2 className="text-on-surface font-bold text-lg">Artisan Pantry</h2>
<p className="text-on-surface-variant text-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm">location_on</span>
                    HSR Layout • 1.2 km away
                </p>
</div>
</section>
<!-- Cart Items Summary (Collapsed) -->
<section className="mb-6">
<div className="bg-surface-container-low rounded-xl overflow-hidden border border-surface-container">
<button className="w-full flex items-center justify-between p-4 bg-surface-container-lowest" onclick="this.nextElementSibling.classList.toggle('hidden')">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-on-surface-variant">shopping_basket</span>
<span className="font-semibold text-sm">Order Summary (3 items)</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant">expand_more</span>
</button>
<div className="hidden">
<div className="px-4 pb-4 space-y-3 bg-surface-container-lowest">
<div className="flex justify-between text-sm py-2 border-t border-surface-container-low">
<span>Organic Sourdough x1</span>
<span className="font-medium">₹180</span>
</div>
<div className="flex justify-between text-sm py-2 border-t border-surface-container-low">
<span>Wildflower Honey x1</span>
<span className="font-medium">₹220</span>
</div>
<div className="flex justify-between text-sm py-2 border-t border-surface-container-low">
<span>Farm Fresh Eggs x6</span>
<span className="font-medium">₹50</span>
</div>
</div>
</div>
</div>
<!-- Total Amount -->
<div className="flex justify-between items-center p-4 bg-primary/5 rounded-xl border-l-4 border-primary mt-2">
<span className="font-bold text-on-surface">Grand Total</span>
<span className="font-bold text-xl text-primary font-headline tracking-tight">₹450</span>
</div>
</section>
<!-- TRUST BRIDGE: Offline Payment Instructions -->
<section className="mb-6 space-y-4">
<!-- Enhanced Payment Card -->
<div className="overflow-hidden relative rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 p-6 shadow-sm">
<div className="flex items-start gap-4">
<div className="bg-amber-500 text-white p-2.5 rounded-xl shadow-inner">
<span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: ''FILL' 1' }}>payments</span>
</div>
<div>
<h4 className="font-extrabold text-lg mb-1">Pay at Counter</h4>
<p className="text-sm font-medium leading-relaxed opacity-90">
                            Please pay <span className="text-lg font-extrabold text-amber-700 underline underline-offset-2">₹450</span> directly to the merchant.
                        </p>
</div>
</div>
<div className="mt-4 pt-4 border-t border-amber-200/50 flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-tight">
<span className="material-symbols-outlined text-xs">verified_user</span>
                    Payment verified by Nearby app
                </div>
</div>
<!-- Impossible to Miss QR Instruction -->
<div className="relative bg-white border-2 border-primary/20 rounded-2xl p-6 text-center space-y-4 overflow-hidden">
<div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
<div className="inline-flex items-center justify-center w-20 h-20 bg-primary/5 rounded-2xl border-2 border-primary/10 text-primary">
<span className="material-symbols-outlined text-5xl">qr_code_scanner</span>
</div>
<div className="space-y-1">
<h5 className="font-bold text-on-surface">Scan Shop's QR Code</h5>
<p className="text-sm text-on-surface-variant px-4">Ask the shopkeeper for their UPI QR code to complete your payment.</p>
</div>
<div className="flex items-center justify-center gap-2 text-primary font-bold text-xs uppercase tracking-widest bg-primary/5 py-2 rounded-lg">
<span className="animate-pulse w-2 h-2 rounded-full bg-primary"></span>
                    Waiting for payment
                </div>
</div>
</section>
</main>
<!-- Fixed Bottom Action Area -->
<div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-surface-container-high z-40">
<div className="max-w-md mx-auto space-y-3">
<button className="shine-effect w-full bg-gradient-to-br from-primary to-blue-700 text-on-primary font-bold py-4 px-6 rounded-xl shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-3 group" onclick="document.getElementById('success-modal').classList.remove('hidden')">
<span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: ''FILL' 1' }}>check_circle</span>
                Mark as Paid &amp; Notify Shop
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
<p className="text-[10px] text-center text-on-surface-variant font-medium uppercase tracking-tighter">Only click after completing payment at the store</p>
</div>
</div>
<!-- Full-Screen Receipt Modal (Show Receipt Toggle) -->
<div className="hidden fixed inset-0 z-[70] bg-black/60 backdrop-blur-md flex items-center justify-center p-4" id="receipt-modal">
<div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
<div className="bg-primary p-6 text-white text-center">
<div className="flex justify-between items-center mb-4">
<span className="text-xs font-bold opacity-75 uppercase">Merchant Receipt</span>
<button className="material-symbols-outlined" onclick="document.getElementById('receipt-modal').classList.add('hidden')">close</button>
</div>
<p className="text-xs opacity-75 mb-1">To be presented to</p>
<h3 className="text-2xl font-bold">Artisan Pantry</h3>
</div>
<div className="p-8 relative">
<!-- Decorative zig-zag edge -->
<div className="absolute -top-1 left-0 right-0 h-1 bg-[radial-gradient(circle,white_2px,transparent_0)] bg-[length:8px_8px] repeat-x"></div>
<div className="text-center mb-8">
<p className="text-sm text-on-surface-variant mb-1">Total Payable</p>
<h2 className="text-5xl font-black text-primary font-headline tracking-tighter">₹450</h2>
</div>
<div className="space-y-4 border-t border-dashed border-outline-variant pt-6">
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Order Date</span>
<span className="font-bold">24 Oct, 2023 • 02:45 PM</span>
</div>
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Order ID</span>
<span className="font-bold">#ORD-8821</span>
</div>
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Items</span>
<span className="font-bold">03 (Organic, Fresh)</span>
</div>
</div>
<div className="mt-8 pt-6 border-t border-surface-container flex flex-col items-center gap-3">
<div className="px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold flex items-center gap-2">
<span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: ''FILL' 1' }}>check_circle</span>
                        TRUSTED OFFLINE PAYMENT
                    </div>
<p className="text-[10px] text-center text-on-surface-variant leading-tight">This receipt confirms the user's commitment to pay in-person. Please verify funds arrival.</p>
</div>
</div>
<button className="w-full bg-surface-container-high py-5 font-bold text-on-surface border-t border-surface-container-highest" onclick="document.getElementById('receipt-modal').classList.add('hidden')">
                Done
            </button>
</div>
</div>
<!-- Success Modal Overlay -->
<div className="hidden fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-lg animate-in fade-in duration-300" id="success-modal">
<div className="bg-surface-container-lowest w-full max-w-sm rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
<!-- Confetti/Celebration effect placeholder -->
<div className="absolute inset-0 pointer-events-none">
<div className="absolute top-0 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
<div className="absolute top-10 right-1/3 w-3 h-3 bg-amber-400 rotate-45 animate-pulse"></div>
</div>
<div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20 animate-in zoom-in spin-in-12 duration-500">
<span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: ''FILL' 1' }}>check_circle</span>
</div>
<h2 className="text-3xl font-black mb-2 text-on-surface">Payment Shared!</h2>
<p className="text-on-surface-variant text-base mb-8 px-4">Artisan Pantry has been notified of your payment. You're all set to go!</p>
<div className="bg-primary/5 p-6 rounded-2xl text-left mb-8 space-y-3 border border-primary/10">
<div className="flex justify-between text-[10px] font-bold text-primary uppercase tracking-widest">
<span>Transaction Confirmed</span>
<span>#ORD-8821</span>
</div>
<div className="flex justify-between items-end">
<div>
<p className="text-xs text-on-surface-variant">Method</p>
<p className="font-bold text-on-surface">Offline UPI / Cash</p>
</div>
<div className="text-right">
<p className="text-xs text-on-surface-variant">Amount</p>
<p className="text-2xl font-black text-primary font-headline">₹450</p>
</div>
</div>
</div>
<div className="space-y-3">
<button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all" onclick="window.location.reload()">
                    Return to Home
                </button>
<button className="w-full py-3 text-primary font-bold text-sm" onclick="document.getElementById('receipt-modal').classList.remove('hidden')">
                    View Digital Receipt
                </button>
</div>
</div>
</div>
<!-- BottomNavBar -->
<nav className="fixed bottom-0 w-full z-30 rounded-t-2xl bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.06)] border-t border-surface-container">
<div className="flex justify-around items-center w-full px-2 py-3 max-w-md mx-auto">
<a className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 px-4 py-1.5 transition-transform active:scale-90" href="#">
<span className="material-symbols-outlined">storefront</span>
<span className="font-inter text-[11px] font-medium tracking-tight">Shop</span>
</a>
<a className="flex flex-col items-center justify-center text-primary rounded-xl px-4 py-1.5 active:scale-90 transition-transform" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: ''FILL' 1' }}>receipt_long</span>
<span className="font-inter text-[11px] font-medium tracking-tight">Orders</span>
</a>
<a className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 px-4 py-1.5 transition-transform active:scale-90" href="#">
<span className="material-symbols-outlined">account_balance_wallet</span>
<span className="font-inter text-[11px] font-medium tracking-tight">Wallet</span>
</a>
<a className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 px-4 py-1.5 transition-transform active:scale-90" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-inter text-[11px] font-medium tracking-tight">Account</span>
</a>
</div>
</nav>
