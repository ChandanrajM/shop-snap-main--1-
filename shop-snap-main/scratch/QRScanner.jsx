
<!-- TopAppBar -->
<header className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl flex justify-between items-center px-6 py-4">
<button className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-3 rounded-full scale-100 active:opacity-80 transition-all flex items-center justify-center">
<span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-2xl" data-icon="close">close</span>
</button>
<h1 className="text-lg font-bold text-slate-900 dark:text-slate-50 font-headline tracking-tight">Scan QR</h1>
<button className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-3 rounded-full scale-100 active:opacity-80 transition-all flex items-center justify-center">
<span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-2xl" data-icon="flashlight_on">flashlight_on</span>
</button>
</header>
<!-- Main Canvas: Full Screen Viewfinder -->
<main className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
<!-- Viewfinder Background -->
<div className="absolute inset-0 z-0">
<img alt="Camera Viewfinder" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7sAFQzwIGSu92wRf5tx6xuqgRW5sOikx4LH8s49rDDLaHqHf-Kc-1HmlLz-m17TkW3QNowHr-xzD4t6yByRfhCZ4XCPnYGn3qeO70m9pm5wb75XoiU2_snv14nTNxXQBPCnj1U1wtgIUiKLEMnNUyP0bUYj4Q1JFuwELeYi0CvA-ssxdquUmT3TSKtjicHyH5Bno9C4-PmOhO5oXmpv2THX-lmUQJKjeSmK2IGHle88FA7gzqfCFhTNbU0iMvhhwxKqRnQSIqPpk"/>
<!-- Darkened Overlays for Focus -->
<div className="absolute inset-0 glass-background"></div>
</div>
<!-- Scanning Interface Container -->
<div className="relative z-10 flex flex-col items-center w-full max-w-sm px-8">
<!-- Tooltip -->
<div className="mb-8 px-4 py-2 bg-primary-container text-white rounded-xl shadow-lg shadow-primary-container/30 flex items-center gap-2 animate-bounce">
<span className="material-symbols-outlined text-sm" data-icon="qr_code_2">qr_code_2</span>
<span className="text-sm font-semibold">Align QR code here</span>
</div>
<!-- Scanning Frame -->
<div className="relative w-72 h-72 sm:w-80 sm:h-80">
<!-- Clear window in the center -->
<div className="absolute inset-0 bg-transparent rounded-2xl border-4 border-white/40 ring-[2000px] ring-black/70"></div>
<!-- High Contrast Corners -->
<!-- Top Left -->
<div className="scanner-frame-corner border-t-5 border-l-5 top-0 left-0 rounded-tl-2xl shadow-[0_0_20px_rgba(0,82,255,1)]"></div>
<!-- Top Right -->
<div className="scanner-frame-corner border-t-5 border-r-5 top-0 right-0 rounded-tr-2xl shadow-[0_0_20px_rgba(0,82,255,1)]"></div>
<!-- Bottom Left -->
<div className="scanner-frame-corner border-b-5 border-l-5 bottom-0 left-0 rounded-bl-2xl shadow-[0_0_20px_rgba(0,82,255,1)]"></div>
<!-- Bottom Right -->
<div className="scanner-frame-corner border-b-5 border-r-5 bottom-0 right-0 rounded-br-2xl shadow-[0_0_20px_rgba(0,82,255,1)]"></div>
<!-- Scanning Line -->
<div className="scanning-line absolute left-2 right-2 h-1 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_15px_rgba(255,255,255,1)] opacity-90 z-20"></div>
</div>
<!-- Instruction Text -->
<div className="text-center mt-12 space-y-6">
<p className="text-white/90 font-medium text-base tracking-wide drop-shadow-lg">
                    Scanning for shop details...
                </p>
<!-- Accessibility Option: Enlarged for thumb reach -->
<button className="mx-auto px-8 py-4 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/20 text-white font-bold flex items-center gap-3 hover:bg-white/30 transition-all active:scale-95 shadow-xl">
<span className="material-symbols-outlined text-2xl" data-icon="image">image</span>
<span className="font-label">Upload from Gallery</span>
</button>
</div>
</div>
<!-- Recent Shops Peek -->
<div className="absolute bottom-32 left-0 w-full px-6 z-20">
<div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">
<div className="flex justify-between items-center mb-3">
<span className="text-white/70 text-xs font-bold uppercase tracking-widest">Recent Shops</span>
<button className="text-blue-400 text-xs font-bold">View All</button>
</div>
<div className="flex gap-4 overflow-x-auto pb-1 no-scrollbar">
<div className="flex flex-col items-center gap-1 flex-shrink-0">
<div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white text-xl" data-icon="local_cafe">local_cafe</span>
</div>
<span className="text-[10px] text-white/80 font-medium">Brewed</span>
</div>
<div className="flex flex-col items-center gap-1 flex-shrink-0">
<div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white text-xl" data-icon="shopping_basket">shopping_basket</span>
</div>
<span className="text-[10px] text-white/80 font-medium">Mart Plus</span>
</div>
<div className="flex flex-col items-center gap-1 flex-shrink-0">
<div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white text-xl" data-icon="restaurant">restaurant</span>
</div>
<span className="text-[10px] text-white/80 font-medium">Urban Eats</span>
</div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar -->
<nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl z-50 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
<div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-1 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="storefront">storefront</span>
<span className="text-[11px] font-bold font-label mt-1">Shop</span>
</div>
<div className="flex flex-col items-center justify-center bg-primary text-white rounded-2xl px-6 py-2 shadow-lg shadow-primary/30 transition-transform active:scale-95">
<span className="material-symbols-outlined text-2xl" data-icon="qr_code_scanner" style={{ fontVariationSettings: ''FILL' 1' }}>qr_code_scanner</span>
<span className="text-[11px] font-bold font-label mt-0.5">Scan</span>
</div>
<div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-1 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="receipt_long">receipt_long</span>
<span className="text-[11px] font-bold font-label mt-1">Orders</span>
</div>
<div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 px-4 py-1 hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="person">person</span>
<span className="text-[11px] font-bold font-label mt-1">Account</span>
</div>
</nav>
<style>
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
