import React from "react";

interface BrandLogoProps {
  className?: string; // Appled to the wrapper container
  iconOnly?: boolean; // If true, only renders the crescent ring icon
  size?: "sm" | "md" | "lg";
}

export default function BrandLogo({ className = "", iconOnly = false, size = "md" }: BrandLogoProps) {
  // Dimensions map
  const hMap = {
    sm: "h-10",
    md: "h-14 md:h-16",
    lg: "h-20 md:h-24",
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="brand-logo-container">
      {/* 1. THE GEOMETRIC ICON (Nature Preserved: Wireframe brilliant-cut diamond + sweeping ribbon shank) */}
      <svg
        viewBox="0 0 512 512"
        fill="currentColor"
        className={`${hMap[size]} w-auto text-[#D9C7A0] transition duration-300 hover:scale-105`}
        xmlns="http://www.w3.org/2000/svg"
        id="luxury-icon-svg"
      >
        {/* DIAMOND WIREFRAME BLOCK */}
        <g id="diamond-facets-wireframe" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" fill="none">
          {/* Outer crown & table boundary */}
          <polygon points="196,55 316,55 352,95 256,155 160,95" />
          
          {/* Horizontal girdle divider line */}
          <line x1="160" y1="95" x2="352" y2="95" />
          
          {/* Triangular crown facets inside upper crown */}
          <polyline points="196,55 228,95 196,55" />
          <polyline points="316,55 284,95 316,55" />
          <polyline points="228,95 256,55 284,95" />
          
          {/* Pavilion lines converging from girdle to culet tip */}
          <line x1="228" y1="95" x2="256" y2="155" />
          <line x1="284" y1="95" x2="256" y2="155" />
        </g>

        {/* CUSHION COLLAR / ATELIER BALE */}
        <path
          d="M 210 160 Q 256 150 302 160 L 292 174 Q 256 166 220 174 Z"
          fill="currentColor"
          id="setting-collar-nature"
        />

        {/* THE GILDED CRESCENT SHANK (Sweeping from bale, wrapping outer-left and bottom) */}
        <path
          d="M 218 174 
             C 100 182, 35 280, 35 375 
             C 35 480, 165 505, 310 410 
             C 192 468, 65 448, 55 358 
             C 45 258, 125 188, 218 174 
             Z"
          fill="currentColor"
          id="sweoping-crescent-shank"
        />
      </svg>

      {/* 2. THE BRAND TYPOGRAPHY BLOCK (Adjacent to Logo) */}
      {!iconOnly && (
        <div className="flex flex-col justify-center font-cinzel text-left leading-none" id="brand-words-nature">
          <span className="text-sm sm:text-lg md:text-xl font-light tracking-[0.25em] text-[#D9C7A0]">
            KIARA JEWELS
          </span>
          <span className="text-[7px] sm:text-[8px] tracking-[0.45em] text-[#D9C7A0]/70 uppercase font-sans font-bold mt-1 pl-0.5">
            COIMBATORE • EST. 18K
          </span>
        </div>
      )}
    </div>
  );
}
