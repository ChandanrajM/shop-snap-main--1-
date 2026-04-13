
<!-- TopAppBar -->
<header className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center px-6 py-4 w-full">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
<div className="flex flex-col">
<span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant font-medium">Delivery to</span>
<h1 className="font-headline font-bold text-lg text-on-surface leading-tight">Your Current Location</h1>
</div>
</div>
<button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors tap-scale">
<span className="material-symbols-outlined text-on-surface" data-icon="search">search</span>
</button>
</header>
<main className="px-5 space-y-8 mt-4">
<!-- Hero: Scan Shop QR Section -->
<section className="relative overflow-hidden rounded-2xl bg-primary p-8 flex flex-col items-center justify-center text-center shadow-2xl shadow-primary/20">
<div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
<div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary-fixed/20 rounded-full blur-2xl"></div>
<div className="relative z-10 space-y-6 w-full">
<div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto shadow-inner">
<span className="material-symbols-outlined text-white text-4xl" data-icon="qr_code_scanner">qr_code_scanner</span>
</div>
<div>
<h2 className="font-headline text-3xl text-white font-extrabold tracking-tight">Scan Shop QR</h2>
<p className="font-body text-white/80 text-sm mt-2 max-w-[260px] mx-auto">Instant checkout starts with a scan.</p>
</div>
<button className="w-full bg-white text-primary font-headline font-extrabold px-8 py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                Open Camera
                <span className="material-symbols-outlined text-xl" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</section>
