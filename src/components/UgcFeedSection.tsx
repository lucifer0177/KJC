import React, { useRef, useState, useEffect } from "react";
import { Product } from "../types.js";
import { ALL_NEW_ARRIVALS_PRODUCTS } from "../lib/newArrivalsData.js";
import { MessageCircle, ShoppingBag, ShoppingCart, Check, ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import CartBlastEffect from "./CartBlastEffect.tsx";

interface UgcFeedSectionProps {
  onSelectProduct: (productId: string) => void;
  onAddToCartDirect: (product: Product, qty?: number, e?: React.MouseEvent) => void;
}

interface UgcItem {
  productId: string;
  instagramHandle: string;
  sceneClass: string;
  fallbackName: string;
  fallbackPrice: number;
  illustration: React.ReactNode;
}

export default function UgcFeedSection({ onSelectProduct, onAddToCartDirect }: UgcFeedSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [addedItemName, setAddedItemName] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  // Configure UGC feed items mapped to actual product IDs
  const ugcItems: UgcItem[] = [
    {
      productId: "prod-pendant-1",
      instagramHandle: "@priya.styles",
      sceneClass: "bg-gradient-to-br from-[#c8a882] via-[#8b6040] to-[#4a2e18]",
      fallbackName: "Classic Solitaire Diamond Pendant",
      fallbackPrice: 999,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#f5dcc8" opacity="0.9"/>
          <rect x="50" y="70" width="40" height="55" rx="6" fill="#c4885a" opacity="0.9"/>
          <rect x="48" y="72" width="12" height="45" rx="4" fill="#b07848" opacity="0.8"/>
          <rect x="80" y="72" width="12" height="45" rx="4" fill="#b07848" opacity="0.8"/>
          <rect x="55" y="123" width="14" height="55" rx="4" fill="#3a2010"/>
          <rect x="72" y="123" width="14" height="55" rx="4" fill="#3a2010"/>
          <rect x="88" y="96" width="18" height="22" rx="3" fill="#ffffff" opacity="0.85"/>
          <rect x="88" y="96" width="18" height="5" rx="2" fill="#b07848"/>
          <ellipse cx="70" cy="42" rx="22" ry="14" fill="#2a1208" opacity="0.9"/>
          <circle cx="70" cy="75" r="4" fill="#D9C7A0" opacity="0.95"/>
          <path d="M60 74 Q70 80 80 74" stroke="#D9C7A0" strokeWidth="1.2" fill="none"/>
        </svg>
      )
    },
    {
      productId: "prod-earrings-hoop",
      instagramHandle: "@meghna.c",
      sceneClass: "bg-gradient-to-br from-[#b8c4cc] via-[#8898a8] to-[#5a6878]",
      fallbackName: "Sleek Ribbon Twist Hoop Earrings",
      fallbackPrice: 899,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#e8c8a8" opacity="0.9"/>
          <rect x="52" y="70" width="36" height="52" rx="5" fill="#6878a0" opacity="0.9"/>
          <rect x="50" y="72" width="11" height="44" rx="4" fill="#586890" opacity="0.8"/>
          <rect x="80" y="72" width="11" height="44" rx="4" fill="#586890" opacity="0.8"/>
          <rect x="56" y="120" width="13" height="55" rx="4" fill="#2a2a3a"/>
          <rect x="72" y="120" width="13" height="55" rx="4" fill="#2a2a3a"/>
          <rect x="30" y="170" width="80" height="4" rx="2" fill="#888" opacity="0.6"/>
          <rect x="38" y="154" width="64" height="16" rx="2" fill="#444" opacity="0.5"/>
          <ellipse cx="70" cy="43" rx="21" ry="16" fill="#5a3820" opacity="0.9"/>
          <circle cx="51" cy="60" r="3" fill="#D9C7A0"/>
          <circle cx="89" cy="60" r="3" fill="#D9C7A0"/>
        </svg>
      )
    },
    {
      productId: "prod-bracelets-chain",
      instagramHandle: "@lakshmi.vibes",
      sceneClass: "bg-gradient-to-br from-[#a8c4a0] via-[#708870] to-[#3a5840]",
      fallbackName: "Dainty Paperclip Link Chain Bracelet",
      fallbackPrice: 799,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#f0d0b0" opacity="0.9"/>
          <rect x="52" y="70" width="36" height="55" rx="5" fill="#e8a040" opacity="0.9"/>
          <rect x="50" y="72" width="11" height="46" rx="4" fill="#d08028"/>
          <rect x="80" y="72" width="11" height="46" rx="4" fill="#d08028"/>
          <rect x="56" y="123" width="13" height="55" rx="4" fill="#1a1209"/>
          <rect x="72" y="123" width="13" height="55" rx="4" fill="#1a1209"/>
          <path d="M50 80 Q30 100 32 120" stroke="#8a5020" strokeWidth="4" fill="none" strokeLinecap="round"/>
          <rect x="20" y="118" width="20" height="26" rx="3" fill="#8a5020"/>
          <ellipse cx="70" cy="42" rx="22" ry="16" fill="#1a0c04"/>
          <path d="M88 38 Q100 30 92 50" stroke="#1a0c04" strokeWidth="5" fill="none"/>
          <rect x="50" y="108" width="10" height="3" rx="1.5" fill="#D9C7A0"/>
        </svg>
      )
    },
    {
      productId: "prod-pendant-2",
      instagramHandle: "@ananya.gold",
      sceneClass: "bg-gradient-to-br from-[#d4b89a] via-[#a88060] to-[#6a4830]",
      fallbackName: "Heart Lock Golden Pendant",
      fallbackPrice: 899,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <rect x="50" y="10" width="40" height="55" rx="20" fill="none" stroke="#D9C7A0" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5"/>
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#fbd8b8" opacity="0.9"/>
          <rect x="53" y="70" width="34" height="52" rx="5" fill="#c06050" opacity="0.9"/>
          <rect x="51" y="72" width="11" height="44" rx="4" fill="#a04840"/>
          <rect x="79" y="72" width="11" height="44" rx="4" fill="#a04840"/>
          <rect x="57" y="120" width="13" height="55" rx="4" fill="#2a1810"/>
          <rect x="71" y="120" width="13" height="55" rx="4" fill="#2a1810"/>
          <path d="M90 86 Q108 70 105 58" stroke="#fbd8b8" strokeWidth="8" fill="none" strokeLinecap="round"/>
          <ellipse cx="70" cy="42" rx="22" ry="16" fill="#1a0804"/>
          <path d="M50 48 Q38 70 44 95" stroke="#1a0804" strokeWidth="6" fill="none"/>
          <path d="M90 48 Q102 70 96 95" stroke="#1a0804" strokeWidth="6" fill="none"/>
          <path d="M58 75 Q70 85 82 75" stroke="#D9C7A0" strokeWidth="1.5" fill="none"/>
          <polygon points="70,82 74,89 70,92 66,89" fill="#D9C7A080" stroke="#D9C7A0" strokeWidth="0.8"/>
        </svg>
      )
    },
    {
      productId: "prod-tulip-1",
      instagramHandle: "@kavi.everyday",
      sceneClass: "bg-gradient-to-br from-[#e8c89a] via-[#c8a070] to-[#885028]",
      fallbackName: "Kiara Enchanted Tulip Blossom Bracelet",
      fallbackPrice: 1399,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <circle cx="70" cy="30" r="40" fill="#D9C7A0" opacity="0.12"/>
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#f2c898" opacity="0.9"/>
          <rect x="52" y="70" width="36" height="54" rx="5" fill="#e8d090" opacity="0.9"/>
          <rect x="50" y="72" width="11" height="46" rx="4" fill="#c8b070"/>
          <rect x="80" y="72" width="11" height="46" rx="4" fill="#c8b070"/>
          <rect x="56" y="122" width="13" height="56" rx="4" fill="#4a3820"/>
          <rect x="72" y="122" width="13" height="56" rx="4" fill="#4a3820"/>
          <ellipse cx="70" cy="42" rx="22" ry="16" fill="#3a1a08"/>
          <path d="M90 38 Q110 24 105 45 Q118 30 110 52" stroke="#3a1a08" strokeWidth="6" fill="none"/>
          <circle cx="51" cy="116" r="4" fill="none" stroke="#D9C7A0" strokeWidth="2"/>
        </svg>
      )
    },
    {
      productId: "prod-earrings-stud",
      instagramHandle: "@sneha.reads",
      sceneClass: "bg-gradient-to-br from-[#c0a8c8] via-[#906880] to-[#5a3848]",
      fallbackName: "Premium Cubic Zirconia Daily Studs",
      fallbackPrice: 399,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <rect x="0" y="100" width="140" height="4" fill="#c0a0c8" opacity="0.3"/>
          <rect x="0" y="130" width="140" height="4" fill="#c0a0c8" opacity="0.2"/>
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#f4d4c0" opacity="0.9"/>
          <rect x="52" y="70" width="36" height="54" rx="5" fill="#8060a8" opacity="0.9"/>
          <rect x="50" y="72" width="11" height="44" rx="4" fill="#684890" opacity="0.8"/>
          <rect x="80" y="72" width="11" height="44" rx="4" fill="#684890" opacity="0.8"/>
          <rect x="56" y="122" width="13" height="56" rx="4" fill="#201828"/>
          <rect x="72" y="122" width="13" height="56" rx="4" fill="#201828"/>
          <rect x="60" y="93" width="28" height="20" rx="2" fill="#f0e0a0" opacity="0.85"/>
          <line x1="74" y1="93" x2="74" y2="113" stroke="#c0a050" strokeWidth="0.5"/>
          <ellipse cx="70" cy="42" rx="22" ry="16" fill="#3a1818"/>
          <path d="M48 42 Q38 58 42 80" stroke="#3a1818" strokeWidth="6" fill="none"/>
          <circle cx="51" cy="60" r="2.5" fill="#D9C7A0"/>
          <circle cx="89" cy="60" r="2.5" fill="#D9C7A0"/>
        </svg>
      )
    },
    {
      productId: "prod-earrings-pearl",
      instagramHandle: "@divya.travels",
      sceneClass: "bg-gradient-to-br from-[#a8d4e4] via-[#6898b8] to-[#3a5878]",
      fallbackName: "Korean Glass Shell Pearl Drops",
      fallbackPrice: 699,
      illustration: (
        <svg className="absolute bottom-0 opacity-95 pointer-events-none drop-shadow-md" width="140" height="230" viewBox="0 0 140 230" fill="none">
          <circle cx="70" cy="20" r="35" fill="#ffe080" opacity="0.15"/>
          <ellipse cx="70" cy="52" rx="20" ry="22" fill="#f8cca0" opacity="0.9"/>
          <rect x="52" y="70" width="36" height="50" rx="5" fill="#48a8c8" opacity="0.9"/>
          <rect x="50" y="72" width="11" height="42" rx="4" fill="#3888a8"/>
          <rect x="80" y="72" width="11" height="42" rx="4" fill="#3888a8"/>
          <rect x="56" y="118" width="13" height="60" rx="4" fill="#f0d090"/>
          <rect x="72" y="118" width="13" height="60" rx="4" fill="#f0d090"/>
          <ellipse cx="70" cy="42" rx="22" ry="16" fill="#2a1008"/>
          <path d="M90 36 Q115 18 112 42 Q120 28 115 54" stroke="#2a1008" strokeWidth="7" fill="none"/>
          <path d="M58 76 Q70 82 82 76" stroke="#D9C7A0" strokeWidth="1.2" fill="none"/>
          <path d="M60 80 Q70 88 80 80" stroke="#AC9666" strokeWidth="1" fill="none"/>
          <circle cx="70" cy="88" r="3" fill="#D9C7A0"/>
        </svg>
      )
    }
  ];

  // Resolve dynamic products from database store or fallback
  const getProductData = (item: UgcItem): { product: Product; name: string; price: number; image: string } => {
    const found = ALL_NEW_ARRIVALS_PRODUCTS.find(p => p.id === item.productId);
    if (found) {
      return {
        product: found,
        name: found.name,
        price: found.price,
        image: found.images[0] || ""
      };
    }
    // Deep fallback construct
    const mockProduct: Product = {
      id: item.productId,
      name: item.fallbackName,
      slug: item.productId,
      category: item.productId.includes("pendant") ? "Pendants" : item.productId.includes("earring") ? "Earrings" : "Bracelets",
      price: item.fallbackPrice,
      rating: 4.8,
      images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=300&auto=format&fit=crop"],
      description: "Artisanal fine jewelry hand-molded with protective gold coatings.",
      specifications: {},
      careInstructions: "",
      certifications: [],
      variants: [],
      seo: { title: "", description: "", keywords: [] },
      createdAt: ""
    };
    return {
      product: mockProduct,
      name: item.fallbackName,
      price: item.fallbackPrice,
      image: ""
    };
  };

  // Drag listeners
  const startDrag = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX);
    if (trackRef.current) {
      setScrollStart(trackRef.current.scrollLeft);
    }
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    const scrollOffset = startX - e.pageX;
    trackRef.current.scrollLeft = scrollStart + scrollOffset;
  };

  const endDrag = () => {
    setIsDragging(false);
  };

  // Dot update
  const onScrollUpdate = () => {
    if (!trackRef.current) return;
    const cardWidth = 300; // card width + gaps approx
    const idx = Math.min(
      ugcItems.length - 1,
      Math.max(0, Math.round(trackRef.current.scrollLeft / cardWidth))
    );
    setActiveIdx(idx);
  };

  // Side triggers scroll scrollBy
  const scrollTrack = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const cardWidth = 300;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollDirectTo = (idx: number) => {
    if (!trackRef.current) return;
    const cardWidth = 300;
    trackRef.current.scrollTo({ left: idx * cardWidth, behavior: "smooth" });
  };

  // Add item and toast callback
  const [addingId, setAddingId] = useState<string | null>(null);

  const handleAddToCartClick = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setAddingId(p.id);
    onAddToCartDirect(p, 1, e);
    setAddedItemName(p.name);
    setShowToast(true);

    setTimeout(() => {
      setAddingId(null);
    }, 2000);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <section className="py-20 bg-[#FAF7F2] border-b border-[#D9C7A0]/25 select-none font-sans" id="ugc-shoppable-feed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#AC9666] font-cinzel font-semibold flex items-center justify-center gap-3">
            <span className="w-8 h-[0.5px] bg-[#AC9666]" />
            Community
            <span className="w-8 h-[0.5px] bg-[#AC9666]" />
          </div>
          <h2 className="font-serif text-3.5xl sm:text-4.5xl md:text-5xl font-light text-[#061F46] tracking-wide leading-tight">
            Styled By <em className="italic text-[#AC9666] font-serif pr-1">You.</em>
          </h2>
          <p className="text-xs sm:text-sm text-[#7a6a4a] tracking-wide font-light max-w-lg mx-auto leading-relaxed">
            Real women. Real looks. All gold-worthy.<br />
            Tag <strong className="text-[#AC9666] font-medium">@KiaraJewels</strong> on Instagram to get featured.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel px-4 sm:px-0">
          
          {/* Scroll Navigation Arrows */}
          <button 
            onClick={() => scrollTrack("left")}
            className="absolute left-[-16px] md:left-[-24px] top-1/2 transform -translate-y-24 z-10 w-11 h-11 bg-[#061F46] text-[#D9C7A0] hover:text-[#061F46] hover:bg-[#D9C7A0] border border-[#D9C7A0]/20 flex items-center justify-center rounded-xs transition-all duration-300 shadow-xl opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 cursor-pointer hidden sm:flex"
            aria-label="Scroll Carousel Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button 
            onClick={() => scrollTrack("right")}
            className="absolute right-[-16px] md:right-[-24px] top-1/2 transform -translate-y-24 z-10 w-11 h-11 bg-[#061F46] text-[#D9C7A0] hover:text-[#061F46] hover:bg-[#D9C7A0] border border-[#D9C7A0]/20 flex items-center justify-center rounded-xs transition-all duration-300 shadow-xl opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 cursor-pointer hidden sm:flex"
            aria-label="Scroll Carousel Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Carousel Track */}
          <div 
            ref={trackRef}
            onMouseDown={startDrag}
            onMouseMove={onDrag}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onScroll={onScrollUpdate}
            className={`flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 select-none cursor-${isDragging ? "grabbing" : "grab"}`}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {ugcItems.map((item, index) => {
              const resData = getProductData(item);
              const isAdded = addingId === resData.product.id;

              return (
                <div 
                  key={index}
                  className="flex-shrink-0 w-[260px] sm:w-[280px] snap-start bg-white border border-[#D9C7A0]/15 overflow-hidden group shadow-xs transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg rounded-xs"
                >
                  {/* Photo area */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#061F46]">
                    
                    {/* Stylized background scene */}
                    <div className={`w-full h-full ${item.sceneClass} flex items-center justify-center relative transition-transform duration-700 ease-out group-hover:scale-105`}>
                      {item.illustration}
                    </div>

                    {/* Hover shop overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061F46]/85 via-transparent to-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                      <span className="text-[10px] text-white/80 tracking-widest font-mono mb-2 flex items-center gap-1.5">
                        <Instagram className="w-3.5 h-3.5 text-[#D9C7A0]" />
                        {item.instagramHandle}
                      </span>
                      <button 
                        onClick={() => onSelectProduct(resData.product.id)}
                        className="inline-flex items-center gap-1.5 bg-[#D9C7A0] hover:bg-[#F0E6D2] text-[#061F46] border-none px-4 py-2 font-cinzel text-[10px] tracking-widest uppercase font-bold cursor-pointer transition-all duration-300 w-fit"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Shop the Look
                      </button>
                    </div>
                  </div>

                  {/* Product card below photo */}
                  <div className="p-4 border-t border-[#D9C7A0]/20 flex items-center justify-between gap-3 bg-white">
                    <div 
                      onClick={() => onSelectProduct(resData.product.id)}
                      className="flex items-center gap-3 cursor-pointer min-w-0 flex-1"
                    >
                      {/* Product thumbnail */}
                      <div className="w-11 h-11 border border-[#D9C7A0]/15 bg-[#FAF7F2] flex items-center justify-center shrink-0 overflow-hidden rounded-xs">
                        {resData.image ? (
                          <img 
                            src={resData.image} 
                            alt={resData.name} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <span className="text-xs text-[#AC9666] font-serif">K</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-[13px] sm:text-[14px] text-[#061F46] font-normal truncate uppercase tracking-wider">{resData.name}</p>
                        <p className="font-sans text-[12px] font-semibold text-[#AC9666]">₹{resData.price.toLocaleString("en-IN")}</p>
                      </div>
                    </div>

                    {/* Add button */}
                    <CartBlastEffect>
                      <button
                        onClick={(e) => handleAddToCartClick(resData.product, e)}
                        className={`w-9 h-9 flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer rounded-xs ${
                          isAdded
                            ? "bg-[#AC9666] text-white"
                            : "bg-[#061F46] text-[#D9C7A0] hover:bg-[#D9C7A0] hover:text-[#061F46]"
                        }`}
                        aria-label="Quick Add Item in Look"
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                      </button>
                    </CartBlastEffect>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex gap-1.5 justify-center mt-8">
          {ugcItems.map((_, i) => (
            <button 
              key={i}
              onClick={() => scrollDirectTo(i)}
              className="w-6 h-6 flex items-center justify-center cursor-pointer border-none relative bg-transparent"
              aria-label={`Carousel page dot ${i + 1}`}
            >
              <span className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                i === activeIdx 
                  ? "bg-[#AC9666] scale-110" 
                  : "bg-[#D9C7A0]/45 hover:bg-[#AC9666]/50"
              }`} />
            </button>
          ))}
        </div>

        {/* Instagram CTA Bottom block */}
        <div className="mt-14 pt-8 border-t border-[#D9C7A0]/15 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-[#7a6a4a] tracking-wider font-light">
            Share your signature look using hashtag <strong className="text-[#061F46] font-semibold">#KiaraGirl</strong> — our showroom team picks and redeems the best feature every week ✨
          </p>
          <a 
            href="https://www.instagram.com/kiarajewels" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#AC9666] text-[#AC9666] hover:bg-[#AC9666] hover:text-white bg-transparent px-6 py-2.5 font-cinzel text-[11px] tracking-widest uppercase font-bold transition-all duration-300 shrink-0"
          >
            <Instagram className="w-4 h-4" />
            Follow @KiaraJewels
          </a>
        </div>
      </div>

      {/* Floating look addition Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 animate-fade-in-up bg-[#061F46] border-l-[3.5px] border-[#D9C7A0] text-white py-3.5 px-6 shadow-2xl flex items-center gap-3 font-sans rounded-xs" id="ugc-toast">
          <Check className="w-5 h-5 text-[#D9C7A0] shrink-0" />
          <span className="text-xs tracking-wider">
            &quot;{addedItemName}&quot; successfully added to your cart selection!
          </span>
        </div>
      )}
    </section>
  );
}
