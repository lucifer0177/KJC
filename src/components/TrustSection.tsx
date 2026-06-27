import React from "react";
import { ShieldCheck, Truck, MessageCircle, RefreshCw } from "lucide-react";

export default function TrustSection() {
  const trustCards = [
    {
      id: "hallmark",
      icon: <ShieldCheck className="w-8 h-8 text-[#D9C7A0]" />,
      title: "Hallmark Certified",
      text: "Every individual piece carries strict BIS hallmark standards for purity you can trust.",
    },
    {
      id: "shipping",
      icon: <Truck className="w-8 h-8 text-[#D9C7A0]" />,
      title: "Pan India Delivery",
      text: "Enjoy fully insured, trackable, and safe shipping straight to your doorstep.",
    },
    {
      id: "whatsapp",
      icon: <MessageCircle className="w-8 h-8 text-[#D9C7A0]" />,
      title: "WhatsApp Personal Concierge",
      text: "Connect to browse real-time designs, get pricing, and coordinate orders with ease.",
    },
    {
      id: "returns",
      icon: <RefreshCw className="w-8 h-8 text-[#D9C7A0]" />,
      title: "Easy Exchanges",
      text: "Not fully in love? Avail our hassle-free 7-day exchange window for complete peace of mind.",
    },
  ];

  return (
    <div className="bg-[#061F46] py-16 px-4 sm:px-6 lg:px-8 border-b border-[#D9C7A0]/20" id="brand-trust-reassurance">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 bg-[#D9C7A0]/10 border border-[#D9C7A0]/15">
          {trustCards.map((card, idx) => (
            <div 
              key={card.id}
              className={`p-8 bg-[#061F46] hover:bg-[#0c2246] transition-all duration-300 space-y-4 text-left group border-b md:border-b-0 ${
                idx !== trustCards.length - 1 ? "md:border-r border-[#D9C7A0]/15" : ""
              }`}
              id={`trust-card-${card.id}`}
            >
              <div className="w-12 h-12 rounded-sm bg-white/5 flex items-center justify-center transition-transform duration-300 group-hover:scale-108">
                {card.icon}
              </div>
              <h3 className="font-serif text-lg text-[#FAF7F2] font-normal tracking-wider group-hover:text-[#D9C7A0] transition-colors duration-200">
                {card.title}
              </h3>
              <p className="text-xs text-[#FAF7F2]/70 leading-relaxed font-sans font-light tracking-wide">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