<!-- Recently Visited -->
<section className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline text-lg font-bold text-on-surface">Recently Scanned</h3>
<button className="text-primary font-label text-sm font-semibold hover:underline">View All</button>
</div>
<div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
<!-- Shop Mini Card 1 -->
<button className="flex-shrink-0 flex flex-col items-center gap-2 bg-white p-3 rounded-2xl shadow-sm border border-outline-variant/30 min-w-[120px] tap-scale">
<div className="relative">
<img className="w-16 h-16 rounded-xl object-cover" data-alt="Interior of a modern boutique grocery store" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Q-xH0qAVvTdyBEAIsMpWSsVCXGVw_kYBa3Pqf_XWz_qKEtDaf_AqSuhzD2BaJMY6sSu3UT3QjJsfyXVkIVW3bc8FXfnWMKRTDjge4_m7HIZCqiFAIQOC_-ZedD_CTO3MDJ7qXMiq2DEr-jHHqNQsn5OZRxuVgOTQlL05fpFEkDO2RGk97n-E-rCqfzi4FeiQ7KVry9SdvEh8463WdM4jw7rGZiAcaxceJv8QaTIaTSTo0Zo2j__Ca9o5HLk3gDyoJK1uPkrtnwU"/>
<div className="absolute -bottom-1 -right-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
<span className="material-symbols-outlined text-[14px]" data-icon="bolt" style={{ fontVariationSettings: ''FILL' 1' }}>bolt</span>
</div>
</div>
<div className="text-center w-full">
<p className="font-label text-xs font-bold text-on-surface truncate">Artisan Pantry</p>
<p className="font-label text-[10px] text-on-surface-variant">2d ago</p>
</div>
</button>
<!-- Shop Mini Card 2 -->
<button className="flex-shrink-0 flex flex-col items-center gap-2 bg-white p-3 rounded-2xl shadow-sm border border-outline-variant/30 min-w-[120px] tap-scale">
<div className="relative">
<img className="w-16 h-16 rounded-xl object-cover" data-alt="Close up of fresh sourdough bread loaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaMASBR3soIy9YtVokJa-c7FYUNX-RkT8a5oO3TG4rEWpd3ynGeVmjvHk0tTPv7hBR4XcyLzJ9-70jhG8qwiDBqF3_MALPhMugcKSpoKrNlCCRuU_BQJGdqSdYMdp1xQhJNMgYug-roLq_8p0KeQ1peNrOviSa2Pe3cUkpeft1nPe2vLy9JW1asIrGJiWUVKE4yJJq-vzVXD2MgFNtC5aWYop8H3mVFEXNKe3AnrjwxHIqdwm_2CbPaKiTo7hjtznd9d0S4-tVA9s"/>
<div className="absolute -bottom-1 -right-1 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
<span className="material-symbols-outlined text-[14px]" data-icon="bolt" style={{ fontVariationSettings: ''FILL' 1' }}>bolt</span>
</div>
</div>
<div className="text-center w-full">
<p className="font-label text-xs font-bold text-on-surface truncate">The Flour Mill</p>
<p className="font-label text-[10px] text-on-surface-variant">Yesterday</p>
</div>
</button>
</div>
</section>
<!-- Categories -->
<section className="space-y-4">
<h3 className="font-headline text-lg font-bold text-on-surface">Explore</h3>
<div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">
<button className="flex flex-col items-center gap-2 flex-shrink-0 tap-scale">
<div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary transition-all">
<span className="material-symbols-outlined text-2xl" data-icon="local_grocery_store">local_grocery_store</span>
</div>
<span className="font-label text-xs font-medium text-on-surface-variant">Grocery</span>
</button>
<button className="flex flex-col items-center gap-2 flex-shrink-0 tap-scale">
<div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary transition-all">
<span className="material-symbols-outlined text-2xl" data-icon="medical_services">medical_services</span>
</div>
<span className="font-label text-xs font-medium text-on-surface-variant">Pharmacy</span>
</button>
<button className="flex flex-col items-center gap-2 flex-shrink-0 tap-scale">
<div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary transition-all">
<span className="material-symbols-outlined text-2xl" data-icon="edit_note">edit_note</span>
</div>
<span className="font-label text-xs font-medium text-on-surface-variant">Stationery</span>
</button>
<button className="flex flex-col items-center gap-2 flex-shrink-0 tap-scale">
<div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary transition-all">
<span className="material-symbols-outlined text-2xl" data-icon="bakery_dining">bakery_dining</span>
</div>
<span className="font-label text-xs font-medium text-on-surface-variant">Bakery</span>
</button>
<button className="flex flex-col items-center gap-2 flex-shrink-0 tap-scale">
<div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center text-primary transition-all">
<span className="material-symbols-outlined text-2xl" data-icon="liquor">liquor</span>
</div>
<span className="font-label text-xs font-medium text-on-surface-variant">Drinks</span>
</button>
</div>
</section>
<!-- Nearby Shops -->
<section className="space-y-4">
<div className="flex items-center justify-between">
<h3 className="font-headline text-lg font-bold text-on-surface">Shops Near You</h3>
<span className="bg-secondary-fixed text-on-secondary-container text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">Live Map</span>
</div>
<div className="space-y-4">
<!-- Shop Card 1 -->
<div className="bg-white rounded-2xl overflow-hidden flex shadow-sm border border-outline-variant/20 tap-scale">
<img className="w-24 h-28 object-cover" data-alt="Stalls of fresh organic vegetables" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6kepXKEFSqK8lVLE5Lk0yu18r3Xwnp4qPtfU6j_o1xZleGWVOXhmByphCse1OTAjM7eWRaDP3D4YMnSD9fJWUmyWEvgNtc44jOKczs7aJZvA1MQ7O05GoRg3xkaAD-EDUMgdwb3auGNp_OAbaVSdrjyDeG5qO1vRQqXD2LJNKIVX42i6cJgky2Ap3KodZLlrGP0YBqri8NUtpKV1tQNgzhQZbgsOALMSPP79YsRIhGld7sqCM9oxic2TF4PWmUTGY2d1hCraeuhc"/>
<div className="p-4 flex-1 flex flex-col justify-between">
<div>
<div className="flex justify-between items-start mb-1">
<h4 className="font-headline font-bold text-on-surface text-sm">Green Valley Organics</h4>
<span className="text-secondary text-[10px] font-bold flex items-center">
<span className="w-1.5 h-1.5 bg-secondary rounded-full mr-1 animate-pulse"></span> OPEN
                            </span>
</div>
<p className="font-body text-[11px] text-on-surface-variant">Gourmet Grocery</p>
</div>
<div className="flex items-center gap-4 border-t border-outline-variant/10 pt-2">
<div className="flex items-center font-bold text-on-surface text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-primary" data-icon="near_me">near_me</span>
                            200m
                        </div>
