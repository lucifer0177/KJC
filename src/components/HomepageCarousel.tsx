import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SlideData {
  id: number;
  image: string;
  link: string;
}

interface HomepageCarouselProps {
  onCtaClick?: (link: string) => void;
}

export default function HomepageCarousel({ onCtaClick }: HomepageCarouselProps) {
  const navigate = useNavigate();

  // Suppress potential unused variable warning for onCtaClick if defined but not fired
  if (false && onCtaClick) {
    onCtaClick?.("");
  }

  const slides: SlideData[] = [
    { id: 1, image: "/banner1.png", link: "/collections" },
    { id: 2, image: "/banner2.png", link: "/collections" },
    { id: 3, image: "/banner3.png", link: "/collections" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);

  // Auto play logic with 3 seconds rotation interval
  useEffect(() => {
    if (!isHovered) {
      autoPlayTimer.current = setInterval(() => {
        handleNext();
      }, 3000);
    }
    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [currentIndex, isHovered]);

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDirection(1);
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const selectSlide = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleBannerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(slides[currentIndex].link);
  };

  const handleBannerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(slides[currentIndex].link);
    }
  };

  // Variants for smooth premium transitions
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0
    })
  };

  return (
    <div 
      className="relative w-full overflow-hidden bg-neutral-100 group select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="homepage-elegant-carousel"
    >
      {/* Outer slider container with responsive aspect-ratio to maintain 16:9 proportion */}
      <div 
        className="relative w-full aspect-[16/9] overflow-hidden"
        id="carousel-container"
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 180, damping: 24 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 w-full h-full flex items-center justify-center animate-fade-in cursor-pointer"
            id={`carousel-slide-item-${slides[currentIndex].id}`}
            onClick={handleBannerClick}
            onKeyDown={handleBannerKeyDown}
            role="button"
            tabIndex={0}
            aria-label="View Collection"
            onMouseEnter={() => setIsImageHovered(true)}
            onMouseLeave={() => setIsImageHovered(false)}
          >
            <motion.img
              src={slides[currentIndex].image}
              alt={`Banner ${slides[currentIndex].id}`}
              className="w-full h-full object-contain md:object-cover object-center"
              style={{ objectPosition: "center center" }}
              animate={{
                scale: isImageHovered ? 1.03 : 1
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut"
              }}
              onError={(e) => {
                e.currentTarget.src = "/fallback-banner.png";
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button 
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-800 hover:text-neutral-900 shadow-md transition-all duration-200 cursor-pointer focus:outline-none"
          aria-label="Previous slide"
          id="carousel-btn-prev"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button 
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-800 hover:text-neutral-900 shadow-md transition-all duration-200 cursor-pointer focus:outline-none"
          aria-label="Next slide"
          id="carousel-btn-next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot Indicators */}
        <div 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex justify-center items-center gap-2"
          id="carousel-dots-indicator"
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => selectSlide(e, idx)}
              className="w-6 h-6 flex items-center justify-center cursor-pointer relative"
              aria-label={`Go to slide ${idx + 1}`}
              id={`carousel-dot-${idx}`}
            >
              <span className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx 
                  ? "w-7 bg-white shadow-sm" 
                  : "w-2 bg-white/50 hover:bg-white"
              }`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
