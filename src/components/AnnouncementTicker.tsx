import React from "react";
import { Sparkles, Trophy, ShieldCheck, Truck } from "lucide-react";

const announcements = [
  { text: "FREE EXPRESS SHIPPING ACROSS INDIA", icon: Truck },
  { text: "INAUGURAL LAUNCH: USE CODE KIARA10 FOR 10% OFF", icon: Sparkles },
  { text: "EACH MASTERPIECE ACCOMPANIED BY AN AUTHENTICITY CERTIFICATE", icon: ShieldCheck },
  { text: "CRAFTED BY AWARD-WINNING ROYAL ARTISANS", icon: Trophy },
];

export default function AnnouncementTicker() {
  return (
    <div className="bg-[#0B1B3D] border-y border-[#D9C7A0]/20 py-2.5 overflow-hidden select-none">
      <div className="w-full flex">
        {/* Infinite marquee continuous loop */}
        <div className="flex animate-marquee whitespace-nowrap gap-12 text-[11px] font-cinzel font-medium uppercase tracking-[0.18em] text-white">
          {Array(4)
            .fill(announcements)
            .flat()
            .map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center gap-3 shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#D9C7A0]" />
                  <span className="text-[#D9C7A0]">{item.text.split(":")[0]}</span>
                  {item.text.includes(":") && (
                    <span className="text-white font-semibold">
                      {item.text.substring(item.text.indexOf(":"))}
                    </span>
                  )}
                  <span className="text-white/30 ml-6">•</span>
                </div>
              );
            })}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 45s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
