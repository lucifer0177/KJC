import React from "react";
import { ArrowUpRight } from "lucide-react";

interface CollectionCardsProps {
  onSelectCollection: (category: string) => void;
}

export default function CollectionCards({ onSelectCollection }: CollectionCardsProps) {
  const collections = [
    {
      id: "necklaces",
      categoryName: "Necklaces",
      itemCount: "48 curated items",
      background: "bg-[#0b1b38]",
      vector: (
        <svg viewBox="0 0 120 140" className="w-[100px] h-[115px] text-[#D9C7A0]" fill="none" stroke="currentColor">
          <ellipse cx="60" cy="50" rx="32" ry="32" strokeWidth="0.8"/>
          <ellipse cx="60" cy="50" rx="20" ry="20" fill="rgba(217, 199, 160, 0.08)" strokeWidth="0.5"/>
          <rect x="55" y="82" width="10" height="30" fill="rgba(172, 150, 102, 0.15)" strokeWidth="0.5"/>
          <ellipse cx="60" cy="114" rx="14" ry="8" fill="rgba(217, 199, 160, 0.05)" strokeWidth="0.5"/>
          <circle cx="60" cy="50" r="8" fill="rgba(217, 199, 160, 0.25)" strokeWidth="0.8"/>
        </svg>
      )
    },
    {
      id: "earrings",
      categoryName: "Earrings",
      itemCount: "72 curated items",
      background: "bg-[#0c2246]",
      vector: (
        <svg viewBox="0 0 120 140" className="w-[100px] h-[115px] text-[#D9C7A0]" fill="none" stroke="currentColor">
          <circle cx="60" cy="60" r="28" strokeWidth="0.8"/>
          <circle cx="60" cy="60" r="16" fill="rgba(172, 150, 102, 0.1)" strokeWidth="0.5"/>
          <path d="M60 32 C40 32 32 50 32 60 C32 80 45 88 60 88 C75 88 88 80 88 60 C88 50 80 32 60 32z" stroke="rgba(217, 199, 160, 0.25)" fill="none" strokeWidth="0.5"/>
          <circle cx="40" cy="60" r="5" fill="rgba(217, 199, 160, 0.2)" strokeWidth="0.5"/>
          <circle cx="80" cy="60" r="5" fill="rgba(217, 199, 160, 0.2)" strokeWidth="0.5"/>
          <path d="M48 32 L32 24 M72 32 L88 24" strokeWidth="0.8"/>
          <circle cx="32" cy="24" r="3" fill="currentColor"/>
          <circle cx="88" cy="24" r="3" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: "bangles",
      categoryName: "Bracelets", // Maps to Bangles / Bracelets product category
      label: "Bangles",
      itemCount: "36 curated items",
      background: "bg-[#0b1e3d]",
      vector: (
        <svg viewBox="0 0 120 140" className="w-[100px] h-[115px] text-[#D9C7A0]" fill="none" stroke="currentColor">
          <rect x="20" y="55" width="80" height="30" rx="15" strokeWidth="0.8" fill="rgba(217, 199, 160, 0.05)"/>
          <rect x="30" y="63" width="60" height="14" rx="7" fill="rgba(172, 150, 102, 0.15)" strokeWidth="0.5"/>
          <circle cx="45" cy="70" r="5" fill="rgba(217, 199, 160, 0.22)" strokeWidth="0.5"/>
          <circle cx="60" cy="70" r="5" fill="rgba(217, 199, 160, 0.3)" strokeWidth="0.5"/>
          <circle cx="75" cy="70" r="5" fill="rgba(217, 199, 160, 0.22)" strokeWidth="0.5"/>
        </svg>
      )
    },
    {
      id: "rings",
      categoryName: "Rings",
      itemCount: "54 curated items",
      background: "bg-[#07172f]",
      vector: (
        <svg viewBox="0 0 120 140" className="w-[100px] h-[115px] text-[#D9C7A0]" fill="none" stroke="currentColor">
          <circle cx="60" cy="70" r="22" strokeWidth="0.8" fill="none"/>
          <circle cx="60" cy="70" r="12" fill="rgba(217, 199, 160, 0.1)" strokeWidth="0.5"/>
          <polygon points="60,58 66,66 60,74 54,66" fill="rgba(172, 150, 102, 0.2)" strokeWidth="0.5"/>
          <rect x="50" y="92" width="20" height="8" rx="4" fill="rgba(217, 199, 160, 0.12)" strokeWidth="0.5"/>
        </svg>
      )
    }
  ];

  return (
    <section className="bg-[#FAF7F2] py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D9C7A0]/20" id="shop-by-collection">
      <div className="max-w-7xl mx-auto space-y-14">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#AC9666] font-cinzel font-bold">Curated for You</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-4.5xl font-light text-[#061F46] tracking-wider uppercase">
            Shop by <span className="font-serif italic text-[#AC9666] normal-case">Collection</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-[#D9C7A0] mx-auto mt-4" />
        </div>

        {/* Collections Grid - Responsive layout 1 to 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col) => (
            <div 
              key={col.id}
              onClick={() => onSelectCollection(col.categoryName)}
              className="group cursor-pointer select-none bg-[#061F46] hover:bg-[#102B5A] border border-[#D9C7A0]/25 hover:border-[#D9C7A0]/70 rounded-xs overflow-hidden relative shadow-md transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between h-[360px]"
              id={`col-card-${col.id}`}
            >
              {/* Graphic container with scaling on hover */}
              <div className={`w-full flex-1 flex items-center justify-center ${col.background} group-hover:scale-103 transition-transform duration-700 relative`}>
                <div className="absolute inset-0 bg-neutral-950/15 group-hover:opacity-0 transition-opacity duration-300" />
                <div className="transform group-hover:scale-105 duration-500">
                  {col.vector}
                </div>
              </div>

              {/* Text Information bar at the bottom with linear overlay */}
              <div className="p-6 bg-gradient-to-t from-[#061F46] via-[#061F46]/95 to-[#061F46]/90 border-t border-[#D9C7A0]/15 space-y-3 relative z-10 flex flex-col justify-end">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl font-light tracking-widest text-[#FAF7F2] uppercase">
                    {col.label || col.categoryName}
                  </h3>
                  <div className="w-7 h-7 rounded-full bg-white/5 border border-[#D9C7A0]/30 flex items-center justify-center text-[#D9C7A0] group-hover:bg-[#D9C7A0] group-hover:text-[#061F46] transition-all duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                <p className="text-[10px] tracking-[0.2em] text-[#D9C7A0] font-cinzel font-light pl-0.5 uppercase">
                  {col.itemCount}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