<div className="flex items-center text-on-surface-variant text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-yellow-500" data-icon="star" style={{ fontVariationSettings: ''FILL' 1' }}>star</span>
                            4.8
                        </div>
</div>
</div>
</div>
<!-- Shop Card 2 -->
<div className="bg-white rounded-2xl overflow-hidden flex shadow-sm border border-outline-variant/20 tap-scale">
<img className="w-24 h-28 object-cover" data-alt="Modern pharmacy interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIFMXPKu2jrrl_HfRhdvfRz8tP9_vKr3ixIaly3oFOmwoyKpoj5U68In8qA1tJdf13G8mIJks1__rcKoV6odTR0JKHoi1jjYrdzcHroncu9svhfuPxhTFLHAFLui7OhLWmCCekwXUo47lAhuWmc8_koQ82_0GvE4tLkXyY0SlMJCCPvx9RpVV0H32ymufq2cFLaLh2wPm2PuM7DHZhHOQJLrP693rE-hfygL0plbv0ZdRYGXZNt-bxLcn9iigLO6jql0qeUjhzXEY"/>
<div className="p-4 flex-1 flex flex-col justify-between">
<div>
<div className="flex justify-between items-start mb-1">
<h4 className="font-headline font-bold text-on-surface text-sm">Wellness First Pharmacy</h4>
<span className="text-secondary text-[10px] font-bold flex items-center">
<span className="w-1.5 h-1.5 bg-secondary rounded-full mr-1 animate-pulse"></span> OPEN
                            </span>
</div>
<p className="font-body text-[11px] text-on-surface-variant">Medicine • Health</p>
</div>
<div className="flex items-center gap-4 border-t border-outline-variant/10 pt-2">
<div className="flex items-center font-bold text-on-surface text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-primary" data-icon="near_me">near_me</span>
                            450m
                        </div>
<div className="flex items-center text-on-surface-variant text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-yellow-500" data-icon="star" style={{ fontVariationSettings: ''FILL' 1' }}>star</span>
                            4.9
                        </div>
</div>
</div>
</div>
<!-- Shop Card 3 -->
<div className="bg-white rounded-2xl overflow-hidden flex shadow-sm border border-outline-variant/20 opacity-70 tap-scale">
<img className="w-24 h-28 object-cover grayscale" data-alt="Interior of a closed stationary shop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjccmZDubXVaJFumruFo9AjgaFnj5qiE5uJHqRtbGvI0OuKIDIbpq2sdxr4t4VpkSLLXSsPtLRLTEgysKkDbIWw_uMYygtqAKQTFgTsyXTWf13FbVvrAfnQO5vQy6jGNTFBybD4iRuNhwwgNoh65bZwYolNqtKFRU16dLrducVV281ksqLDK68kZqsghh6NTA9Y_K4fZre6e_-g7BWGRBIdNtPMuaXi4jl2NfpWewrqYcXNMry2wJUQwImTccvs8JSmKrEGK6P7ew"/>
<div className="p-4 flex-1 flex flex-col justify-between">
<div>
<div className="flex justify-between items-start mb-1">
<h4 className="font-headline font-bold text-on-surface text-sm">Ink &amp; Paper Co.</h4>
<span className="text-error text-[10px] font-bold flex items-center">
<span className="w-1.5 h-1.5 bg-error rounded-full mr-1"></span> CLOSED
                            </span>
</div>
<p className="font-body text-[11px] text-on-surface-variant">Stationery</p>
</div>
<div className="flex items-center gap-4 border-t border-outline-variant/10 pt-2">
<div className="flex items-center font-bold text-on-surface text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-primary" data-icon="near_me">near_me</span>
                            1.2km
                        </div>
<div className="flex items-center text-on-surface-variant text-xs">
<span className="material-symbols-outlined text-sm mr-1 text-yellow-500" data-icon="star" style={{ fontVariationSettings: ''FILL' 1' }}>star</span>
                            4.5
                        </div>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Primary FAB -->
<div className="fixed bottom-24 right-6 md:hidden">
<button className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_12px_24px_rgba(0,62,199,0.3)] hover:scale-105 active:scale-90 transition-all duration-200">
<span className="material-symbols-outlined text-3xl" data-icon="qr_code_scanner">qr_code_scanner</span>
</button>
</div>
