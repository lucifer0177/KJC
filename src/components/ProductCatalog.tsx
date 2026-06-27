import React, { useState, useEffect } from "react";
import { Product } from "../types.js";
import { api, AppState } from "../lib/api.js";
import { 
  Heart, 
  Search, 
  MessageCircle, 
  SlidersHorizontal, 
  X, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  ShoppingCart, 
  Sparkles 
} from "lucide-react";

interface ProductCatalogProps {
  state: AppState;
  onSelectProduct: (productId: string) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  onAddToCartDirect: (product: Product, size?: string, e?: React.MouseEvent) => void;
  initialCategory?: string;
  initialCollection?: string;
  onClearInitialFilters?: () => void;
}

export default function ProductCatalog({ 
  state, 
  onSelectProduct, 
  onToggleWishlist, 
  onAddToCartDirect,
  initialCategory = "",
  initialCollection = "",
  onClearInitialFilters
}: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedMetal, setSelectedMetal] = useState<string>("");
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [selectedCollection, setSelectedCollection] = useState<string>(initialCollection); 
  const [priceLimit, setPriceLimit] = useState<number>(50000);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [localSearch, setLocalSearch] = useState("");
  const [mobileFiltersExpanded, setMobileFiltersExpanded] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 9;
  
  // Quick View Product State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync state.searchQuery key trigger
  useEffect(() => {
    if (state.searchQuery) {
      setLocalSearch(state.searchQuery);
    }
  }, [state.searchQuery]);

  // Sync navbar click parameters
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory === "Bracelets" ? "Bangles" : initialCategory);
      setSelectedCollection("");
      setSelectedOccasion("");
      setSelectedMetal("");
      setCurrentPage(1);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialCollection) {
      setSelectedCollection(initialCollection);
      setSelectedCategory("");
      setSelectedOccasion("");
      setSelectedMetal("");
      setCurrentPage(1);
    }
  }, [initialCollection]);

  // Load all products once from the API.
  // If the API returns nothing (Supabase offline / no products seeded), fall back to the
  // static new-arrivals catalogue so the shop page is never empty.
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await api.getProducts({});
        const apiProducts = data.products || [];
        if (apiProducts.length > 0) {
          setProducts(apiProducts);
        } else {
          // Fallback: use static new arrivals dataset
          const { ALL_NEW_ARRIVALS_PRODUCTS } = await import("../lib/newArrivalsData.js");
          setProducts(ALL_NEW_ARRIVALS_PRODUCTS as any);
        }
      } catch {
        const { ALL_NEW_ARRIVALS_PRODUCTS } = await import("../lib/newArrivalsData.js");
        setProducts(ALL_NEW_ARRIVALS_PRODUCTS as any);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory("");
    setSelectedMetal("");
    setSelectedOccasion("");
    setSelectedCollection("");
    setPriceLimit(50000);
    setSortBy("recommended");
    setLocalSearch("");
    setCurrentPage(1);
    if (onClearInitialFilters) {
      onClearInitialFilters();
    }
  };

  // Perform dynamic filtering matches
  const filteredProducts = products.filter(p => {
    // 1. Text Search query
    if (localSearch) {
      const q = localSearch.toLowerCase();
      const inName = p.name.toLowerCase().includes(q);
      const inDesc = p.description.toLowerCase().includes(q);
      const inSpecs = Object.values(p.specifications || {}).some(val => String(val).toLowerCase().includes(q));
      if (!inName && !inDesc && !inSpecs) return false;
    }

    // 2. Main Category Filter
    if (selectedCategory) {
      const cat = selectedCategory.toLowerCase();
      if (cat === "bangles") {
        if (p.category.toLowerCase() !== "bracelets") return false;
      } else if (p.category.toLowerCase() !== cat) {
        return false;
      }
    }

    // 3. Special Custom Occasions
    if (selectedOccasion) {
      const desc = p.description.toLowerCase();
      const name = p.name.toLowerCase();
      const occ = selectedOccasion.toLowerCase();
      if (!desc.includes(occ) && !name.includes(occ)) {
        return false;
      }
    }

    // 4. Metal Purity Filter
    if (selectedMetal) {
      const specMetal = (p.specifications?.Metal || p.specifications?.["Metal Purity"] || "").toLowerCase();
      const name = p.name.toLowerCase();
      const filterMetal = selectedMetal.toLowerCase();
      if (filterMetal.includes("22kt")) {
        if (!specMetal.includes("22k") && !name.includes("22kt") && !name.includes("22k")) return false;
      } else if (filterMetal.includes("18kt")) {
        if (!specMetal.includes("18k") && !name.includes("18kt") && !name.includes("18k")) return false;
      } else if (filterMetal.includes("plated")) {
        if (!specMetal.includes("plated") && !specMetal.includes("pvd") && !name.includes("plated")) return false;
      }
    }

    // 5. Spec Collections Filter (waterproof, anti-tarnish, office-wear)
    if (selectedCollection) {
      if (selectedCollection === "waterproof") {
        if (p.specifications?.Waterproof !== "Yes") return false;
      } else if (selectedCollection === "antitarnish") {
        if (p.specifications?.["Anti-Tarnish"] !== "Yes") return false;
      } else if (selectedCollection === "office") {
        const sub = p.specifications?.Subcategory || "";
        const isOffice = sub.toLowerCase().includes("office") || p.name.toLowerCase().includes("office") || p.category.toLowerCase() === "office";
        if (!isOffice) return false;
      }
    }

    // 6. Price Limit
    if (p.price > priceLimit) {
      return false;
    }

    return true;
  });

  // Apply Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "new") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0; // "recommended"
  });

  // Calculate dynamic counts
  const getCategoryCount = (label: string) => {
    const cat = label.toLowerCase();
    if (cat === "bangles") {
      return products.filter(p => p.category.toLowerCase() === "bracelets").length;
    }
    return products.filter(p => p.category.toLowerCase() === cat).length;
  };

  const getMetalCount = (label: string) => {
    return products.filter(p => {
      const specMetal = (p.specifications?.Metal || p.specifications?.["Metal Purity"] || "").toLowerCase();
      const name = p.name.toLowerCase();
      const filterMetal = label.toLowerCase();
      if (filterMetal.includes("22kt")) {
        return specMetal.includes("22k") || name.includes("22kt") || name.includes("22k");
      } else if (filterMetal.includes("18kt")) {
        return specMetal.includes("18k") || name.includes("18kt") || name.includes("18k");
      } else if (filterMetal.includes("plated")) {
        return specMetal.includes("plated") || specMetal.includes("pvd") || name.includes("plated");
      }
      return false;
    }).length;
  };

  // Pagination bounds
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  // Reset pagination if filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedMetal, selectedOccasion, selectedCollection, priceLimit, localSearch]);

  return (
    <div className="bg-[#FAF7F2] text-[#061F46] min-h-screen font-sans border-t border-[#D9C7A0]/20 select-none pb-12" id="sc-coll">
      
      {/* 1. COLLECTION HERO SECTION */}
      <div className="bg-[#061F46] py-16 md:py-20 px-6 sm:px-12 text-center relative overflow-hidden" id="coll-hero">
        {/* Fine circular outline background overlay pattern */}
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <div className="border border-[#D9C7A0] rounded-full w-[400px] h-[400px] md:w-[600px] md:h-[600px] animate-pulse" />
        </div>
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#D9C7A0] font-sans font-bold" id="coll-eyebrow">
            {products.length}+ Handcrafted Pieces
          </p>
          
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-wide font-light leading-tight" id="coll-h1">
            Our <em className="not-italic text-[#D9C7A0] font-serif font-light">Collections</em>
          </h1>
          
          <p className="text-xs md:text-sm text-[#FAF7F2]/80 tracking-wide leading-relaxed max-w-lg mx-auto font-sans font-light" id="coll-sub">
            From temple classics to bridal masterpieces — every single design individually handcrafted in Coimbatore and delivered directly across India with premium care.
          </p>
          
          {/* Internal search wrapper */}
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center max-w-sm mx-auto bg-[#102B5A] border border-[#D9C7A0]/30 rounded-xs shadow-lg mt-6"
            id="coll-search-form"
          >
            <input 
              type="text" 
              placeholder="Search necklaces, earrings, bangles..." 
              className="flex-1 bg-transparent text-[#FAF7F2] text-xs px-4 py-3.5 placeholder-[#FAF7F2]/40 outline-none font-sans"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              id="coll-search-input"
            />
            <button 
              type="submit" 
              className="bg-[#D9C7A0] text-[#061F46] hover:bg-[#FAF7F2] transition p-3.5 cursor-pointer text-xs uppercase tracking-wider font-semibold"
              id="coll-search-btn"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* 2. FILTER BAR (Horizontal pills) */}
      <div className="bg-[#F3EDE3] py-4 px-6 md:px-10 border-b border-[#D9C7A0]/30" id="coll-filter-ribbon">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Horizontal pills list */}
          <div className="flex flex-wrap items-center gap-2" id="coll-category-pills">
            <span className="text-[11px] tracking-widest uppercase text-[#8A7A5A] font-bold mr-2">Filter Category:</span>
            
            <button 
              onClick={() => { setSelectedCategory(""); setSelectedOccasion(""); }}
              className={`text-xs py-1.5 px-4 rounded-[2px] transition-all cursor-pointer font-sans tracking-wide uppercase border ${
                !selectedCategory && !selectedOccasion
                  ? "bg-[#061F46] text-[#D9C7A0] border-[#061F46]" 
                  : "border-[#D9C7A0]/40 text-[#5A4A2A] hover:bg-[#061F46] hover:text-[#D9C7A0] hover:border-[#061F46]"
              }`}
            >
              All Vault
            </button>

            {["Necklaces", "Earrings", "Bangles", "Rings"].map(catName => (
              <button 
                key={catName}
                onClick={() => { setSelectedCategory(catName); setSelectedOccasion(""); }}
                className={`text-xs py-1.5 px-4 rounded-[2px] transition-all cursor-pointer font-sans tracking-wide uppercase border ${
                  selectedCategory === catName && !selectedOccasion
                    ? "bg-[#061F46] text-[#D9C7A0] border-[#061F46]" 
                    : "border-[#D9C7A0]/40 text-[#5A4A2A] hover:bg-[#061F46] hover:text-[#D9C7A0] hover:border-[#061F46]"
                }`}
              >
                {catName === "Bangles" ? "Bangles" : catName}
              </button>
            ))}

            {/* Special filters matching reference options (Bridal, Daily Wear) */}
            <button 
              onClick={() => { setSelectedOccasion("Wedding"); setSelectedCategory(""); }}
              className={`text-xs py-1.5 px-4 rounded-[2px] transition-all cursor-pointer font-sans tracking-wide uppercase border ${
                selectedOccasion === "Wedding" 
                  ? "bg-[#061F46] text-[#D9C7A0] border-[#061F46]" 
                  : "border-[#D9C7A0]/40 text-[#5A4A2A] hover:bg-[#061F46] hover:text-[#D9C7A0] hover:border-[#061F46]"
              }`}
            >
              Bridal (Wedding)
            </button>

            <button 
              onClick={() => { setSelectedOccasion("Daily Wear"); setSelectedCategory(""); }}
              className={`text-xs py-1.5 px-4 rounded-[2px] transition-all cursor-pointer font-sans tracking-wide uppercase border ${
                selectedOccasion === "Daily Wear" 
                  ? "bg-[#061F46] text-[#D9C7A0] border-[#061F46]" 
                  : "border-[#D9C7A0]/40 text-[#5A4A2A] hover:bg-[#061F46] hover:text-[#D9C7A0] hover:border-[#061F46]"
              }`}
            >
              Daily Wear
            </button>
          </div>

          {/* Sort Selection on the right of header */}
          <div className="flex items-center gap-2 self-stretch md:self-auto justify-between border-t border-neutral-300 md:border-t-0 pt-3 md:pt-0" id="coll-sort-area">
            <span className="text-[11px] tracking-widest uppercase text-[#8A7A5A] font-bold">Sort:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border border-[#c8b88a] rounded-[1px] text-[11px] py-1.5 px-3 uppercase text-[#5A4A2A] tracking-wide outline-none cursor-pointer focus:border-[#061F46] font-sans font-medium"
              id="coll-sort-dropdown"
            >
              <option value="recommended" className="text-neutral-800">Featured Placement</option>
              <option value="new" className="text-neutral-800">Newest First</option>
              <option value="rating" className="text-neutral-800">Highest Rated</option>
              <option value="price-low" className="text-neutral-800">Price: Low to High</option>
              <option value="price-high" className="text-neutral-800">Price: High to Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* Mobile Toggle filters bar */}
      <div className="lg:hidden px-6 py-3 bg-[#FAF7F2] border-b border-[#D9C7A0]/15 flex justify-between items-center">
        <button 
          onClick={() => setMobileFiltersExpanded(!mobileFiltersExpanded)}
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#061F46]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#AC9666]" />
          <span>{mobileFiltersExpanded ? "Hide Advanced Filters" : "Show Advanced Filters"}</span>
        </button>
        <button 
          onClick={handleResetFilters}
          className="text-[10px] text-[#AC9666] uppercase tracking-widest font-bold underline"
        >
          Reset
        </button>
      </div>

      {/* 3. MAIN WORKSPACE: SIDEBAR + GRID AREA */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8" id="coll-main-workspace">
        
        {/* LEFT: SIDEBAR FILTERS (Visible on desktop / toggle on mobile) */}
        <div 
          className={`space-y-8 lg:block ${mobileFiltersExpanded ? "block" : "hidden"} bg-[#FAF7F2]/90 border border-[#D9C7A0]/20 lg:border-0 rounded-sm p-5 lg:p-0`}
          id="coll-sidebar"
        >
          
          {/* Clear Filters indicator */}
          <div className="flex justify-between items-baseline pb-2 border-b border-[#D9C7A0]/20">
            <span className="text-[11.5px] tracking-wider uppercase font-bold text-[#061F46]">Filter Vault</span>
            <button 
              onClick={handleResetFilters}
              className="text-[10px] text-[#AC9666] uppercase tracking-widest font-semibold hover:underline"
              id="sidebar-clear-btn"
            >
              Clear All
            </button>
          </div>

          {/* Group 1: Category */}
          <div className="space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-[#AC9666] font-bold">Category</p>
            <div className="space-y-1">
              {[
                { label: "Necklaces", val: "Necklaces" },
                { label: "Earrings", val: "Earrings" },
                { label: "Bangles", val: "Bangles" },
                { label: "Rings", val: "Rings" }
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { setSelectedCategory(selectedCategory === item.val ? "" : item.val); setSelectedOccasion(""); }}
                  className={`w-full flex justify-between items-center py-1.5 text-xs text-left cursor-pointer transition border-b border-[#FAF7F2] hover:border-[#D9C7A0]/30 ${
                    selectedCategory === item.val ? "text-[#AC9666] font-semibold" : "text-[#5a4a2a] hover:text-[#061F46]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10.5px] text-[#a89070] font-light">
                    {getCategoryCount(item.val)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Group 2: Price Limit Slider */}
          <div className="space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-[#AC9666] font-bold">Price Range</p>
            <div className="space-y-2">
              <input 
                type="range" 
                min="300" 
                max="50000" 
                step="500"
                value={priceLimit} 
                onChange={(e) => setPriceLimit(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#061F46]"
                id="coll-price-slider"
              />
              <div className="flex justify-between items-center text-[11px] text-[#a89070] font-medium pt-1">
                <span>₹300</span>
                <span className="text-[#061F46] font-bold" id="price-val">
                  ₹{priceLimit.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Group 4: Occasion */}
          <div className="space-y-3">
            <p className="text-[11px] tracking-widest uppercase text-[#AC9666] font-bold">Occasion</p>
            <div className="space-y-1">
              {["Wedding", "Festive", "Daily Wear", "Office"].map(occ => (
                <button
                  key={occ}
                  onClick={() => setSelectedOccasion(selectedOccasion === occ ? "" : occ)}
                  className={`w-full flex justify-between items-center py-1.5 text-xs text-left cursor-pointer transition ${
                    selectedOccasion === occ ? "text-[#AC9666] font-semibold" : "text-[#5a4a2a] hover:text-[#061F46]"
                  }`}
                >
                  <span>{occ}</span>
                  {selectedOccasion === occ && <span className="text-[9px] text-[#AC9666]">●</span>}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT: THE GRID AREA AND PRODUCTS */}
        <div className="space-y-8" id="coll-grid-area">
          
          {loading ? (
            /* Loading Shimmer State */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="coll-loading">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse bg-white border border-[#D9C7A0]/20 rounded-sm aspect-[3/4] p-4 flex flex-col justify-between">
                  <div className="w-full h-3/5 bg-stone-100 rounded-sm" />
                  <div className="space-y-2 pt-2">
                    <div className="w-1/3 h-3.5 bg-stone-100" />
                    <div className="w-3/4 h-5 bg-stone-100" />
                    <div className="w-1/2 h-4 bg-stone-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            /* Empty State structure */
            <div className="text-center py-20 bg-white border border-[#D9C7A0]/20 rounded-sm space-y-4 shadow-3xs" id="coll-empty">
              <p className="text-[#AC9666] text-lg font-serif tracking-widest uppercase">No designs in subset</p>
              <p className="text-xs text-stone-500 max-w-sm mx-auto font-sans leading-relaxed">
                Currently we do not hold active specimens matching this specific subset combinations. Please widen your search filters to explore our signature lines.
              </p>
              <button 
                onClick={handleResetFilters}
                className="px-6 py-2.5 border border-[#061F46] text-[#061F46] hover:bg-[#061F46] hover:text-[#D9C7A0] text-xs font-sans tracking-widest uppercase transition cursor-pointer"
                id="coll-empty-reset"
              >
                Reset Filter Chamber
              </button>
            </div>
          ) : (
            /* Dynamic grid */
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" id="coll-grid">
                {visibleProducts.map(product => {
                  const isWishlisted = state.wishlist.includes(product.id);
                  const displayPurity = product.variants?.[0]?.purity || "18K Gold PVD";
                  const displayBadge = product.badge || (product.price > 15000 ? "Bridal" : product.price < 4000 ? "Best" : "New");
                  
                  return (
                    <div 
                      key={product.id} 
                      className="bg-white border border-[#e8e0d0] cursor-pointer transition-all duration-350 hover:-translate-y-1.5 hover:shadow-lg flex flex-col justify-between group"
                      onClick={() => onSelectProduct(product.id)}
                      id={`coll-prod-card-${product.id}`}
                    >
                      {/* Image section */}
                      <div className="aspect-square bg-[#FAF7F2] flex items-center justify-center relative overflow-hidden">
                        
                        {/* Image Loader */}
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 duration-700 transition"
                          referrerPolicy="no-referrer"
                        />

                        {/* Hover Quick Look overlay button for Desktop */}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}
                          className="absolute inset-x-4 bottom-4 py-2.5 text-center text-[10px] tracking-widest uppercase bg-white text-[#061F46] border border-[#061F46]/10 font-sans font-bold opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 shadow-md transform sm:translate-y-1 sm:group-hover:translate-y-0 rounded-sm"
                        >
                          Quick Mirror
                        </button>

                        {/* Badge */}
                        <span className={`absolute top-2.5 left-2.5 text-[8.5px] font-sans font-bold tracking-widest uppercase py-1 px-2.5 rounded-[1px] ${
                          displayBadge === "Bridal" 
                            ? "bg-[#4a2a0a] text-[#d4a84b]" 
                            : displayBadge === "Best" 
                            ? "bg-[#b8892a] text-white" 
                            : "bg-[#061F46] text-[#d4a84b]"
                        }`}>
                          {displayBadge}
                        </span>

                        {/* Wishlist button */}
                        <button 
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id, e); }}
                          className="absolute top-2.5 right-2.5 w-7.5 h-7.5 rounded-full bg-white/80 hover:bg-white border border-[#FAF7F2] hover:border-red-200 shadow-2xs flex items-center justify-center text-[#b8892a]"
                          aria-label="Add to Wishlist"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-[#DC2626] text-[#DC2626]" : "text-stone-500"}`} />
                        </button>

                      </div>

                      {/* Info block */}
                      <div className="p-3.5 sm:p-4.5 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[15px] font-serif font-medium text-[#1A1209] group-hover:text-[#AC9666] transition duration-200 line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-[9.5px] text-[#8a7a5a] font-medium tracking-widest uppercase pt-0.5">
                            {displayPurity} · {product.category}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#e8e0d0]/40 pt-2.5">
                          <span className="text-base font-serif font-semibold text-[#b8892a]">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>

                          {/* WhatsApp Enquire Button */}
                          <button 
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const waUrl = `https://wa.me/9025903384?text=Hello%20Kiara%20Jewels,%20I%20am%20interested%20in%20inquiring%20about%20the%20"${encodeURIComponent(product.name)}"%20listed%20at%20₹${encodeURIComponent(product.price.toLocaleString("en-IN"))}.`;
                              window.open(waUrl, "_blank", "noopener,noreferrer");
                            }}
                            className="text-[10px] tracking-widest uppercase text-[#5a4a2a] bg-neutral-100 hover:bg-[#25D366]/15 hover:text-[#0F6F32] transition font-bold py-1.5 px-3 rounded-sm flex items-center gap-1 cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Enquire</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* 5. PAGINATION PANEL (Outline look matching reference) */}
              {totalPages > 1 && (
                <div className="flex gap-1.5 justify-center py-6" id="coll-pagination">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="w-9 h-9 flex items-center justify-center border border-[#e8e0d0] bg-white text-xs text-[#5a4a2a] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:bg-[#061F46] hover:text-[#D9C7A0] transition duration-200"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>

                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        onClick={() => handlePageChange(pNum)}
                        className={`w-9 h-9 flex items-center justify-center border text-xs cursor-pointer transition duration-200 ${
                          currentPage === pNum 
                            ? "bg-[#061F46] text-[#D9C7A0] border-[#061F46] font-semibold" 
                            : "border-[#e8e0d0] bg-white text-[#5a4a2a] hover:bg-[#061F46] hover:text-[#D9C7A0]"
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="w-9 h-9 flex items-center justify-center border border-[#e8e0d0] bg-white text-xs text-[#5a4a2a] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:bg-[#061F46] hover:text-[#D9C7A0] transition duration-200"
                    aria-label="Next Page"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

      {/* QUICK VIEW / MIRROR BOX LIGHTBOX */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop screen overlay */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setQuickViewProduct(null)} />
          
          <div className="relative w-full max-w-2xl max-h-[calc(100vh-3rem)] bg-white text-[#061F46] border border-[#D9C7A0]/40 rounded-sm shadow-2xl flex flex-col md:flex-row overflow-hidden animate-fade-in-up" id="quick-view-dialog">
            
            {/* Image viewer left column */}
            <div className="w-full md:w-1/2 bg-[#FAF7F2] relative aspect-square md:aspect-auto min-h-[260px]">
              <img 
                src={quickViewProduct.images[0]} 
                alt={quickViewProduct.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-[#061F46] text-[#D9C7A0] px-2.5 py-1 text-[8.5px] uppercase tracking-widest font-sans font-bold">
                {quickViewProduct.category}
              </span>
            </div>

            {/* Content pane right column */}
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-5">
              
              {/* Close handler close icon */}
              <button 
                onClick={() => setQuickViewProduct(null)} 
                className="absolute top-4 right-4 text-stone-400 hover:text-[#061F46] transition cursor-pointer"
                aria-label="Close dialog"
                id="quickview-close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wide text-[#AC9666] font-bold">Atelier Signature Line</span>
                <h3 className="text-xl md:text-2xl font-serif text-[#061F46] uppercase leading-tight tracking-wide font-normal">
                  {quickViewProduct.name}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-[#AC9666] font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#D9C7A0] text-[#D9C7A0]" />
                  <span>{quickViewProduct.rating} verified client reviews</span>
                </div>

                <div className="text-xl font-serif font-semibold text-[#b8892a] pt-1">
                  ₹{quickViewProduct.price.toLocaleString("en-IN")}
                </div>

                <p className="text-xs text-stone-600 font-sans leading-relaxed line-clamp-4 font-light">
                  {quickViewProduct.description}
                </p>
              </div>

              {/* Main functional triggers */}
              <div className="flex gap-2.5 pt-4">
                <button
                  onClick={() => { onSelectProduct(quickViewProduct.id); setQuickViewProduct(null); }}
                  className="flex-1 py-3 bg-[#061F46] hover:bg-[#102B5A] text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition text-center cursor-pointer"
                  id="view-full-details-dialog"
                >
                  View Details
                </button>
                <button
                  onClick={(e) => { onAddToCartDirect(quickViewProduct, undefined, e); setQuickViewProduct(null); }}
                  className="px-4 py-3 bg-white border border-[#061F46] text-[#061F46] hover:bg-neutral-50 rounded-sm transition flex items-center justify-center cursor-pointer"
                  aria-label="Add to cart direct"
                  id="add-to-cart-dialog"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
