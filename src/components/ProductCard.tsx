import React from "react";
import { Product } from "../types.js";
import { Heart, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void | Promise<void>;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void | Promise<void>;
}

const ProductCard = React.memo(function ProductCard({ product, onSelect, isWishlisted, onToggleWishlist }: ProductCardProps) {
  
  return (
    <motion.div
      className="bordered-card relative group flex flex-col justify-between overflow-hidden cursor-pointer bg-[#102B5A]/40 rounded-sm focus-within:ring-2 focus-within:ring-[#D9C7A0] focus-within:ring-offset-2 focus-within:ring-offset-[#102B5A]"
      onClick={() => onSelect(product.id)}
      id={`product-card-${product.id}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(product.id);
        }
      }}
      aria-label={`${product.name}, ₹${product.price.toLocaleString("en-IN")}, ${product.category}`}
    >
      {/* Visual Image container with badges and wishlist toggle */}
      <div className="relative aspect-[4/5] bg-[#FAF7F2]/5 overflow-hidden">
        
        {/* Primary Product Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-full object-cover group-hover:scale-110 focus-visible:scale-110 transition-all duration-700 ease-out ${
            product.images[1] ? "hover-swap-primary absolute inset-0 z-10" : "group-hover:opacity-90"
          }`}
          referrerPolicy="no-referrer"
          id={`product-img-${product.id}`}
        />

        {/* Secondary Product Image (Alternate Hover Image) */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover hover-swap-secondary group-hover:scale-110 focus-within:scale-110 transition-all duration-700 ease-out z-0"
            referrerPolicy="no-referrer"
            id={`product-img-alt-${product.id}`}
          />
        )}

        {/* Wishlist toggle */}
        <button
          className="absolute top-3.5 right-3.5 p-2 rounded-full glass border border-white/10 hover:border-[#D9C7A0] text-white hover:text-[#D9C7A0] cursor-pointer select-none transition duration-150 z-10 bg-[#061F46]/60 backdrop-blur-md"
          onClick={(e) => onToggleWishlist(product.id, e)}
          id={`wishlist-toggle-${product.id}`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 transition ${isWishlisted ? "fill-[#D9C7A0] text-[#D9C7A0]" : "text-white/70"}`} />
        </button>

        {/* Dynamic Spec Badges */}
        {product.badge && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 text-[8px] font-semibold tracking-widest uppercase bg-[#061F46]/95 border border-[#D9C7A0]/30 text-[#D9C7A0]" id={`badge-${product.id}`}>
            <Sparkles className="w-2 h-2 animate-pulse" />
            {product.badge === "Bestseller" ? "BESTSELLER" : product.badge.toUpperCase()}
          </span>
        )}
      </div>

      {/* Structured labels and price */}
      <div className="p-4 bg-[#061F46]/50 hover:bg-[#061F46]/80 transition-colors duration-200 text-white flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-[9px] text-[#D9C7A0] uppercase tracking-[0.2em] font-cinzel font-medium">{product.category}</span>
            <div className="flex items-center gap-1 text-[10px] text-white/60 font-sans">
              <Star className="w-3 h-3 fill-[#D9C7A0] text-[#D9C7A0]" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          </div>
          
          <h4 className="text-sm font-cinzel font-light text-[#FAF7F2] tracking-wider group-hover:text-[#D9C7A0] transition duration-200 leading-tight">
            {product.name}
          </h4>
        </div>

        {/* Gold Border Separator */}
        <div className="h-[1px] w-full bg-[#D9C7A0]/10 group-hover:bg-[#D9C7A0]/35 transition duration-300" />

        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-serif font-semibold text-[#D9C7A0]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-white/40 line-through font-light">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[8px] tracking-widest uppercase text-[#D9C7A0]/50 group-hover:text-[#D9C7A0] transition duration-200 font-cinzel">View Item</span>
        </div>
      </div>
    </motion.div>
  );
});

export default ProductCard;
