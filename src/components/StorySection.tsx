import React from "react";
import { Quote } from "lucide-react";

export default function StorySection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[440px] border-b border-[#D9C7A0]/20 font-sans" id="brand-story-atelier">
      
      {/* LEFT COLUMN: THE ATELIER GOLD EMBLEM STAMP */}
      <div className="bg-[#061F46] flex items-center justify-center p-12 sm:p-20 relative overflow-hidden border-b md:border-b-0 md:border-r border-[#D9C7A0]/15">
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-x-0 top-1/2 h-[0.5px] bg-[#D9C7A0]/10 pointer-events-none" />
        <div className="absolute inset-y-0 left-1/2 w-[0.5px] bg-[#D9C7A0]/10 pointer-events-none" />

        <div className="relative z-10 p-8 border border-[#D9C7A0]/25 rounded-full flex items-center justify-center bg-[#061F46]/60 backdrop-blur-sm shadow-xl hover:border-[#D9C7A0]/60 transition-all duration-500">
          <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] text-[#D9C7A0]" fill="none" stroke="currentColor">
            <circle cx="100" cy="100" r="88" strokeWidth="0.5"/>
            <circle cx="100" cy="100" r="68" strokeWidth="0.5" strokeDasharray="3 5"/>
            
            <text x="100" y="84" textAnchor="middle" fill="#D9C7A0" fontFamily="'Cinzel', serif" fontSize="13" letterSpacing="4">KIARA</text>
            <text x="100" y="104" textAnchor="middle" fill="#AC9666" fontFamily="'Cinzel', serif" fontSize="10" letterSpacing="6">JEWELS</text>
            <text x="100" y="122" textAnchor="middle" fill="rgba(250, 247, 242, 0.5)" fontFamily="'Poppins', sans-serif" fontSize="7" letterSpacing="3">COIMBATORE</text>
            
            {/* Crown jewel star polygons */}
            <polygon points="100,48 104,58 115,58 106,65 109,76 100,69 91,76 94,65 85,58 96,58" fill="rgba(217, 199, 160, 0.2)" strokeWidth="0.5"/>
            <path d="M50 144 Q100 158 150 144" strokeWidth="0.8" />
          </svg>
        </div>
      </div>

      {/* RIGHT COLUMN: THE STORY TEXT & WRITING */}
      <div className="bg-[#FAF7F2] flex flex-col justify-center px-8 sm:px-16 md:px-20 lg:px-24 py-16 text-left relative">
        {/* Absolute quotation mark decoration */}
        <Quote className="absolute right-12 top-12 w-20 h-20 text-[#D9C7A0]/15 pointer-events-none" />

        <div className="space-y-6 max-w-xl">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#AC9666] font-cinzel font-bold">Our Heritage</p>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-[#061F46] font-light leading-snug tracking-wider">
            Jewellery born from the <br />
            <span className="font-serif italic text-[#AC9666] normal-case">heart of Coimbatore</span>
          </h2>
          
          <p className="text-xs sm:text-sm text-[#3D3D3D] leading-relaxed font-sans font-light tracking-wide">
            At Kiara Jewels, we believe every woman deserves to wear something that makes her feel extraordinary. Our pieces draw from the rich craft traditions of Tamil Nadu — temple motifs, intricate filigree, and timeless forms — reimagined lovingly for today's active, modern lives. From a single delicate stackable ring to custom wedding adornments, we curate with absolute love and deliver securely all across India.
          </p>

          <p className="font-serif text-lg italic text-[#AC9666] tracking-widest pt-2 pl-0.5">
            — Kiara Jewels, Coimbatore
          </p>
        </div>
      </div>

    </section>
  );
}
