
<!-- TopAppBar -->
<header className="fixed top-0 w-full z-50 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 w-full shadow-sm shadow-blue-900/5">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-blue-700 dark:text-blue-400" data-icon="storefront">storefront</span>
<h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight font-headline">The Velocity Ledger</h1>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center bg-secondary-container/20 px-3 py-1.5 rounded-full border border-secondary-container/30">
<div className="w-2 h-2 bg-secondary rounded-full mr-2"></div>
<span className="text-[12px] font-bold text-on-secondary-container uppercase tracking-wider">Online</span>
</div>
<span className="material-symbols-outlined text-slate-500 dark:text-slate-400" data-icon="notifications">notifications</span>
</div>
</header>
<main className="pt-24 px-4 space-y-6 max-w-md mx-auto">
<!-- Business Health Bento Grid -->
<section className="grid grid-cols-2 gap-3">
<div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
<p className="text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider mb-1">Today's Revenue</p>
<h2 className="text-2xl font-extrabold text-primary font-headline">$4,280</h2>
<div className="flex items-center mt-2 text-secondary text-xs font-bold">
<span className="material-symbols-outlined text-sm mr-1" data-icon="trending_up">trending_up</span>
                    +12%
                </div>
</div>
<div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
<p className="text-on-surface-variant text-[11px] font-semibold uppercase tracking-wider mb-1">Pending</p>
<h2 className="text-2xl font-extrabold text-on-surface font-headline">$842</h2>
<div className="flex items-center mt-2 text-tertiary text-xs font-bold">
<span className="material-symbols-outlined text-sm mr-1" data-icon="schedule">schedule</span>
                    5 Orders
                </div>
</div>
</section>
<!-- Critical Stock Alerts -->
<section className="bg-tertiary-container/10 p-4 rounded-xl border-l-4 border-tertiary">
<div className="flex justify-between items-center mb-3">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-tertiary" data-icon="warning" style={{ fontVariationSettings: ''FILL' 1' }}>warning</span>
<h3 className="text-sm font-bold text-tertiary uppercase tracking-tight">Critical Stock Alerts</h3>
</div>
<span className="text-[11px] font-bold text-tertiary uppercase underline">Manage</span>
</div>
<div className="space-y-2">
<div className="flex items-center justify-between bg-surface-container-lowest/80 p-3 rounded-lg">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-cover" data-alt="close up of premium organic milk glass bottle with fresh droplets of water on a clean white surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwj8oVoowWvGrcsCxvi49fX-gNovKx-LOW3mTJeKZMur3NUzFTn-acEs_tVJ_RUG4wxS0kQQyjniI3fl_gof2Gw5UQQL77pz1yEJtwQQpV3B23b27bw2AZFopB5KKTpQN2qYj8KrAJTzsXg8B80G5E5iTDJl9iGenAsFCPEOf6bjAEJPk0VOgQuxXpFVZIt_QWS9tUlV5ek_asUGq0keJAQt4XAo-wIhvYbjcWcLtckyM0STesqgLFKVhmvuQFag3ttn-VKMqvt48"/>
</div>
<div>
<p className="text-xs font-bold text-on-surface">Organic Whole Milk</p>
<p className="text-[11px] text-tertiary font-bold">Only 2 units left</p>
</div>
</div>
<button className="bg-tertiary text-white text-[11px] font-bold px-3 py-1.5 rounded-md">Restock</button>
</div>
<div className="flex items-center justify-between bg-surface-container-lowest/80 p-3 rounded-lg">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-cover" data-alt="vibrant fresh red tomatoes on a wooden table with soft morning light from a nearby window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0lOgYXK0r463Hy70KyubGnMv2xO55yAuUR5Asi4Q-r9vBfyCvgc-TF-nXicEoZmdZadlmzXQ-So4zT8i_JAAz2X_yp5-hJV__v610X2gIt0_yxZroYNDDVok1F3GksMIPi8EOTb7y91mmNFQF9PZmeFVtUVq1nNjwk3QgJvU5t7u97ekaNGLQ2I0ECSIDB84wPAB0wUhg7PKGvesKDUfBbv23EEICXWoOPbuYLQjzyr8Grbc9b4hrDN2jMoweVeXVBYCYjknunFM"/>
</div>
<div>
<p className="text-xs font-bold text-on-surface">Cherry Tomatoes 250g</p>
<p className="text-[11px] text-tertiary font-bold">Out of Stock</p>
</div>
</div>
<button className="bg-tertiary text-white text-[11px] font-bold px-3 py-1.5 rounded-md">Restock</button>
</div>
</div>
</section>
<!-- Active Orders Feed -->
<section className="space-y-4">
<div className="flex justify-between items-end">
<h3 className="text-lg font-bold text-on-surface font-headline tracking-tight">Active Orders</h3>
<span className="text-xs font-semibold text-primary">View All History</span>
</div>
<!-- Order Card 1: Ready to Pay -->
<div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/10 relative overflow-hidden">
<div className="absolute top-0 right-0">
<div className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">Ready to Pay</div>
</div>
<div className="flex items-start gap-4 mb-4">
<div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high border-2 border-white shadow-sm">
<img className="w-full h-full object-cover" data-alt="portrait of a young smiling man with a beard wearing a denim jacket in a modern urban setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkWLcNzDYJ2bJi2-eEiw7aCTfFYIoqLnc2nlJPr551RfHr8Tld-2GYJNfw_e5A1pM-UIYzAdeudMVJg-6Hz7qqzn7FXRTkpzibpm-ovIpFTa-ScylNQpK7Bem3ZFcEZzxo0ysdZ4tHMk9J-aTrB0t92N57oviH_jHMBfsQowLG2QFih7khqjK4D9A3mSiLeI9RGByJB4fggHzoB6IQ9v7Aot11C6bBM16jq6-E1yMnHZQxxDFU7bXy17cvuX5Krne3BrZ1LaVMyLI"/>
</div>
<div>
<h4 className="text-sm font-bold text-on-surface">Alex Thompson</h4>
<p className="text-[11px] text-on-surface-variant">Order #9283 • 3 Items</p>
<p className="text-xs font-bold text-primary mt-1">$42.50</p>
</div>
</div>
<div className="flex gap-2">
<button className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-lg" data-icon="check_circle">check_circle</span>
                        Confirm Payment
                    </button>
