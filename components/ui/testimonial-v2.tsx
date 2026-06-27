import React from "react";
import { motion } from "motion/react";
import { Star, Quote, Sparkles } from "lucide-react";

// --- Types ---
interface Testimonial {
  text: string;
  name: string;
  role: string;
}

// --- Data (On-brand Kiara Jewels Patrons) ---
const testimonials: Testimonial[] = [
  {
    text: "I've been wearing my Kiara necklace almost every day and it still looks brand new.",
    name: "Priya S.",
    role: "Daily Jewellery User, Coimbatore"
  },
  {
    text: "The packaging felt so premium for the price. Loved every detail.",
    name: "Keerthana M.",
    role: "Gift Buyer, Coimbatore"
  },
  {
    text: "Finally found anti-tarnish jewellery that actually lasts.",
    name: "Harini R.",
    role: "Young Professional, Coimbatore"
  },
  {
    text: "The designs are elegant enough for office wear and stylish enough for weekends.",
    name: "Nivetha P.",
    role: "Working Woman, Coimbatore"
  },
  {
    text: "Received my order within a day in Coimbatore. Super impressed.",
    name: "Aishwarya K.",
    role: "Bridesmaid, Coimbatore"
  },
  {
    text: "Looks exactly like real gold jewellery and feels premium.",
    name: "Deepika V.",
    role: "College Student, Coimbatore"
  },
  {
    text: "Beautifully crafted gold-plated items. Perfect for my best friend's wedding! All bridesmaids adored them.",
    name: "Shrinidhi K.",
    role: "Bridesmaid, Chennai"
  },
  {
    text: "As a working professional, I need subtle yet elegant jewelry. Kiara's daily wear rings match my office outfits flawlessly.",
    name: "Meera S.",
    role: "Working Professional, Coimbatore"
  },
  {
    text: "The anti-tarnish claims are 100% real! I've worn my premium bracelets through daily tasks without any fading.",
    name: "Divya N.",
    role: "Daily Jewellery User, Coimbatore"
  },
  {
    text: "Absolutely stunning pieces that look high-end without the exorbitant pricing. A perfect birthday gift for my sister.",
    name: "Swathy R.",
    role: "Gift Buyer, Coimbatore"
  },
  {
    text: "Being a college student, I wanted trendy yet budget-friendly everyday wear. Their minimal pendants are my absolute favorite!",
    name: "Sneha P.",
    role: "College Student, Chennai"
  },
  {
    text: "Coimbatore delivery was lightning fast. The customer support went above and beyond to suggest the right bangle sizes.",
    name: "Ramya G.",
    role: "Young Professional, Coimbatore"
  }
];

const firstColumn = testimonials.slice(0, 4);
const secondColumn = testimonials.slice(4, 8);
const thirdColumn = testimonials.slice(8, 12);

// --- Sub-Components ---
const InitialsAvatar = ({ name }: { name: string }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Fine, luxurious background colors
  const bgColors = [
    "bg-[#0D2A5C] text-[#D4AF37]",
    "bg-[#D4AF37]/10 text-[#0D2A5C] border border-[#D4AF37]/20",
    "bg-neutral-100 text-[#0D2A5C] border border-neutral-200",
    "bg-[#0D2A5C]/5 text-[#0D2A5C] border border-[#0D2A5C]/10",
  ];

  // Deterministic but random-looking index based on name character code
  const index = name.charCodeAt(0) % bgColors.length;
  const colorClass = bgColors[index];

  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-xs font-bold tracking-wider ${colorClass} shrink-0`}>
      {initials}
    </div>
  );
};

interface TestimonialsColumnProps {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}

const TestimonialsColumn = ({ className = "", testimonials, duration = 15 }: TestimonialsColumnProps) => {
  return (
    <div className={`overflow-hidden h-[600px] ${className}`}>
      <motion.ul
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent list-none m-0 p-0"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {testimonials.map(({ text, name, role }, i) => (
                <motion.li
                  key={`${index}-${i}`}
                  aria-hidden={index === 1 ? "true" : "false"}
                  tabIndex={index === 1 ? -1 : 0}
                  whileHover={{
                    scale: 1.02,
                    y: -4,
                    boxShadow: "0 20px 40px -15px rgba(13, 42, 92, 0.08), 0 0 0 1px rgba(212, 175, 55, 0.2)",
                    transition: { type: "spring", stiffness: 450, damping: 20 },
                  }}
                  className="p-6 rounded-md border border-[#D4AF37]/15 shadow-[0_8px_30px_rgb(0,0,0,0.015)] max-w-xs w-full bg-white transition-all duration-300 cursor-default select-none focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30"
                >
                  <blockquote className="m-0 p-0 flex flex-col h-full justify-between">
                    <div>
                      {/* Rating stars & Quote */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex gap-0.5 text-[#D4AF37]">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                          ))}
                        </div>
                        <Quote className="w-4 h-4 text-[#D4AF37]/25 rotate-180" />
                      </div>

                      {/* Content */}
                      <p className="text-[#1A1A1A]/85 text-[12.5px] leading-relaxed font-sans font-light m-0 mb-5">
                        "{text}"
                      </p>
                    </div>

                    {/* Patron info */}
                    <footer className="flex items-center gap-3 mt-auto pt-3 border-t border-[#D4AF37]/10">
                      <InitialsAvatar name={name} />
                      <div className="flex flex-col min-w-0">
                        <cite className="font-serif font-semibold text-xs not-italic tracking-wide text-[#0D2A5C] truncate">
                          {name}
                        </cite>
                        <span className="text-[10px] leading-4 text-[#1A1A1A]/60 font-sans truncate">
                          {role}
                        </span>
                      </div>
                    </footer>
                  </blockquote>
                </motion.li>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.ul>
    </div>
  );
};

export const TestimonialsSection = () => {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#F8F6F2] py-16 md:py-24 relative overflow-hidden flex flex-col justify-center items-center w-full"
    >
      <div className="container px-4 z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center max-w-2xl mx-auto mb-12 md:mb-16 text-center">
          <div className="flex justify-center mb-3">
            <span className="inline-flex items-center gap-1.5 border border-[#D4AF37]/30 px-4 py-1 rounded-full text-[9px] font-semibold uppercase tracking-[0.25em] text-[#0D2A5C] bg-[#D4AF37]/5 font-serif shadow-xs">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              Real Customer Stories
            </span>
          </div>

          <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-serif font-light tracking-wide text-[#0D2A5C] mb-4 uppercase">
            What Our Customers Love
          </h2>
          <p className="text-center text-[#1A1A1A]/70 text-xs md:text-sm leading-relaxed max-w-lg font-sans font-light">
            Loved by women across Coimbatore for timeless designs, premium quality, and jewellery that lasts.
          </p>
        </div>

        {/* Triple Lanes Vertical Infinite Scrolling columns */}
        <div
          className="flex justify-center gap-6 mt-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[640px] overflow-hidden"
          role="region"
          aria-label="Scrolling Testimonials"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={16} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={19} />
        </div>
      </div>
    </section>
  );
};

// --- Default export for preview / demo templates ---
export default function Testimonialv2Demo() {
  return (
    <div className="w-full bg-[#F8F6F2] selection:bg-[#0D2A5C] selection:text-white">
      <TestimonialsSection />
    </div>
  );
}
