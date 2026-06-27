import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

interface IconLook {
  id: number;
  name: string;
  image: string;
  collectionLink: string;
  label: string;
}

const iconLooks: IconLook[] = [
  {
    id: 1,
    name: "Katrina Kaif",
    label: "Katrina Edit",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop",
    collectionLink: "/collections/katrina-edit"
  },
  {
    id: 2,
    name: "Sara Ali Khan",
    label: "Sara Edit",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900&auto=format&fit=crop",
    collectionLink: "/collections/sara-edit"
  },
  {
    id: 3,
    name: "Deepika Padukone",
    label: "Festival Edit",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=900&auto=format&fit=crop",
    collectionLink: "/collections/festival-edit"
  },
  {
    id: 4,
    name: "Alia Bhatt",
    label: "Bridal Edit",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop",
    collectionLink: "/collections/alia-edit"
  },
  {
    id: 5,
    name: "Priyanka Chopra",
    label: "Evening Edit",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=900&auto=format&fit=crop",
    collectionLink: "/collections/priyanka-edit"
  }
];

export default function CelebrityShowcase() {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateVisibility = () => {
      setShowLeft(el.scrollLeft > 16);
      setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 16);
    };

    updateVisibility();
    el.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      el.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const handleScroll = (distance: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  const handleCardAction = (link: string) => {
    navigate(link);
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, link: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardAction(link);
    }
  };

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D9C7A0]/20" id="as-seen-on">
      <div className="max-w-7xl mx-auto space-y-9">
        <div className="text-center space-y-3">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.45em] text-[#AC9666] font-cinzel font-bold">
            As Seen On
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#061F46] tracking-wide uppercase">
            Styled by Icons
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#5a4f3a] leading-relaxed font-sans">
            Real celebrities. Real Upakarna jewellery.
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 top-1/2 z-20 hidden md:flex items-center justify-between px-1 -translate-y-1/2">
            <button
              type="button"
              onClick={() => handleScroll(-320)}
              className="w-11 h-11 rounded-full bg-white shadow-xl border border-[#D9C7A0]/20 text-[#061F46] flex items-center justify-center hover:bg-[#FAF7F2] transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Scroll celebrity cards left"
              disabled={!showLeft}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll(320)}
              className="w-11 h-11 rounded-full bg-white shadow-xl border border-[#D9C7A0]/20 text-[#061F46] flex items-center justify-center hover:bg-[#FAF7F2] transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Scroll celebrity cards right"
              disabled={!showRight}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            ref={trackRef}
            className="relative flex gap-4 overflow-x-auto pb-4 pt-3 snap-x snap-mandatory touch-pan-x overflow-y-hidden scroll-smooth smooth-scroll hide-scrollbar"
            aria-label="Styled by Icons carousel"
          >
            {iconLooks.map((look) => (
              <motion.div
                key={look.id}
                className="w-[86vw] sm:w-[42%] md:w-[30%] lg:w-[22.6%] xl:w-[19%] snap-start flex-shrink-0"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="group h-full rounded-[26px] overflow-hidden border border-[#D9C7A0]/15 bg-white shadow-[0_28px_80px_-36px_rgba(6,31,70,0.35)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D9C7A0]/60 focus:ring-offset-2 focus:ring-offset-[#FAF7F2]"
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardAction(look.collectionLink)}
                  onKeyDown={(event) => handleCardKeyDown(event, look.collectionLink)}
                  aria-label={`Shop the look by ${look.name}`}
                >
                  <div className="relative overflow-hidden aspect-[4/5] md:aspect-[3/4] bg-[#f7f5ef]">
                    <img
                      src={look.image}
                      alt={look.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute left-5 top-5 text-center text-sm sm:text-base font-semibold tracking-[0.02em] text-white drop-shadow-lg">
                      {look.name}
                    </div>
                  </div>

                  <div className="relative p-5 bg-[#FAF7F2]">
                    <div className="space-y-2">
                      <p className="text-[9px] uppercase tracking-[0.3em] text-[#AC9666] font-cinzel font-bold">Celebrity Look</p>
                      <h3 className="text-base sm:text-lg font-serif font-normal text-[#061F46] tracking-wide leading-tight">
                        {look.label}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-[#061F46] font-semibold">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Shop the Look
                      </span>
                      <div className="inline-flex h-11 w-11 rounded-full bg-[#061F46] text-[#D9C7A0] items-center justify-center shadow-lg transition duration-300 group-hover:bg-[#102B5A]">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
