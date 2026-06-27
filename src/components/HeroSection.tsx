import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Diamond, ArrowRight, Shield, Award } from "lucide-react";

interface HeroSectionProps {
  onExploreClick: () => void;
  onCatalogueClick: () => void;
}

export default function HeroSection({ onExploreClick, onCatalogueClick }: HeroSectionProps) {
  const slides = [
    {
      id: 1,
      badge: "NEW ARRIVALS",
      title: "Where Gold Meets Elegance",
      description: "Handcrafted jewellery rooted in Coimbatore tradition, designed for the modern woman. Every piece tells a legacy story of perfection.",
      cta: "Explore Storefront",
      label: "Coimbatore Selection",
      icon: (
        <svg className="w-44 h-44 sm:w-56 sm:h-56 select-none" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Necklace pendant illustration */}
          <circle cx="90" cy="90" r="72" stroke="#D9C7A0" strokeWidth="0.5" strokeDasharray="3 5"/>
          <circle cx="90" cy="90" r="52" stroke="#AC9666" strokeWidth="0.5"/>
          {/* Pendant gem */}
          <polygon points="90,50 115,80 90,110 65,80" fill="#D9C7A030" stroke="#D9C7A0" strokeWidth="1"/>
          <polygon points="90,50 115,80 90,72" fill="#AC966640" stroke="#AC9666" strokeWidth="0.5"/>
          <polygon points="90,50 65,80 90,72" fill="#D9C7A040" stroke="#D9C7A0" strokeWidth="0.5"/>
          <polygon points="90,110 115,80 90,90" fill="#AC966630" stroke="#AC9666" strokeWidth="0.5"/>
          <polygon points="90,110 65,80 90,90" fill="#D9C7A015" stroke="#D9C7A0" strokeWidth="0.5"/>
          {/* Chain dots */}
          <circle cx="90" cy="32" r="3" fill="#D9C7A0"/>
          <circle cx="108" cy="37" r="2" fill="#D9C7A0cc"/>
          <circle cx="122" cy="48" r="2" fill="#D9C7A099"/>
          <circle cx="130" cy="63" r="1.5" fill="#D9C7A066"/>
          <circle cx="72" cy="37" r="2" fill="#D9C7A0cc"/>
          <circle cx="58" cy="48" r="2" fill="#D9C7A099"/>
          <circle cx="50" cy="63" r="1.5" fill="#D9C7A066"/>
          {/* Sparkles */}
          <g fill="#D9C7A0">
            <path d="M140 40 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5z" opacity="0.8"/>
            <path d="M42 120 l1 3 l3 1 l-3 1 l-1 3 l-1-3 l-3-1 l3-1z" opacity="0.6"/>
          </g>
        </svg>
      )
    },
    {
      id: 2,
      badge: "18K WATERPROOF",
      title: "Anti-Tarnish Wear Forever",
      description: "Designed for twenty-four/seven immersion. Perfect stackables configured in our Coimbatore atelier with highly protective 18K solid gold PVD tech.",
      cta: "Browse Waterproof",
      label: "Anti-Tarnish Stack",
      icon: (
        <svg className="w-44 h-44 sm:w-56 sm:h-56 select-none" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Elegant Ring geometry */}
          <circle cx="90" cy="100" r="32" stroke="#AC9666" strokeWidth="1.5" fill="none" />
          <circle cx="90" cy="100" r="24" stroke="#D9C7A0" strokeWidth="0.5" fill="none" />
          {/* Ring setting crown */}
          <polygon points="90,62 108,46 90,30 72,46" fill="#D9C7A040" stroke="#D9C7A0" strokeWidth="1" />
          {/* Side accents radiating */}
          <line x1="90" y1="62" x2="90" y2="68" stroke="#AC9666" strokeWidth="1.5" />
          <circle cx="90" cy="46" r="6" fill="#FAF7F2" stroke="#AC9666" strokeWidth="1" />
          {/* Water droplets/sparkle shapes */}
          <path d="M125,120 Q130,128 125,134 Q120,128 125,120 Z" fill="#D9C7A050" stroke="#D9C7A0" strokeWidth="0.5" />
          <path d="M55,115 Q60,122 55,128 Q50,122 55,115 Z" fill="#D9C7A040" stroke="#D9C7A0" strokeWidth="0.5" />
          <path d="M135 60 l2 5 l5 2 l-5 2 l-2 5 l-2-5 l-5-2 l5-2z" fill="#D9C7A0" opacity="0.7" />
        </svg>
      )
    },
    {
      id: 3,
      badge: "COIMBATORE ELITE",
      title: "Pure Tradition Reimagined",
      description: "Infused with standard solid 22kt aesthetics. Exquisite, hypoallergenic ear drops, exquisite bangles, and premium rings designed for ultimate Indian skin care.",
      cta: "Explore Coimbatore Elite",
      label: "Traditional Craft",
      icon: (
        <svg className="w-44 h-44 sm:w-56 sm:h-56 select-none" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Intricate traditional chandelier pattern */}
          <path d="M45,85 C45,55 135,55 135,85" stroke="#AC9666" strokeWidth="1" strokeDasharray="2 3" />
          <path d="M55,85 Q90,50 125,85" stroke="#D9C7A0" strokeWidth="1" />
          {/* Core chandelier hanging element */}
          <polygon points="90,75 102,95 90,115 78,95" fill="#D9C7A050" stroke="#D9C7A0" strokeWidth="1" />
          <circle cx="90" cy="95" r="5" fill="#AC9666" />
          {/* Little dangling drop beads */}
          <circle cx="65" cy="95" r="2.5" fill="#D9C7A0" />
          <circle cx="115" cy="95" r="2.5" fill="#D9C7A0" />
          <circle cx="90" cy="125" r="3.5" fill="#AC9666" />
          <line x1="90" y1="115" x2="90" y2="121" stroke="#AC9666" strokeWidth="1" />
          <path d="M142 85 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5z" fill="#D9C7A0" opacity="0.8" />
        </svg>
      )
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, slides.length]);

  return (
    <section 
      className="grid grid-cols-1 md:grid-cols-2 min-h-[460px] md:min-h-[580px] bg-[#061F46] border-b border-[#D9C7A0]/20 font-sans relative overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="editorial-splendid-hero"
    >
      {/* Top Brand thin accents */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#AC9666] via-[#D9C7A0]/60 to-[#AC9666] z-20" />

      {/* LEFT SECTION: COPY & CTAs */}
      <div className="bg-[#061F46] flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-24 py-16 sm:py-20 text-left relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-6 max-w-lg"
          >
            {/* Elegant luxury diamond badge heading & eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#102B5A] text-[#D9C7A0] border border-[#D9C7A0]/30 rounded-xs text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase font-cinzel">
              <Diamond className="w-3 h-3 text-[#D9C7A0] animate-pulse" />
              <span>{slides[currentIndex].badge}</span>
            </div>

            {/* Serif High-Style Headings matching design rules */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-light text-[#FAF7F2] leading-[1.12] tracking-wider uppercase">
              {/* Highlight first/second word using elegant golden italic markers */}
              {slides[currentIndex].title.split(" ").map((word, idx) => {
                const isHighlight = idx === 1 || idx === 2;
                return (
                  <span key={idx} className={isHighlight ? "font-serif italic font-light text-[#D9C7A0] pr-2.5 normal-case" : "pr-2.5 lowercase first-letter:uppercase"}>
                    {word}{" "}
                  </span>
                );
              })}
            </h1>

            {/* Editorial subheaders */}
            <p className="text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed tracking-wider font-sans font-light max-w-md">
              {slides[currentIndex].description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4 items-center">
              <button 
                onClick={onExploreClick}
                className="bg-[#D9C7A0] hover:bg-[#FAF7F2] text-[#061F46] font-cinzel text-[11px] sm:text-xs tracking-[0.18em] uppercase font-bold py-3.5 px-7 rounded-sm shadow-md transition-all duration-300 transform active:scale-97 cursor-pointer inline-flex items-center gap-2"
                id="hero-primary-explore"
              >
                <span>{slides[currentIndex].cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={onCatalogueClick}
                className="bg-transparent hover:bg-white/5 text-[#FAF7F2] border border-[#D9C7A0]/45 hover:border-[#FAF7F2] font-cinzel text-[11px] sm:text-xs tracking-[0.18em] uppercase font-semibold py-3.5 px-7 rounded-sm transition-all duration-300 cursor-pointer"
                id="hero-secondary-catalogue"
              >
                View Catalogue
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* RIGHT SECTION: DECORATIVE JEWEL ORNAMENT FRAMEWORK */}
      <div className="bg-[#0a1b38] flex items-center justify-center p-8 sm:p-12 relative overflow-hidden h-[300px] md:h-auto border-t md:border-t-0 md:border-l border-[#D9C7A0]/15">
        
        {/* Dynamic circular orbit rings centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] border border-[#D9C7A0]/15 rounded-full animate-spin" style={{ animationDuration: "120s" }} />
          <div className="absolute w-[184px] h-[184px] sm:w-[244px] sm:h-[244px] border border-dashed border-[#AC9666]/30 rounded-full animate-spin" style={{ animationDuration: "90s", animationDirection: "reverse" }} />
          <div className="absolute w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] border border-[#AC9666]/15 rounded-full" />
        </div>

        {/* Dynamic decorative visual display switching */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.90 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center justify-center"
              id="hero-visual-frame"
            >
              {/* Dynamic Vector Logo/Icon */}
              {slides[currentIndex].icon}

              {/* Dynamic bottom subtitle tag */}
              <p className="font-serif text-sm text-[#D9C7A0] tracking-[0.25em] uppercase mt-4 block">
                {slides[currentIndex].label}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicator Slide Dots */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                currentIndex === idx 
                  ? "w-6 bg-[#D9C7A0]" 
                  : "w-1.5 bg-[#FAF7F2]/30 hover:bg-[#FAF7F2]/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
              id={`hero-dot-${idx}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
