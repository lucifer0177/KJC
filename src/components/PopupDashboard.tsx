import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, TrendingUp, Gift, Mail, ArrowRight } from "lucide-react";

interface PopupDashboardProps {
  onEnterStore: () => void;
}

export default function PopupDashboard({ onEnterStore }: PopupDashboardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(86400); // 24H countdown in seconds

  useEffect(() => {
    // Check local storage so we only show on first load
    const popDismissed = localStorage.getItem("kiara_pop_dismissed");
    if (!popDismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Countdown timer logic
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 86400));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return {
      h: hours.toString().padStart(2, "0"),
      m: minutes.toString().padStart(2, "0"),
      s: seconds.toString().padStart(2, "0")
    };
  };

  const handleDismiss = () => {
    localStorage.setItem("kiara_pop_dismissed", "true");
    setIsOpen(false);
    onEnterStore();
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    // Auto coupon welcome token
    setTimeout(() => {
      handleDismiss();
    }, 2500);
  };

  const time = formatTime(timeLeft);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          id="popup-container"
        >
          {/* Blur background */}
          <motion.div
            className="absolute inset-0 bg-[#061F46]/50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            id="popup-backdrop"
          />

          {/* Interactive Vault Card */}
          <motion.div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm glass-panel text-white shadow-2xl flex flex-col md:flex-row border border-[#D9C7A0]/30"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            id="popup-card"
          >
            {/* Left Column: Visual Showcase */}
            <div className="relative w-full md:w-1/2 h-64 md:h-auto min-h-[300px] flex flex-col justify-end p-8 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop')" }}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F46] via-[#061F46]/50 to-transparent" />
              
              <div className="relative z-10 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] bg-[#D9C7A0]/20 text-[#D9C7A0] border border-[#D9C7A0]/30 font-cinzel tracking-widest uppercase">
                  <Sparkles className="w-3 animate-spin text-[#D9C7A0]" />
                  Maison Masterpiece
                </span>
                <h3 className="text-2xl font-cinzel leading-tight font-medium tracking-widest text-[#D9C7A0]">Sovereign Dome Ring</h3>
                <p className="text-xs text-[#FAF7F2]/80 max-w-md font-sans">Bold chunky gold contours with incredible mirror finish, 100% waterproof and sweatproof for daily wear.</p>
              </div>
            </div>

            {/* Right Column: Interaction, Timer, Newsletter */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between space-y-6 bg-[#061F46]/95">
              {/* Close Button */}
              <button 
                className="absolute top-4 right-4 text-[#D9C7A0] hover:text-white transition duration-200"
                onClick={handleDismiss}
                id="close-popup-btn"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#D9C7A0] font-cinzel font-semibold">Fine Jewelry Atelier</p>
                <h2 className="text-3xl font-cinzel text-white tracking-widest leading-none">KIARA JEWELS</h2>
                <p className="text-xs text-[#FAF7F2]/75 font-light leading-relaxed font-sans">
                  Welcome to Kiara Jewels CBE, Coimbatore. Join our exclusive inner vault circle to acquire the original 18K Gold PVD Waterproof and Anti-Tarnish collections.
                </p>
              </div>

              {/* Countdown panel */}
              <div className="glass-panel p-4 rounded-sm space-y-2 border border-[#D9C7A0]/20">
                <div className="flex justify-between items-center text-[10px] text-[#D9C7A0] tracking-wider uppercase font-cinzel">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <TrendingUp className="w-3.5 h-3.5" /> Welcome Patron Promotion Ending
                  </span>
                  <span className="animate-pulse bg-red-800 text-white rounded px-1.5 py-0.5 text-[8px] font-sans">LOCKED</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center text-white">
                  <div className="bg-[#061F46] px-3 py-1.5 rounded-sm border border-[#D9C7A0]/10">
                    <div className="text-lg font-cinzel text-[#D9C7A0] font-semibold">{time.h}</div>
                    <div className="text-[8px] uppercase tracking-widest text-[#D9C7A0]/50 font-cinzel">Hours</div>
                  </div>
                  <div className="bg-[#061F46] px-3 py-1.5 rounded-sm border border-[#D9C7A0]/10">
                    <div className="text-lg font-cinzel text-[#D9C7A0] font-semibold">{time.m}</div>
                    <div className="text-[8px] uppercase tracking-widest text-[#D9C7A0]/50 font-cinzel">Mins</div>
                  </div>
                  <div className="bg-[#061F46] px-3 py-1.5 rounded-sm border border-[#D9C7A0]/10">
                    <div className="text-lg font-cinzel text-[#D9C7A0] font-semibold">{time.s}</div>
                    <div className="text-[8px] uppercase tracking-widest text-[#D9C7A0]/50 font-cinzel">Secs</div>
                  </div>
                </div>
              </div>

              {/* Form Option with Email Collection */}
              <div className="space-y-3">
                {!isSubscribed ? (
                  <form onSubmit={handleSubscribe} className="space-y-3" id="vault-invite-form">
                    <div className="flex items-center gap-1.5 text-xs text-[#D9C7A0] font-sans">
                      <p className="text-xs">Acquire <strong className="text-white">10% OFF</strong> with checkout coupon code <strong className="text-white hover:underline">KIARA10</strong></p>
                    </div>
                    
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center pr-3 pointer-events-none text-white/30">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        required
                        className="w-full pl-10 pr-24 py-3 bg-[#061F46] rounded-sm border border-[#D9C7A0]/30 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9C7A0]"
                        placeholder="Enter email to reveal code"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        id="popup-email"
                      />
                      <button
                        type="submit"
                        className="absolute right-1 top-1 bottom-1 px-4 bg-[#D9C7A0] text-[#061F46] hover:bg-white font-cinzel font-semibold text-[10px] transition duration-150 flex items-center gap-1"
                        id="popup-submit-btn"
                      >
                        Acquire <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <motion.div
                    className="text-center p-4 rounded-sm bg-[#D9C7A0]/10 border border-[#D9C7A0]/30 space-y-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-[#D9C7A0] font-cinzel text-sm tracking-widest font-semibold">✨ WELCOME PRIVILEGE GRANTED</p>
                    <p className="text-xs text-[#FAF7F2]/80 font-sans">Apply coupon code <strong className="text-[#D9C7A0]">KIARA10</strong> on checkout for instant 10% cash discount!</p>
                  </motion.div>
                )}
              </div>

              <div className="text-center">
                <button
                  onClick={handleDismiss}
                  className="text-[10px] text-white/40 hover:text-[#D9C7A0] underline tracking-widest uppercase cursor-pointer transition font-cinzel"
                  id="enter-showroom-btn"
                >
                  Enter Showroom Direct
                </button>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