<button className="w-12 bg-surface-container-high text-on-surface py-3 rounded-xl flex items-center justify-center">
<span className="material-symbols-outlined text-lg" data-icon="more_horiz">more_horiz</span>
</button>
</div>
</div>
<!-- Order Card 2: Preparing -->
<div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/5">
<div className="flex justify-between items-center mb-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high border-2 border-white">
<img className="w-full h-full object-cover" data-alt="close up headshot of a woman with a warm friendly smile and professional attire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKKQFXUAsjO4A1RTeo7DC2xucfY2ogskioo0M4zm4I1Tc9cEFuoc3uKky2edeX37QXDeSHRktCOn71xfMX6FWAHkwJS-D9r_c5Mq1bsfSUaLqp-2UYiyCqDaY3jbn7y5kf6v0b-bA5oZWg2JeuFe5vkdNmFmtYPMkNza8jcttGDXi4BdSif_e9O6vX3KN67Xy8XVBSm0C0w7MMPOQmCAEfrMJUFzCKcVhA60X4v9BXG4zYTcfQA7TmqiGhcbUDK6vamH69h0972UQ"/>
</div>
<div>
<h4 className="text-sm font-bold text-on-surface">Sarah Miller</h4>
<p className="text-[11px] text-on-surface-variant">Order #9284 • 12 Items</p>
</div>
</div>
<div className="text-right">
<p className="text-xs font-bold text-on-surface">$124.00</p>
<p className="text-[10px] text-primary font-bold uppercase tracking-tighter">Preparing</p>
</div>
</div>
<div className="grid grid-cols-2 gap-2">
<button className="bg-secondary-container/30 text-on-secondary-container py-2.5 rounded-lg font-bold text-[12px] flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-base" data-icon="inventory">inventory</span>
                        Packed
                    </button>
<button className="bg-surface-container-high text-on-surface-variant py-2.5 rounded-lg font-bold text-[12px] flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-base" data-icon="edit">edit</span>
                        Edit
                    </button>
</div>
</div>
<!-- Order Card 3: Ready to Pay -->
<div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/10 relative overflow-hidden">
<div className="absolute top-0 right-0">
<div className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">Ready to Pay</div>
</div>
<div className="flex items-start gap-4 mb-4">
<div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high border-2 border-white shadow-sm">
<img className="w-full h-full object-cover" data-alt="portrait of a professional man in his 40s wearing glasses and a crisp white shirt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM1m_2DTkSGFhm_egDsMXck1Yyq0Qfis96gWixXx35vzhnxYd3j-TPhf8MMxOgUe4V1hzMJpbgjFFMijnV4QNpVxmOj8Jj5S5-7ZKkuzB3Hg6Tme5gnJIaufjHy5s8q6lEQHBn91WaCGxtmijToaeIkAu8xrwDCQWozxS4y4AzkYC60OPQMk0kPrfhIgO-MRlw95od_I4hL3Uj_COmCJCJ2uTi2wJe5UEVRxWdaCMgu-VZecpIKJRte_THFKkpr8fHs4xepkeL6GE"/>
</div>
<div>
<h4 className="text-sm font-bold text-on-surface">David Chen</h4>
<p className="text-[11px] text-on-surface-variant">Order #9285 • 1 Item</p>
<p className="text-xs font-bold text-primary mt-1">$8.00</p>
</div>
</div>
<button className="w-full bg-primary text-on-primary py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-lg" data-icon="check_circle">check_circle</span>
                    Confirm Payment
                </button>
</div>
</section>
<!-- Quick Inventory Scan Banner -->
<section className="bg-primary-container p-5 rounded-2xl text-on-primary shadow-xl shadow-primary/10 relative overflow-hidden">
<div className="relative z-10">
<h3 className="text-lg font-bold font-headline mb-1">Quick Inventory Scan</h3>
<p className="text-xs opacity-90 mb-4">Update stock levels instantly using your camera.</p>
<button className="bg-white text-primary px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-2">
<span className="material-symbols-outlined text-base" data-icon="barcode_scanner">barcode_scanner</span>
                    Launch Scanner
                </button>
</div>
<div className="absolute -right-4 -bottom-4 opacity-10">
<span className="material-symbols-outlined text-[120px]" data-icon="inventory_2">inventory_2</span>
</div>
</section>
</main>
<!-- BottomNavBar -->
<nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-t-2xl z-50 pb-safe shadow-[0_-4px_24px_rgba(25,28,29,0.04)]">
<a className="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-xl px-5 py-2" href="#">
<span className="material-symbols-outlined" data-icon="receipt_long" style={{ fontVariationSettings: ''FILL' 1' }}>receipt_long</span>
<span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Orders</span>
</a>
<a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-5 py-2 hover:text-blue-600 dark:hover:text-blue-400 transition-all" href="#">
<span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
<span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Inventory</span>
</a>
<a className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-5 py-2 hover:text-blue-600 dark:hover:text-blue-400 transition-all" href="#">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
<span className="font-['Inter'] text-[11px] font-semibold tracking-wide uppercase mt-1">Settings</span>
</a>
</nav>
