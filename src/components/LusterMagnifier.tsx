import React, { useState, useRef, MouseEvent, TouchEvent } from "react";
import { Sparkles, Maximize2 } from "lucide-react";

interface LusterMagnifierProps {
  src: string;
  alt: string;
  className?: string;
  magnifierSize?: number;
  zoomLevel?: number;
}

export default function LusterMagnifier({
  src,
  alt,
  className = "",
  magnifierSize = 160,
  zoomLevel = 2.5,
}: LusterMagnifierProps) {
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [[x, y], setXY] = useState([0, 0]);
  const [[imgWidth, imgHeight], setImgSize] = useState([0, 0]);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleMouseEnter = () => {
    setShowMagnifier(true);
  };

  const handleMouseLeave = () => {
    setShowMagnifier(false);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const elem = e.currentTarget;
    const { top, left, width, height } = elem.getBoundingClientRect();

    // Calculate relative mouse position
    const posX = e.pageX - left - window.scrollX;
    const posY = e.pageY - top - window.scrollY;

    setXY([posX, posY]);
    setImgSize([width, height]);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const elem = e.currentTarget;
    const { top, left, width, height } = elem.getBoundingClientRect();

    // Calculate relative touch position
    const touch = e.touches[0];
    const posX = touch.pageX - left - window.scrollX;
    const posY = touch.pageY - top - window.scrollY;

    // Constrain position within bounds
    if (posX < 0 || posY < 0 || posX > width || posY > height) {
      setShowMagnifier(false);
    } else {
      setShowMagnifier(true);
      setXY([posX, posY]);
      setImgSize([width, height]);
    }
  };

  return (
    <div
      className={`relative overflow-hidden cursor-crosshair select-none rounded-sm border border-[#D9C7A0]/30 bg-white ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setShowMagnifier(true)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      id="luster-magnifier-container"
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover select-none pointer-events-none"
        referrerPolicy="no-referrer"
      />

      {/* Visual Instruction Badge */}
      <div className="absolute top-3 left-3 bg-[#061F46]/90 border border-[#D9C7A0]/40 px-2 py-1 rounded-xs flex items-center gap-1.5 text-[8px] text-[#D9C7A0] uppercase tracking-widest pointer-events-none transition duration-300">
        <Sparkles className="w-2.5 h-2.5 text-[#D9C7A0]" />
        <span>Luster Inspection Loupe Active</span>
      </div>

      <div className="absolute bottom-3 right-3 bg-black/60 px-2 py-1 rounded-xs flex items-center gap-1 text-[8px] text-white/80 lowercase tracking-wider pointer-events-none font-mono">
        <Maximize2 className="w-2.5 h-2.5 text-white/50" />
        <span>drag to magnify PVD contours</span>
      </div>

      {/* Magnifying Loupe */}
      {showMagnifier && (
        <div
          style={{
            position: "absolute",
            pointerEvents: "none",
            height: `${magnifierSize}px`,
            width: `${magnifierSize}px`,
            top: `${y - magnifierSize / 2}px`,
            left: `${x - magnifierSize / 2}px`,
            borderRadius: "50%",
            border: "2px solid #D9C7A0",
            backgroundColor: "#061F46",
            backgroundImage: `url('${src}')`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${imgWidth * zoomLevel}px ${imgHeight * zoomLevel}px`,
            backgroundPosition: `${-x * zoomLevel + magnifierSize / 2}px ${
              -y * zoomLevel + magnifierSize / 2
            }px`,
            boxShadow: "0 10px 25px -5px rgba(0,0,0,0.5), inset 0 0 12px rgba(255,255,255,0.15)",
            zIndex: 10,
          }}
          className="transition-transform duration-75 scale-100 ring-4 ring-black/40"
          id="magnifier-glass"
        >
          {/* Visual Overlay Target */}
          <div className="absolute inset-0 flex flex-col justify-end pb-3 text-center pointer-events-none">
            <span className="text-[7px] text-[#D9C7A0] uppercase tracking-[0.2em] font-semibold bg-black/80 px-1.5 py-0.5 rounded mx-auto border border-[#D9C7A0]/20 scale-90">
              COIMBATORE EST. 18K
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
