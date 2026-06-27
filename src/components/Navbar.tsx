import React, { useState } from "react";
import { AppState } from "../lib/api.js";
import { ShoppingBag, Heart, User, Search, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo.tsx";

interface NavbarProps {
  state: AppState;
  setView: (view: AppState["currentView"]) => void;
  onLogout: () => void;
  onSearch: (q: string) => void;
  onOpenAuthModal: () => void;
  cartAnimation?: { triggerId: number; x: number; y: number } | null;
}

export default function Navbar({ state, setView, onLogout, onSearch, onOpenAuthModal, cartAnimation }: NavbarProps) {
  const [searchInput, setSearchInput] = useState(state.searchQuery);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDesktopSearch, setShowDesktopSearch] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  React.useEffect(() => {
    if (cartAnimation) {
      setIsPulsing(true);
      setPulseKey(cartAnimation.triggerId);
      const timer = setTimeout(() => {
        setIsPulsing(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [cartAnimation]);

  const cartCount = state.cart.reduce((acc, item) => acc + item.qty, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    setView("catalog");
  };

  const navTo = (view: AppState["currentView"]) => {
    setView(view);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#061F46]/95 backdrop-blur-md text-[#FAF7F2] border-b border-[#D9C7A0]/20 select-none shadow-lg" id="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          
          {/* Brand Logo & Name */}
          <div 
            className="flex items-center cursor-pointer shrink-0 py-1"
            onClick={() => { navTo("home"); onSearch(""); setSearchInput(""); }}
            id="brand-logo-id"
          >
            <BrandLogo className="h-14 sm:h-18 md:h-20" />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 font-cinzel text-xs tracking-[0.2em] uppercase">
            <button 
              onClick={() => navTo("home")}
              className={`hover:text-[#D9C7A0] transition cursor-pointer ${state.currentView === "home" ? "text-[#D9C7A0] border-b border-[#D9C7A0]/40 pb-1" : "text-[#FAF7F2]/80"}`}
            >
              Home
            </button>
            <button 
              onClick={() => navTo("catalog")} // Can filter dynamically or show all collections
              className={`hover:text-[#D9C7A0] transition cursor-pointer ${state.currentView === "catalog" ? "text-[#D9C7A0] border-b border-[#D9C7A0]/40 pb-1" : "text-[#FAF7F2]/80"}`}
            >
              Collections
            </button>
            <button 
              onClick={() => navTo("about")}
              className={`hover:text-[#D9C7A0] transition cursor-pointer ${state.currentView === "about" ? "text-[#D9C7A0] border-b border-[#D9C7A0]/40 pb-1" : "text-[#FAF7F2]/80"}`}
            >
              About Us
            </button>
            <button 
              onClick={() => navTo("wishlist")}
              className={`hover:text-[#D9C7A0] transition cursor-pointer ${state.currentView === "wishlist" ? "text-[#D9C7A0] border-b border-[#D9C7A0]/40 pb-1" : "text-[#FAF7F2]/80"}`}
            >
              Wishlist
            </button>
            <button 
              onClick={() => navTo("cart")}
              className={`hover:text-[#D9C7A0] transition cursor-pointer ${state.currentView === "cart" ? "text-[#D9C7A0] border-b border-[#D9C7A0]/40 pb-1" : "text-[#FAF7F2]/80"}`}
            >
              Cart
            </button>
          </div>

          {/* Search, Auth, and Cart bag toolbar */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            
            {/* Togglable desktop search trigger icon */}
            <div className="relative">
              {showDesktopSearch ? (
                <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 z-50 flex items-center bg-[#061F46] border border-[#D9C7A0]/40 rounded-sm">
                  <input
                    type="text"
                    className="w-full px-3 py-1.5 text-xs text-[#FAF7F2] bg-transparent placeholder-[#FAF7F2]/40 focus:outline-none focus:ring-0"
                    placeholder="Search gold jewelry..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    autoFocus
                  />
                  <button type="submit" className="p-1 px-2 text-[#D9C7A0]">
                    <Search className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setShowDesktopSearch(false)} className="text-white/40 hover:text-white pr-2 text-xs">×</button>
                </form>
              ) : (
                <button
                  onClick={() => setShowDesktopSearch(true)}
                  className="p-1 text-[#FAF7F2]/80 hover:text-[#D9C7A0] cursor-pointer"
                  title="Search Styles"
                >
                  <Search className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              )}
            </div>

            {/* Profile trigger */}
            {state.user ? (
              <div className="hidden sm:flex items-center gap-2 text-xs">
                <button 
                  onClick={() => navTo("account")}
                  className="px-3 py-1.5 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-[#D9C7A0]/20 rounded-sm text-xs tracking-wider text-[#D9C7A0] font-sans flex items-center gap-1 cursor-pointer transition"
                  id="nav-account-btn"
                >
                  <User className="w-3.5 h-3.5" />
                  {((state.user.name || state.user.email || "Patron").split(" ")[0])}
                </button>
                <button 
                  onClick={onLogout}
                  className="text-[10px] text-[#FAF7F2]/50 hover:text-red-400 hover:underline transition cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenAuthModal}
                className="hidden sm:block px-3 py-1.5 border border-[#D9C7A0] text-[#D9C7A0] hover:bg-[#D9C7A0] hover:text-[#061F46] text-[10px] tracking-widest font-semibold font-cinzel rounded-sm transition duration-150 cursor-pointer"
                id="nav-login-btn"
              >
                Sign In
              </button>
            )}

            {/* Wishlist quick-link icon header (visible in tablet/mobile too) */}
            <button
              onClick={() => navTo("wishlist")}
              className="p-1 relative text-[#FAF7F2]/80 hover:text-[#D9C7A0] cursor-pointer"
              title="Your Wishlist"
            >
              <Heart className={`w-4 h-4 md:w-5 md:h-5 ${state.wishlist.length > 0 ? "fill-[#D9C7A0] text-[#D9C7A0]" : ""}`} />
              {state.wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-[#D9C7A0] rounded-full animate-ping" />
              )}
            </button>

            {/* Cart icon with item count */}
            <button
              onClick={() => navTo("cart")}
              className={`relative p-1 text-[#FAF7F2]/80 hover:text-[#D9C7A0] transition cursor-pointer ${isPulsing ? "cart-icon-pulse" : ""}`}
              id="nav-cart-btn"
              data-cart-button
              key={pulseKey}
              aria-label={`Shopping Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-[#D9C7A0] text-[#061F46] font-extrabold text-[9px] flex items-center justify-center rounded-full border border-[#061F46] shadow-md animate-gold-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-[#FAF7F2]/80 hover:text-[#D9C7A0] lg:hidden cursor-pointer"
              aria-label="Toggle Navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
          </div>
        </div>
      </div>

      {/* MOBILE NAV PANEL OVERLAY */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D9C7A0]/20 bg-[#061F46] py-4 px-6 space-y-3 font-cinzel text-xs tracking-widest uppercase flex flex-col justify-start">
          <button onClick={() => navTo("home")} className="text-left py-2 border-b border-[#FAF7F2]/5">Home</button>
          <button onClick={() => navTo("catalog")} className="text-left py-2 border-b border-[#FAF7F2]/5">Collections</button>
          <button onClick={() => navTo("about")} className="text-left py-2 border-b border-[#FAF7F2]/5">About Us</button>
          <button onClick={() => navTo("wishlist")} className="text-left py-2 border-b border-[#FAF7F2]/5">Wishlist</button>
          <button onClick={() => navTo("cart")} className="text-left py-2 border-b border-[#FAF7F2]/5">Cart</button>
          
          <div className="pt-2 flex items-center justify-between">
            {state.user ? (
              <div className="flex items-center gap-3 w-full justify-between">
                <span className="text-xs text-[#D9C7A0] font-sans">Patron: {state.user.name}</span>
                <button onClick={onLogout} className="text-red-400 capitalize text-xs">Sign Out</button>
              </div>
            ) : (
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenAuthModal(); }}
                className="w-full py-2.5 text-center border border-[#D9C7A0] text-[#D9C7A0]"
              >
                PATRON SIGN IN
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
