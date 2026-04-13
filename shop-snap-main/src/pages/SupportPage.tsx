import { HelpCircle, MessageCircle, Phone, FileText, ChevronRight, Settings, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SupportPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface-container-lowest pb-[90px] font-body text-on-surface theme-emerald">
      {/* TopAppBar */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-black/80 backdrop-blur-xl border-b border-outline-variant/20 px-5 flex items-center h-16 w-full">
        <div className="flex items-center gap-3 w-full">
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-headline font-bold flex-1 tracking-tight">Help Center</h1>
        </div>
      </header>

      {/* Main Container - strictly w-full, no max-w */}
      <main className="w-full px-5 py-6 space-y-6">
        {/* Support Options Bento */}
        <section className="bg-white dark:bg-surface-container rounded-3xl p-5 shadow-sm border border-outline-variant/10">
          <h2 className="text-xl font-headline font-extrabold mb-2">Need assistance?</h2>
          <p className="text-[13px] text-on-surface-variant leading-relaxed mb-6">
            Get instant support for your orders, report missing items, or contact nearby shops directly.
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={() => window.open('https://api.whatsapp.com/send?phone=', '_blank')} className="w-full bg-primary text-white rounded-2xl min-h-[56px] px-5 flex items-center justify-start gap-4 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20 tap-scale">
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold text-[15px]">Chat with Support</span>
              <span className="bg-white/20 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ml-auto">Faster</span>
            </button>
            <button onClick={() => window.location.href = 'tel:+1234567890'} className="w-full bg-surface-container-high dark:bg-[#1a1a1a] text-on-surface rounded-2xl min-h-[56px] px-5 flex items-center justify-start gap-4 active:scale-[0.98] transition-transform tap-scale">
              <Phone className="w-5 h-5" />
              <span className="font-semibold text-[15px]">Call Helpline</span>
            </button>
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="space-y-3">
          <h3 className="font-headline font-bold text-lg px-2">Common Topics</h3>
          <div className="bg-white dark:bg-surface-container rounded-3xl overflow-hidden border border-outline-variant/10 shadow-sm">
            {[
              { icon: <FileText className="w-5 h-5 text-secondary dark:text-secondary-fixed" />, title: "Track My Order", desc: "Live status of ongoing deliveries", action: () => navigate("/orders") },
              { icon: <HelpCircle className="w-5 h-5 text-amber-500" />, title: "Refunds & Cancellations", desc: "Process and timelines", action: () => alert("Refunds are handled by each store individually.") },
              { icon: <Settings className="w-5 h-5 text-primary" />, title: "Account Settings", desc: "Update profile & preferences", action: () => navigate("/profile") },
              { icon: <Info className="w-5 h-5 text-tertiary" />, title: "Shopkeeper Registration", desc: "How to list your store", action: () => navigate("/register") }
            ].map((faq, i) => (
              <button 
                key={i} 
                onClick={faq.action}
                className="w-full flex items-center justify-between p-5 border-b border-outline-variant/10 last:border-b-0 active:bg-surface-container-high transition-colors tap-scale min-h-[72px]"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 bg-surface-container-low rounded-full flex items-center justify-center">
                    {faq.icon}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold">{faq.title}</h4>
                    <p className="text-[12px] text-on-surface-variant mt-0.5">{faq.desc}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-on-surface-variant/50" />
              </button>
            ))}
          </div>
        </section>

        <p className="text-center text-[11px] text-on-surface-variant font-medium pt-4 pb-2 uppercase tracking-widest">
          App Version 1.0.4
        </p>
      </main>

      {/* Note: In the actual application, App.tsx renders the BottomNav globally. 
          If you intend to enforce the rigid bottom bar here as requested by rule 4 independently,
          we omit our standard layout limits and provide the exact required CSS bottom-0 footprint. 
          The padding-bottom on the wrapping div prevents occlusion. */}
    </div>
  );
};

export default SupportPage;
