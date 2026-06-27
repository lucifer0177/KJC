import React from "react";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export default function FloatingWhatsAppButton({ 
  phoneNumber = "9025903384", 
  message = "Hello Kiara Jewels, I would like to inquire about your curated jewellery collection." 
}: FloatingWhatsAppButtonProps) {
  
  // Format the direct API link
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  const handleChatRedirect = () => {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 select-none font-sans" 
      id="floating-whatsapp-root"
    >
      <button
        onClick={handleChatRedirect}
        className="group relative flex items-center justify-center bg-[#061F46] hover:bg-[#102B5A] text-[#D9C7A0] border border-[#D9C7A0]/45 hover:border-[#D9C7A0] w-14 h-14 rounded-full shadow-2xl transition-all duration-500 hover:-translate-y-1 active:scale-95 cursor-pointer"
        id="floating-whatsapp-trigger"
        aria-label="Direct Chat on WhatsApp"
      >
        {/* Pulsing ring outline decoration */}
        <span className="absolute inset-x-0 inset-y-0 rounded-full border border-[#D9C7A0]/25 scale-105 group-hover:scale-120 opacity-100 group-hover:opacity-0 transition-all duration-700 pointer-events-none animate-ping duration-1500" />
        
        {/* Gold Luxury Accent Indicator Dot - Absolute Top-Right Position */}
        <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]"></span>
        </span>

        {/* WhatsApp Custom SVG (Accurate, Minimal, Clean High-Contrast Gold) */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-6 h-6 fill-current text-[#D9C7A0] group-hover:text-white transition-all duration-300 transform group-hover:scale-108"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.004 2c-5.51 0-9.99 4.49-9.99 10 0 1.96.57 3.84 1.63 5.46L2 22l4.7-.1.23.13C8.42 22.68 10.18 23 12.004 23c5.51 0 9.99-4.49 9.99-10s-4.48-10-9.99-10zm5.82 13.9c-.24.68-1.22 1.25-1.92 1.34-.48.06-1.12.1-3.23-.78-2.7-1.12-4.44-3.87-4.57-4.05-.13-.18-1.07-1.42-1.07-2.71s.68-1.93.92-2.19c.24-.26.54-.33.72-.33.18 0 .36.01.52.02.16.01.38-.06.59.45.22.52.75 1.83.81 1.96.06.13.1.28.01.46-.09.18-.14.29-.28.45-.14.16-.29.36-.42.48-.15.15-.31.31-.13.62.18.31.81 1.34 1.74 2.17.93.83 1.72 1.09 2.03 1.25.31.16.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.86.88 2.18 1.04.32.16.54.24.62.38.08.14.08.81-.16 1.49z" />
        </svg>
      </button>
    </div>
  );
}
