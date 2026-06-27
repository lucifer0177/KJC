import React from "react";
import { Heart, Mail, MessageCircle, Instagram } from "lucide-react";
import BrandLogo from "./BrandLogo.tsx";

interface FooterSectionProps {
  onNavTo: (view: "home" | "catalog" | "about" | "wishlist" | "cart" | "support") => void;
}

export default function FooterSection({ onNavTo }: FooterSectionProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e0c07] text-[#FAF7F2] border-t border-[#D9C7A0]/20 py-20 px-6 sm:px-12 md:px-16 relative" id="designer-footer-brand">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Foot top row elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Logo Brand information */}
          <div className="lg:col-span-2 space-y-5">
            <div 
              className="flex items-center cursor-pointer py-1 shrink-0"
              onClick={() => onNavTo("home")}
            >
              <BrandLogo className="h-14 sm:h-16" />
            </div>
            <p className="text-xs sm:text-sm text-[#FAF7F2]/60 font-sans font-light leading-relaxed max-w-sm tracking-wide">
              Handcrafted, certified hallmark jewellery born from the heritage goldsmith traditions of Coimbatore, delivered directly across India with love and premium care.
            </p>
          </div>

          {/* Col 1: Shop Categories */}
          <div className="space-y-4">
            <h3 className="font-cinzel text-xs tracking-[0.2em] text-[#D9C7A0] font-bold">Shop</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#FAF7F2]/65 font-sans font-light">
              <li>
                <button onClick={() => onNavTo("catalog")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Necklaces & Pendants
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("catalog")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Studs & Drop Earrings
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("catalog")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Elegant Bangles
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("catalog")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Statement Rings
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("catalog")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Coimbatore Elite Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Help Guides */}
          <div className="space-y-4">
            <h3 className="font-cinzel text-xs tracking-[0.2em] text-[#D9C7A0] font-bold">Help</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#FAF7F2]/65 font-sans font-light">
              <li>
                <button onClick={() => onNavTo("support")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Shipping Information
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("support")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Returns & Exchange
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("support")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Care Guidelines
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("support")} className="hover:text-[#D9C7A0] transition cursor-pointer">
                  FAQ Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Connect Links */}
          <div className="space-y-4">
            <h3 className="font-cinzel text-xs tracking-[0.2em] text-[#D9C7A0] font-bold">Connect</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#FAF7F2]/65 font-sans font-light">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#D9C7A0] transition cursor-pointer">
                  Instagram Stories
                </a>
              </li>
              <li>
                <a href="https://wa.me/919025903384" target="_blank" rel="noreferrer" className="hover:text-[#D9C7A0] transition cursor-pointer">
                  WhatsApp Helpline
                </a>
              </li>
              <li>
                <button onClick={() => onNavTo("about")} className="hover:text-[#D9C7A0] text-left transition cursor-pointer">
                  About Our Founders
                </button>
              </li>
              <li>
                <button onClick={() => onNavTo("support")} className="hover:text-[#D9C7A0] text-left transition cursor-pointer">
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Foot divider bottom bar */}
        <div className="pt-8 border-t border-[#D9C7A0]/15 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-[#FAF7F2]/40 font-sans tracking-wide">
            © {currentYear} Kiara Jewels, Coimbatore. Proudly shipping across India.
          </p>
          <div className="flex gap-4 items-center">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-8 h-8 rounded-full bg-[#D9C7A0]/5 hover:bg-[#D9C7A0] text-[#D9C7A0] hover:text-[#061F46] border border-[#D9C7A0]/30 flex items-center justify-center transition-all duration-300 pointer-events-auto"
              aria-label="Visit Kiara Jewels on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://wa.me/919025903384" 
              target="_blank" 
              rel="noreferrer" 
              className="w-8 h-8 rounded-full bg-[#D9C7A0]/5 hover:bg-[#D9C7A0] text-[#D9C7A0] hover:text-[#061F46] border border-[#D9C7A0]/30 flex items-center justify-center transition-all duration-300 pointer-events-auto"
              aria-label="Contact Kiara Jewels Support on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button 
              onClick={() => onNavTo("support")} 
              className="w-8 h-8 rounded-full bg-[#D9C7A0]/5 hover:bg-[#D9C7A0] text-[#D9C7A0] hover:text-[#061F46] border border-[#D9C7A0]/30 flex items-center justify-center transition-all duration-300 pointer-events-auto cursor-pointer"
              aria-label="Send Email to Kiara Jewels Support"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
