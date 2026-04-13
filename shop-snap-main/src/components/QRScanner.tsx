import { useState, useRef, useEffect } from "react";
import { X, Camera, Image as ImageIcon } from "lucide-react";
import jsQR from "jsqr";
import { useNavigate } from "react-router-dom";

export function QRScanner({ onClose }: { onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let stream: MediaStream;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("Camera access denied or unavailabe");
      }
    };

    startCamera();

    const scanInt = setInterval(() => {
      if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imgData.data, imgData.width, imgData.height);
            if (code) {
              clearInterval(scanInt);
              const qrData = code.data;
              if (qrData.includes('/shop/')) {
                  const shopRoute = qrData.substring(qrData.indexOf('/shop/'));
                  navigate(shopRoute);
              } else {
                  navigate(`/scan/${encodeURIComponent(qrData)}`);
              }
              onClose();
            }
          }
        }
      }
    }, 500);

    return () => {
      clearInterval(scanInt);
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [navigate, onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl flex justify-between items-center px-6 py-4">
        <button onClick={onClose} className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-3 rounded-full scale-100 active:opacity-80 flex items-center justify-center">
          <span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-2xl">close</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50 font-headline tracking-tight">Scan QR</h1>
        <button className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-3 rounded-full scale-100 active:opacity-80 flex items-center justify-center">
          <span className="material-symbols-outlined text-slate-900 dark:text-slate-100 text-2xl">flashlight_on</span>
        </button>
      </header>

      {/* Main Canvas: Full Screen Viewfinder */}
      <main className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Viewfinder Background (Actual Video Stream) */}
        <div className="absolute inset-0 z-0 bg-black">
          {error ? (
            <div className="absolute inset-0 flex items-center justify-center text-white p-4 text-center">{error}</div>
          ) : (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          )}
          <canvas ref={canvasRef} className="hidden" />
          {/* Darkened Overlays for Focus */}
          <div className="absolute inset-0 glass-background"></div>
        </div>

        {/* Scanning Interface Container */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-sm px-8 pt-10">
          {/* Tooltip */}
          <div className="mb-8 px-4 py-2 bg-primary text-white rounded-xl shadow-lg shadow-primary/30 flex items-center gap-2 animate-bounce mt-10">
            <span className="material-symbols-outlined text-sm">qr_code_2</span>
            <span className="text-sm font-semibold">Align QR code here</span>
          </div>

          {/* Scanning Frame */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80">
            {/* Clear window in the center */}
            <div className="absolute inset-0 bg-transparent rounded-2xl border-4 border-white/40 shadow-[0_0_0_4000px_rgba(0,0,0,0.6)]"></div>
            
            {/* Corner styling injected via direct style because standard Tailwind utility classes for border limits depend on config */}
            <div className="absolute -top-1 -left-1 w-10 h-10 border-t-[5px] border-l-[5px] border-primary rounded-tl-2xl"></div>
            <div className="absolute -top-1 -right-1 w-10 h-10 border-t-[5px] border-r-[5px] border-primary rounded-tr-2xl"></div>
            <div className="absolute -bottom-1 -left-1 w-10 h-10 border-b-[5px] border-l-[5px] border-primary rounded-bl-2xl"></div>
            <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-[5px] border-r-[5px] border-primary rounded-br-2xl"></div>

            {/* Scanning Line */}
            <div className="absolute left-2 right-2 h-1 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_15px_rgba(255,255,255,1)] opacity-90 z-20 animate-[pulse_2s_ease-in-out_infinite_alternate]" style={{ top: '50%' }}></div>
          </div>

          {/* Instruction Text */}
          <div className="text-center mt-12 space-y-6">
            <p className="text-white/90 font-medium text-base tracking-wide drop-shadow-lg">
              Scanning for shop details...
            </p>
            {/* Accessibility Option: Enlarged for thumb reach */}
            <button className="mx-auto px-8 py-4 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/20 text-white font-bold flex items-center gap-3 hover:bg-white/30 transition-all active:scale-95 shadow-xl mt-4">
              <span className="material-symbols-outlined text-2xl">image</span>
              <span className="font-label">Upload from Gallery</span>
            </button>
          </div>
        </div>

        {/* Recent Shops Peek */}
        <div className="absolute bottom-32 left-0 w-full px-6 z-20">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white/70 text-xs font-bold uppercase tracking-widest">Recent Shops</span>
              <button className="text-blue-400 text-xs font-bold">View All</button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-1 no-scrollbar">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-white text-xl">local_cafe</span>
                </div>
                <span className="text-[10px] text-white/80 font-medium">Brewed</span>
              </div>
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-white text-xl">shopping_basket</span>
                </div>
                <span className="text-[10px] text-white/80 font-medium">Mart Plus</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
