import React, { useState } from "react";
import { ArrowRight, MessageCircle, Gift, Sparkles } from "lucide-react";

interface GiftingSectionProps {
  onSelectCategory: (category: string) => void;
  onSelectCollection: (collection: string) => void;
  onSelectView: (view: string) => void;
}

export default function GiftingSection({ onSelectCategory, onSelectCollection, onSelectView }: GiftingSectionProps) {
  const [clickAlertText, setClickAlertText] = useState<string | null>(null);

  const handleTileClick = (title: string) => {
    // Map of gifting tiles to active website category routing & filters
    if (title === "For the Graduate") {
      onSelectCategory("Pendants");
    } else if (title === "Everyday Office Essentials") {
      onSelectCategory("Earrings");
    } else if (title === "For Your Best Friend") {
      onSelectCategory("Tulip Bracelets");
    } else if (title === "Under ₹999") {
      onSelectCategory("Bracelets");
    } else {
      onSelectView("catalog");
    }

    setClickAlertText(`Entering Gifting Showroom: ${title}`);
    setTimeout(() => {
      setClickAlertText(null);
    }, 2000);
  };

  // WhatsApp Consultation direct handle
  const handleWhatsAppConsultation = () => {
    const phoneNumber = "9025903384";
    const message = "Hello Kiara Jewels, I would like to setup a personal gift consultation support query to discover the perfect present fine jewelry masterpiece.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-22 bg-[#061F46] border-b border-[#D9C7A0]/20 select-none font-sans" id="gifting-destination">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#D9C7A0] font-cinzel font-semibold flex items-center justify-center gap-3">
            <span className="w-8 h-[0.5px] bg-[#D9C7A0]" />
            Gifting
            <span className="w-8 h-[0.5px] bg-[#D9C7A0]" />
          </div>
          <h2 className="font-serif text-3.5xl sm:text-4.5xl md:text-5xl font-light text-white tracking-wide leading-tight">
            The <em className="italic text-[#D9C7A0] font-serif pr-1">Perfect</em> Present.
          </h2>
          <p className="text-xs sm:text-sm text-[#AC9666] tracking-wide font-light max-w-lg mx-auto leading-relaxed">
            Gifts for every moment. Don't know what to get? We do.<br />
            Shop by curated milestone celebration.
          </p>
        </div>

        {/* Gifting Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-[#D9C7A0]/10 p-1 border border-[#D9C7A0]/20 shadow-2xl">
          
          {/* Tile 1: For the Graduate (Wide) */}
          <div 
            onClick={() => handleTileClick("For the Graduate")}
            className="group relative overflow-hidden cursor-pointer aspect-[4/3] md:col-span-2 md:aspect-[16/7] bg-[#102B5A] border-t-2 border-transparent hover:border-[#D9C7A0] transition-all duration-500"
          >
            {/* Geometric Pattern Overlay */}
            <div className="absolute inset-0 z-10 opacity-15 pointer-events-none bg-[radial-gradient(#D9C7A0_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Visual Vector Illustration area */}
            <div className="absolute inset-0 z-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none">
              <svg width="220" height="140" viewBox="0 0 220 140" fill="none" className="opacity-30 drop-shadow-lg">
                <polygon points="110,20 180,55 110,70 40,55" fill="#D9C7A0" stroke="#AC9666" strokeWidth="1"/>
                <rect x="105" y="68" width="10" height="45" fill="#AC9666"/>
                <circle cx="110" cy="113" r="14" fill="#AC9666" opacity="0.8"/>
                <line x1="180" y1="55" x2="180" y2="90" stroke="#D9C7A0" strokeWidth="2"/>
                <line x1="180" y1="90" x2="178" y2="108" stroke="#D9C7A0" strokeWidth="1.5"/>
                <line x1="180" y1="90" x2="182" y2="108" stroke="#D9C7A0" strokeWidth="1.5"/>
                <line x1="180" y1="90" x2="175" y2="106" stroke="#D9C7A0" strokeWidth="1.5"/>
                <path d="M50 30 l2 6 l6 2 l-6 2 l-2 6 l-2-6 l-6-2 l6-2z" fill="#D9C7A0" opacity="0.7"/>
                <path d="M170 100 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5z" fill="#D9C7A0" opacity="0.5"/>
                <path d="M30 90 l1 3 l3 1 l-3 1 l-1 3 l-1-3 l-3-1 l3-1z" fill="#D9C7A0" opacity="0.5"/>
              </svg>
            </div>

            {/* Content overlay */}
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#061F46]/95 via-[#061F46]/45 to-transparent flex flex-col justify-end p-6 md:p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-light text-[#FAF7F2] tracking-wide mb-1 transition-colors duration-300 group-hover:text-[#D9C7A0]">
                For the Graduate
              </h3>
              <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-[#AC9666] transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Curated for her big milestone 
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </div>

            <span className="absolute top-4 right-4 z-30 bg-[#D9C7A0] text-[#061F46] text-[8px] uppercase tracking-widest font-bold px-3 py-1.5">
              ✨ Bestseller
            </span>
          </div>

          {/* Tile 2: Everyday Office Essentials */}
          <div 
            onClick={() => handleTileClick("Everyday Office Essentials")}
            className="group relative overflow-hidden cursor-pointer aspect-[4/3] bg-[#102B5A] border-t-2 border-transparent hover:border-[#D9C7A0] transition-all duration-500"
          >
            <div className="absolute inset-0 z-10 opacity-15 pointer-events-none bg-[radial-gradient(#D9C7A0_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="absolute inset-0 z-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none">
              <svg width="140" height="140" viewBox="0 0 140 140" fill="none" className="opacity-30 drop-shadow-lg">
                <rect x="25" y="50" width="90" height="65" rx="6" fill="#102B5A" stroke="#AC9666" strokeWidth="1.5"/>
                <path d="M52 50 V38 Q52 28 70 28 Q88 28 88 38 V50" stroke="#AC9666" strokeWidth="1.5" fill="none"/>
                <line x1="25" y1="80" x2="115" y2="80" stroke="#AC9666" strokeWidth="1" opacity="0.6"/>
                <ellipse cx="70" cy="80" rx="14" ry="5" fill="none" stroke="#D9C7A0" strokeWidth="2"/>
                <circle cx="70" cy="80" r="3" fill="#D9C7A0"/>
                <path d="M30 100 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5z" fill="#D9C7A0" opacity="0.6"/>
              </svg>
            </div>

            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#061F46]/95 via-[#061F46]/45 to-transparent flex flex-col justify-end p-6">
              <h3 className="font-serif text-xl md:text-2xl font-light text-[#FAF7F2] tracking-wide mb-1 transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Everyday Office<br />Essentials
              </h3>
              <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-[#AC9666] transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Subtle. Polished. Hers. 
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </div>
          </div>

          {/* Tile 3: For Your Best Friend */}
          <div 
            onClick={() => handleTileClick("For Your Best Friend")}
            className="group relative overflow-hidden cursor-pointer aspect-[4/3] bg-[#102B5A] border-t-2 border-transparent hover:border-[#D9C7A0] transition-all duration-500"
          >
            <div className="absolute inset-0 z-10 opacity-15 pointer-events-none bg-[radial-gradient(#D9C7A0_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="absolute inset-0 z-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none">
              <svg width="140" height="140" viewBox="0 0 140 140" fill="none" className="opacity-30 drop-shadow-lg">
                <path d="M52 60 Q52 40 70 50 Q88 40 88 60 Q88 80 70 95 Q52 80 52 60Z" fill="#AC966630" stroke="#AC9666" strokeWidth="1.5"/>
                <path d="M60 68 Q60 48 78 58 Q96 48 96 68 Q96 88 78 103 Q60 88 60 68Z" fill="#D9C7A020" stroke="#D9C7A0" strokeWidth="1.5"/>
                <path d="M40 38 l1.5 4.5 l4.5 1.5 l-4.5 1.5 l-1.5 4.5 l-1.5-4.5 l-4.5-1.5 l4.5-1.5z" fill="#D9C7A0"/>
                <path d="M105 95 l1 3 l3 1 l-3 1 l-1 3 l-1-3 l-3-1 l3-1z" fill="#D9C7A0" opacity="0.7"/>
              </svg>
            </div>

            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#061F46]/95 via-[#061F46]/45 to-transparent flex flex-col justify-end p-6">
              <h3 className="font-serif text-xl md:text-2xl font-light text-[#FAF7F2] tracking-wide mb-1 transition-colors duration-300 group-hover:text-[#D9C7A0]">
                For Your<br />Best Friend
              </h3>
              <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-[#AC9666] transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Because she deserves it 
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </div>
          </div>

          {/* Tile 4: Under ₹999 (Wide) */}
          <div 
            onClick={() => handleTileClick("Under ₹999")}
            className="group relative overflow-hidden cursor-pointer aspect-[4/3] md:col-span-2 md:aspect-[16/7] bg-[#102B5A] border-t-2 border-transparent hover:border-[#D9C7A0] transition-all duration-500"
          >
            <div className="absolute inset-0 z-10 opacity-15 pointer-events-none bg-[radial-gradient(#D9C7A0_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="absolute inset-0 z-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none">
              <svg width="220" height="140" viewBox="0 0 220 140" fill="none" className="opacity-30 drop-shadow-lg">
                <rect x="60" y="30" width="100" height="80" rx="6" fill="#102B5A" stroke="#AC9666" strokeWidth="1.5"/>
                <path d="M60 60 H160" stroke="#AC9666" strokeWidth="1" opacity="0.5"/>
                <line x1="110" y1="30" x2="110" y2="110" stroke="#D9C7A0" strokeWidth="2.5"/>
                <path d="M60 60 Q85 45 110 60 Q135 45 160 60" stroke="#D9C7A0" strokeWidth="2" fill="none"/>
                <text x="82" y="92" fontSize="28" fill="#D9C7A0" fontFamily="Cinzel, serif" fontWeight="600" opacity="0.8">₹999</text>
                <path d="M40 28 l2 5 l5 2 l-5 2 l-2 5 l-2-5 l-5-2 l5-2z" fill="#D9C7A0" opacity="0.6"/>
                <path d="M178 100 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5z" fill="#D9C7A0" opacity="0.5"/>
                <path d="M35 90 l1 3 l3 1 l-3 1 l-1 3 l-1-3 l-3-1 l3-1z" fill="#D9C7A0" opacity="0.4"/>
              </svg>
            </div>

            <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#061F46]/95 via-[#061F46]/45 to-transparent flex flex-col justify-end p-6 md:p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-light text-[#FAF7F2] tracking-wide mb-1 transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Under ₹999
              </h3>
              <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-[#AC9666] transition-colors duration-300 group-hover:text-[#D9C7A0]">
                Beautiful gifts, thoughtful budgets 
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </div>

            <span className="absolute top-4 right-4 z-30 bg-[#D9C7A0] text-[#061F46] text-[8px] uppercase tracking-widest font-bold px-3 py-1.5">
              💛 Most Gifted
            </span>
          </div>

        </div>

        {/* CTA consultations bottom block */}
        <div className="mt-16 text-center space-y-6">
          <p className="text-xs sm:text-sm text-[#AC9666] tracking-wider font-light max-w-lg mx-auto leading-relaxed">
            Not sure what is best? Let our Coimbatore atelier design curators suggest the perfect masterpiece.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => onSelectView("catalog")}
              className="w-full sm:w-auto min-w-[180px] bg-[#D9C7A0] hover:bg-[#FAF7F2] text-[#061F46] border-none px-8 py-3.5 font-cinzel text-xs tracking-widest uppercase font-bold cursor-pointer transition-all duration-300 active:scale-98 shadow-md"
            >
              Shop All Gifts
            </button>
            <button 
              onClick={handleWhatsAppConsultation}
              className="w-full sm:w-auto min-w-[180px] bg-transparent hover:bg-[#D9C7A0]/10 text-[#D9C7A0] border border-[#D9C7A0]/45 hover:border-[#D9C7A0] px-8 py-3.5 font-cinzel text-xs tracking-widest uppercase font-semibold cursor-pointer transition-all duration-300 active:scale-98 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#D9C7A0]" />
              Gift Consultation
            </button>
          </div>
        </div>

      </div>

      {/* Floating Alert HUD */}
      {clickAlertText && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in bg-[#FAF7F2] border border-[#D9C7A0]/40 text-[#061F46] py-3 px-6 shadow-xl flex items-center gap-2 font-sans rounded-xs">
          <Sparkles className="w-4 h-4 text-[#AC9666] animate-pulse" />
          <span className="text-xs tracking-wider font-semibold uppercase">{clickAlertText}</span>
        </div>
      )}
    </section>
  );
}
