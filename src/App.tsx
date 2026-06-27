import React, { useState, useEffect, useRef } from "react";
import { Product, Order, User, Coupon } from "./types.js";
import { initialAppState, AppState, CartItem, api } from "./lib/api.js";

// Import components
import Navbar from "./components/Navbar.tsx";
import ProductCatalog from "./components/ProductCatalog.tsx";
import RazorpaysButton from "./components/RazorpayButton.tsx";
import SEOHead from "./components/SEOHead.tsx";
import LusterMagnifier from "./components/LusterMagnifier.tsx";
import HomepageCarousel from "./components/HomepageCarousel.tsx";
import ProductCard from "./components/ProductCard.tsx";
import CartBlastEffect from "./components/CartBlastEffect.tsx";

const PopupDashboard = React.lazy(() => import("./components/PopupDashboard.tsx"));
const OrderTracker = React.lazy(() => import("./components/OrderTracker.tsx"));
const OrderSuccess = React.lazy(() => import("./components/OrderSuccess.tsx").then(m => ({ default: m.OrderSuccess })));

import { NEW_ARRIVALS_CATEGORIES, ALL_NEW_ARRIVALS_PRODUCTS } from "./lib/newArrivalsData.js";

// Premium Luxury Redesign Components
import AnnouncementTicker from "./components/AnnouncementTicker.tsx";
import HeroSection from "./components/HeroSection.tsx";
import CollectionCards from "./components/CollectionCards.tsx";
import StorySection from "./components/StorySection.tsx";
import TrustSection from "./components/TrustSection.tsx";
import FloatingWhatsAppButton from "./components/FloatingWhatsAppButton.tsx";

const CelebrityShowcase = React.lazy(() => import("./components/CelebrityShowcase.tsx"));
const GiftingSection = React.lazy(() => import("./components/GiftingSection.tsx"));
const UgcFeedSection = React.lazy(() => import("./components/UgcFeedSection.tsx"));
const Testimonials = React.lazy(() => import("./components/Testimonials.tsx"));
const FooterSection = React.lazy(() => import("./components/FooterSection.tsx"));

import { 
  Sparkles, Heart, Trash2, ShieldCheck, MapPin, Check, Plus, 
  Minus, ChevronRight, ArrowRight, Clock, Star, Gift, Tag, ShoppingCart, 
  ShieldCheck as GuaranteeIcon, HelpCircle, AlertCircle, Quote, X,
  Home, ShoppingBag, Lock, Truck, CreditCard, Smartphone, Building, 
  Award, RotateCcw, User as UserIcon, Mail, Phone, ShoppingCart as CartIcon
} from "lucide-react";

export default function App() {
  const [state, setState] = useState<AppState>(initialAppState);

  // Global cart animation coordinates trigger
  const [globalCartAnimation, setGlobalCartAnimation] = useState<{
    triggerId: number;
    x: number;
    y: number;
  } | null>(null);
  
  // Showcase overlay trigger
  const [showPopupOverlay, setShowPopupOverlay] = useState(true);

  // Authentication Modal
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMethod, setAuthMethod] = useState<"otp" | "password">("otp");
  
  // OTP Flow states
  const [authPhone, setAuthPhone] = useState("");
  const [authOtp, setAuthOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [simulatedOtp, setSimulatedOtp] = useState("");
  
  // Password Flow states
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authName, setAuthName] = useState("");
  const [isRegisteringPassword, setIsRegisteringPassword] = useState(false);

  // Product Details States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [detailQty, setDetailQty] = useState(1);

  // Outer click catalog category and collection filters mapping
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState("");
  const [catalogCollectionFilter, setCatalogCollectionFilter] = useState("");

  const handleSelectNavCategory = (category: string) => {
    setCatalogCategoryFilter(category);
    setCatalogCollectionFilter("");
    setState(prev => ({ ...prev, searchQuery: "" }));
    setView("catalog");
  };

  const handleSelectNavCollection = (collection: string) => {
    setCatalogCollectionFilter(collection);
    setCatalogCategoryFilter("");
    setState(prev => ({ ...prev, searchQuery: "" }));
    setView("catalog");
  };

  // Checkout address form States
  const [chkName, setChkName] = useState("");
  const [chkPhone, setChkPhone] = useState("");
  const [chkStreet, setChkStreet] = useState("");
  const [chkCity, setChkCity] = useState("Coimbatore");
  const [chkState, setChkState] = useState("Tamil Nadu");
  const [chkZip, setChkZip] = useState("641001");
  const [shippingFee, setShippingFee] = useState(0);
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [selectedAddressIndex, setSelectedAddressIndex] = useState<number | null>(null);
  const [newAddressOpen, setNewAddressOpen] = useState(false);
  const [newAddressType, setNewAddressType] = useState("home");
  const [newFullName, setNewFullName] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");
  const [newFlat, setNewFlat] = useState("");
  const [newArea, setNewArea] = useState("");
  const [newZipCode, setNewZipCode] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newState, setNewState] = useState("");
  const [isDefaultAddr, setIsDefaultAddr] = useState(false);
  const [editingAddressIndex, setEditingAddressIndex] = useState<number | null>(null);
  const [addressValidationError, setAddressValidationError] = useState("");
  const [deleteConfirmIndex, setDeleteConfirmIndex] = useState<number | null>(null);

  // India Post pincode search states
  const [isPincodeLoading, setIsPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  // CRUD delivery address collection
  const [addresses, setAddresses] = useState<any[]>(() => {
    const saved = localStorage.getItem("kiara_saved_addresses_new");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Watch & persist addresses
  useEffect(() => {
    localStorage.setItem("kiara_saved_addresses_new", JSON.stringify(addresses));
  }, [addresses]);

  // Debounced Pincode auto-fill effect
  useEffect(() => {
    const cleanPin = String(newZipCode || "").trim().replace(/\s/g, "");
    if (cleanPin.length !== 6) {
      setPincodeError("");
      return;
    }

    setIsPincodeLoading(true);
    setPincodeError("");

    const delayDebounceFn = setTimeout(async () => {
      try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
        if (!response.ok) throw new Error("API Network error");
        const data = await response.json();
        if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice) {
          const po = data[0].PostOffice[0];
          setNewCity(po.District || po.Block || po.Name || "");
          setNewState(po.State || "");
          setPincodeError("");
        } else {
          setPincodeError("Couldn't find this pincode, please enter city/state manually.");
        }
      } catch (err) {
        setPincodeError("Couldn't find this pincode, please enter city/state manually.");
      } finally {
        setIsPincodeLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [newZipCode]);

  // Sync selection defaults
  useEffect(() => {
    if (addresses.length > 0 && selectedAddressIndex === null) {
      const defIdx = addresses.findIndex(a => a.isDefault);
      const targetIdx = defIdx !== -1 ? defIdx : 0;
      setSelectedAddressIndex(targetIdx);
      const item = addresses[targetIdx];
      if (item) {
        setChkStreet(`${item.line1}${item.line2 ? ", " + item.line2 : ""}`);
        setChkCity(item.city);
        setChkState(item.state);
        setChkZip(item.pincode);
        setChkName(item.name);
        setChkPhone(item.mobile);
      }
    }
  }, [addresses, selectedAddressIndex]);

  // Coupon string
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  // Helper: Check if PIN code is Coimbatore local (starts with 641)
  const isCoimbatoreLocal = (pincode: string): boolean => {
    const cleanPin = String(pincode || "").trim().replace(/\s/g, "");
    return cleanPin.length >= 3 && cleanPin.startsWith("641");
  };

  // Featured list homepage spec
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  // FAQ Accordion Toggle indices
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Track which token we already verified to avoid repeated /api/auth/me calls.
  const verifiedTokenRef = useRef<string | null>(null);

  // Init client status sync check JWT — runs only when the token value actually changes.
  // Using api.getMe (not raw fetch) keeps it consistent with the rest of the API layer.
  useEffect(() => {
    const currentToken = state.token;
    // Do not re-verify a token we have already confirmed in this session
    if (!currentToken || currentToken === verifiedTokenRef.current) return;

    let cancelled = false;
    async function checkUserVerification() {
      try {
        const user = await api.getMe(currentToken!);
        if (cancelled) return;
        if (user) {
          verifiedTokenRef.current = currentToken;
          setState(prev => ({ ...prev, user, wishlist: user.wishlist || [] }));
        } else {
          verifiedTokenRef.current = null;
          localStorage.removeItem("kiara_token");
          setState(prev => ({ ...prev, token: null, user: null }));
        }
      } catch {
        // Network error — leave token in place, retry on next mount
      }
    }
    checkUserVerification();
    return () => { cancelled = true; };
  // Only re-run when the token string itself changes, not when other state changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.token]);

  // Load featured catalog specimens
  useEffect(() => {
    async function loadFeatured() {
      const prods = await api.getFeaturedProducts();
      if (prods && prods.length > 0) {
        setFeaturedProducts(prods);
      } else {
        // Fallback fetch first 3 products
        const res = await api.getProducts({ page: "1" });
        setFeaturedProducts(res.products.slice(0, 3));
      }
    }
    loadFeatured();
  }, []);

  // Update localStorage helper on changes
  const saveCartToStorage = (newCart: CartItem[]) => {
    localStorage.setItem("kiara_cart", JSON.stringify(newCart));
    setState(prev => ({ ...prev, cart: newCart }));
  };

  const setView = (view: AppState["currentView"]) => {
    setState(prev => ({ ...prev, currentView: view }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = React.useCallback(async (productId: string) => {
    let p: any = null;
    const localNewArrival = ALL_NEW_ARRIVALS_PRODUCTS.find(x => x.id === productId);
    if (localNewArrival) {
      p = localNewArrival;
    } else {
      p = await api.getProduct(productId);
    }
    if (p) {
      setSelectedProduct(p);
      setActiveImageIdx(0);
      setDetailQty(1);
      setView("product-detail");
    }
  }, [setView]);

  // Use a ref so handleToggleWishlist doesn't need to re-create on every state change.
  // The closure always reads the latest values from state via the ref.
  const stateRef = useRef(state);
  stateRef.current = state;

  const handleToggleWishlist = React.useCallback(async (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const { user, token } = stateRef.current;
    if (!user || !token) {
      setAuthModalOpen(true);
      return;
    }

    try {
      const updated = await api.toggleWishlist(productId, token);
      if (updated) {
        localStorage.setItem("kiara_wishlist", JSON.stringify(updated));
        setState(prev => ({ ...prev, wishlist: updated }));
      }
    } catch {
      // Local toggle fallback when API is unreachable
      setState(prev => {
        const index = prev.wishlist.indexOf(productId);
        const newWL = [...prev.wishlist];
        if (index > -1) newWL.splice(index, 1);
        else newWL.push(productId);
        localStorage.setItem("kiara_wishlist", JSON.stringify(newWL));
        return { ...prev, wishlist: newWL };
      });
    }
  // Empty deps: stable reference. Reads state via stateRef.current.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cart operations
  const handleAddToCart = (product: Product, customQty = 1, e?: React.MouseEvent | { x: number; y: number }) => {
    const existingIdx = state.cart.findIndex(item => item.product.id === product.id);

    let newCart = [...state.cart];
    if (existingIdx > -1) {
      newCart[existingIdx].qty += customQty;
    } else {
      newCart.push({
        product,
        qty: customQty
      });
    }
    saveCartToStorage(newCart);

    // Dynamic extraction of screen client coordinates
    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;

    if (e) {
      if ("clientX" in e) {
        const rect = (e.currentTarget as HTMLElement)?.getBoundingClientRect();
        if (rect) {
          startX = rect.left + rect.width / 2;
          startY = rect.top + rect.height / 2;
        } else {
          startX = e.clientX;
          startY = e.clientY;
        }
      } else if ("x" in e && "y" in e) {
        startX = e.x;
        startY = e.y;
      }
    }

    setGlobalCartAnimation({
      triggerId: Date.now() + Math.random(),
      x: startX,
      y: startY
    });
  };

  const handleRemoveFromCart = (idx: number) => {
    let newCart = [...state.cart];
    newCart.splice(idx, 1);
    saveCartToStorage(newCart);
  };

  const handleQtyChange = (idx: number, delta: number) => {
    let newCart = [...state.cart];
    newCart[idx].qty += delta;
    if (newCart[idx].qty <= 0) {
      newCart.splice(idx, 1);
    }
    saveCartToStorage(newCart);
  };

  // Coupons code validators
  const handleApplyCouponCode = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "WELCOME10" || code === "KIARA10") {
      setState(prev => ({
        ...prev,
        appliedCoupon: {
          id: code,
          code: code,
          discountType: "percentage",
          discountValue: 10,
          minOrderValue: 499,
          expiryDate: "2028-12-31",
          usageLimit: 1000,
          usedCount: 0
        }
      }));
      setCouponError("");
    } else {
      setCouponError("Invalid promo code. Only KIARA10 or WELCOME10 are active.");
    }
  };

  // Summary figures and offer engine
  const cartSubtotal = state.cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
  const cartItemCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const freeShippingThreshold = 499;
  const freeShippingDelta = Math.max(0, freeShippingThreshold - cartSubtotal);
  const isFreeShippingUnlocked = cartSubtotal >= freeShippingThreshold;
  const hasTrioBoxOffer = cartItemCount === 3;
  const hasBuy4Offer = cartItemCount >= 4;

  const couponDiscountAmount = state.appliedCoupon 
    ? Math.round((cartSubtotal * state.appliedCoupon.discountValue) / 100)
    : 0;
  const buy4DiscountAmount = hasBuy4Offer ? Math.round(cartSubtotal * 0.25) : 0;
  const trioBoxDiscountAmount = hasTrioBoxOffer ? Math.max(cartSubtotal - 999, 0) : 0;
  const totalDiscountAmount = hasTrioBoxOffer ? trioBoxDiscountAmount : couponDiscountAmount + buy4DiscountAmount;

  const freeShippingNotification = isFreeShippingUnlocked
    ? "✓ Free Shipping Unlocked"
    : `Add ₹${freeShippingDelta.toLocaleString("en-IN")} more to unlock Free Shipping`;

  const cartCountNotification = cartItemCount === 2
    ? "Add 1 More Product & Save Big"
    : cartItemCount === 3
      ? "🎉 Trio Box Offer Applied — Any 3 Products for ₹999"
      : cartItemCount >= 4
        ? "🎉 25% OFF Applied"
        : "";

  const checkoutProgressHeader = !isFreeShippingUnlocked
    ? `Shop ₹${freeShippingDelta.toLocaleString("en-IN")} More, Unlock Free Shipping`
    : hasTrioBoxOffer
      ? "🎉 Trio Box Offer Unlocked"
      : hasBuy4Offer
        ? "🎉 25% OFF Unlocked"
        : "✓ Free Shipping Unlocked";

  const totalPayableAmount = hasTrioBoxOffer
    ? 999 + shippingFee
    : Math.max(Math.round(cartSubtotal - couponDiscountAmount - buy4DiscountAmount + shippingFee), 0);

  // Authentication execution
  const handleSendOtpForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authPhone) return;
    setAuthError("");

    const res = await api.sendOtp(authPhone, authEmail || undefined);
    if (res.success) {
      setOtpSent(true);
      if (res.otpCode) {
        setSimulatedOtp(res.otpCode);
      }
    } else {
      setAuthError(res.message);
    }
  };

  const handleVerifyOtpForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authOtp) return;
    setAuthError("");

    const res = await api.verifyOtp(authPhone, authOtp, authName || undefined, authEmail || undefined);
    if (res.success && res.accessToken && res.user) {
      localStorage.setItem("kiara_token", res.accessToken);
      setState(prev => ({ ...prev, token: res.accessToken || null, user: res.user || null }));
      setAuthModalOpen(false);
      resetAuthFields();
    } else {
      setAuthError(res.error || "Incorrect OTP Passcode.");
    }
  };

  const handleCredentialsLoginForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authPassword) return;
    setAuthError("");

    const res = await api.submitCredentialsLogin(authEmail, authPassword);
    if (res.success && res.accessToken && res.user) {
      localStorage.setItem("kiara_token", res.accessToken);
      setState(prev => ({ ...prev, token: res.accessToken || null, user: res.user || null }));
      setAuthModalOpen(false);
      resetAuthFields();
    } else {
      setAuthError(res.error || "Verify email or password combination.");
    }
  };

  const resetAuthFields = () => {
    setAuthPhone("");
    setAuthOtp("");
    setOtpSent(false);
    setSimulatedOtp("");
    setAuthEmail("");
    setAuthPassword("");
    setAuthName("");
    setAuthError("");
  };

  const handleLogout = () => {
    localStorage.removeItem("kiara_token");
    setState(prev => ({ ...prev, token: null, user: null }));
    setView("home");
  };

  // Submit payment success order creation
  const handlePaymentCheckoutSuccess = async (paymentId: string, orderId: string, signature: string) => {
    // Check if this is a local delivery order (Coimbatore PIN code starts with 641)
    const isLocalDeliveryOrder = isCoimbatoreLocal(chkZip);

    const verifyPayload = {
      razorpayOrderId: orderId,
      razorpayPaymentId: paymentId,
      razorpaySignature: signature,
      items: state.cart.map(i => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.images[0],
        metal: "18K Gold PVD",
        size: "Standard",
        price: i.product.price,
        qty: i.qty
      })),
      totalAmount: totalPayableAmount,
      discountAmount: totalDiscountAmount,
      couponCode: state.appliedCoupon?.code || null,
      deliveryAddress: {
        fullName: chkName || state.user?.name || "Patron of Kiara Jewels",
        phone: chkPhone || "Mobile Verified",
        street: chkStreet,
        city: chkCity,
        state: chkState,
        zipCode: chkZip
      },
      userId: state.user?.id || "guest",
      customerEmail: authEmail || state.user?.email || "concierge@kiarajewels.com",
      customerPhone: authPhone || "Phone No",
      isLocalDelivery: isLocalDeliveryOrder
    };

    const result = await api.verifyPayment(verifyPayload);
    if (result.success && result.order) {
      saveCartToStorage([]);
      setState(prev => ({
        ...prev,
        activeOrderToTrack: result.order || null,
        appliedCoupon: null
      }));
      setView("order-success");
    } else {
      alert("Verification transaction failed.");
    }
  };

  // Static items array to display wishlisted specimens direct
  const [wlProducts, setWlProducts] = useState<Product[]>([]);
  useEffect(() => {
    async function loadWishlistedData() {
      if (state.wishlist.length > 0) {
        const res = await api.getProducts({});
        const filtered = (res.products || []).filter(p => state.wishlist.includes(p.id));
        setWlProducts(filtered);
      } else {
        setWlProducts([]);
      }
    }
    loadWishlistedData();
  }, [state.wishlist]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col justify-between font-sans selection:bg-[#D9C7A0] selection:text-[#061F46]">
      
      {/* Dynamic SEO metatags headers */}
      <SEOHead 
        title={selectedProduct ? selectedProduct.name : "Kiara Jewels CBE | Coimbatore Premium Waterproof Fine Jewelry"} 
        description={selectedProduct ? selectedProduct.description : "Acquire 18K gold PVD coated anti-tarnish, hypoallergenic shower-safe earrings, designer rings, and customized necklaces from Coimbatore's leading online studio."}
      />

      {/* Launcher Intro showcase popup */}
      {showPopupOverlay && (
        <React.Suspense fallback={null}>
          <PopupDashboard onEnterStore={() => setShowPopupOverlay(false)} />
        </React.Suspense>
      )}

      {/* Top Main sticky navigation headers */}
      <Navbar
        state={state}
        setView={setView}
        onLogout={handleLogout}
        onSearch={(q) => setState(prev => ({ ...prev, searchQuery: q }))}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        cartAnimation={globalCartAnimation}
      />

      {/* INNER VIEWPORTS ROUTING SWITCH */}
      <main className="flex-grow">
        
        {/* VIEW: HOME VIEW */}
        {state.currentView === "home" && (
          <div className="animate-fade-in" id="home-view">
            
            {/* Elegant Homepage Banner Carousel */}
            <HomepageCarousel 
              onCtaClick={(link) => {
                if (link.includes("new-arrivals")) {
                  handleSelectNavCategory("Pendants");
                } else if (link.includes("trio-box")) {
                  handleSelectNavCollection("Trio Box");
                } else if (link.includes("korean-edit")) {
                  handleSelectNavCollection("Korean Edit");
                } else if (link.includes("fab-four")) {
                  handleSelectNavCollection("Fab Four");
                } else {
                  setView("catalog");
                }
              }}
            />

            {/* Scrolling Marquee Announcement Ticker */}
            <AnnouncementTicker />

            {/* Curated Shop by Collection (Bento Graphics Grid) */}
            <CollectionCards onSelectCollection={handleSelectNavCategory} />

            {/* Celebrity Social Proof Section */}
            <React.Suspense fallback={null}>
              <CelebrityShowcase />
            </React.Suspense>

            {/* Dynamic Celebration Coupon Ribbon */}
            <div className="bg-[#102B5A] py-5 border-b border-[#D9C7A0]/20 select-none">
              <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wide">
                <span className="text-[#D9C7A0] flex items-center gap-2.5 font-cinzel font-semibold tracking-wider">
                  <Clock className="w-4 h-4 text-[#D9C7A0] animate-pulse" /> INAUGURAL CELEBRATION: USE COUPON CODE <strong className="text-white underline">KIARA10</strong> FOR INSTANT 10% OFF!
                </span>
                <button onClick={() => setView("catalog")} className="text-white hover:text-[#D9C7A0] underline uppercase tracking-widest text-[10px] font-bold font-cinzel cursor-pointer">Shop Masterpieces →</button>
              </div>
            </div>

            {/* NEW ARRIVALS SECTION: CATEGORY-WISE GROUPING */}
            <div className="bg-[#FAF7F2] py-20 border-b border-[#D9C7A0]/15" id="home-new-arrivals-section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                
                {/* Section Title */}
                <div className="text-center space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#AC9666] font-cinzel font-bold">Curated Masterpieces</p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#061F46] tracking-wider uppercase">New Arrivals</h2>
                  <div className="w-16 h-[1.5px] bg-[#D9C7A0] mx-auto mt-4" />
                </div>

                {/* Categories Iteration */}
                {NEW_ARRIVALS_CATEGORIES.map((cat) => (
                  <div key={cat.name} className="space-y-6" id={`arrivals-category-${cat.name.toLowerCase().replace(/\s+/g, "-")}`}>
                    {/* Category Label/Heading with elegant gold accent line */}
                    <div className="flex items-center gap-4 pt-4">
                      <h3 className="text-base sm:text-lg md:text-xl font-serif text-[#061F46] font-normal tracking-wider whitespace-nowrap">{cat.name}</h3>
                      <div className="flex-grow h-[0.5px] bg-[#D9C7A0]/30" />
                      <span className="text-[9px] sm:text-xs font-mono text-[#AC9666] font-light tracking-widest whitespace-nowrap uppercase">{cat.count} curated items</span>
                    </div>

                    {/* Products Grid: 2 per row on mobile, 4 on medium, 5 on desktop */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                      {cat.products.map((p) => (
                        <div key={p.id}>
                          <ProductCard
                            product={p}
                            onSelect={handleSelectProduct}
                            isWishlisted={state.wishlist.includes(p.id)}
                            onToggleWishlist={handleToggleWishlist}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* THREE COLUMN GRID: FEATURED SHOWROOMS */}
            <div className="bg-[#FAF7F2] border-b border-[#D9C7A0]/20 py-20" id="home-featured-showcase">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#AC9666] font-cinzel font-bold">Featured Specimens</p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#061F46] tracking-wider uppercase leading-tight">The Coimbatore Elite Selection</h2>
                  <div className="w-16 h-[1.5px] bg-[#D9C7A0] mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {featuredProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => handleSelectProduct(p.id)}
                      className="bordered-card relative bg-[#061F46] hover:bg-[#0c2246] text-[#FAF7F2] border border-[#D9C7A0]/20 rounded-xs overflow-hidden cursor-pointer group shadow-lg flex flex-col justify-between h-full hover:border-[#D9C7A0]/70 transition-all duration-500 hover:-translate-y-1.5"
                    >
                      <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative">
                        <img 
                          src={p.images[0]} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 filter brightness-95" 
                          referrerPolicy="no-referrer"
                        />
                        {p.badge && (
                          <span className="absolute top-4 left-4 bg-[#061F46] text-[#D9C7A0] border border-[#D9C7A0]/30 px-3 py-1 text-[8px] uppercase tracking-widest font-semibold font-cinzel">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-6 bg-[#061F46] group-hover:bg-[#0c2246] transition-colors duration-300 space-y-4 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9C7A0] font-cinzel block">{p.category}</span>
                          <h4 className="text-base font-serif font-normal text-white truncate group-hover:text-[#D9C7A0] transition duration-200 uppercase tracking-widest">{p.name}</h4>
                        </div>
                        <div className="flex justify-between items-baseline pt-3 border-t border-white/5">
                          <span className="text-sm font-serif font-semibold text-[#D9C7A0]">₹{p.price.toLocaleString("en-IN")}</span>
                          <span className="text-[9px] font-cinzel tracking-widest text-[#D9C7A0] hover:underline uppercase flex items-center gap-1 font-bold">Acquire Specimen <ChevronRight className="w-3" /></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Curated Gifting Destination Selection (Visual Grid) */}
            <React.Suspense fallback={null}>
              <GiftingSection 
                onSelectCategory={handleSelectNavCategory}
                onSelectCollection={handleSelectNavCollection}
                onSelectView={(v) => setView(v as any)}
              />
            </React.Suspense>

            {/* ARTISAN STORY SEGMENT */}
            <StorySection />

            {/* TRUST CRITERIAS ROW */}
            <TrustSection />

            {/* UGC Lifestyle Shoppable Feed Carousel */}
            <React.Suspense fallback={null}>
              <UgcFeedSection 
                onSelectProduct={handleSelectProduct}
                onAddToCartDirect={handleAddToCart}
              />
            </React.Suspense>

            {/* THE KIARA PROMISE: THREE-COLUMN SIGNATURE MATERIALS */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 border-b border-[#D9C7A0]/25">
              <div className="text-center space-y-3">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#AC9666] font-cinzel font-bold bg-[#102B5A]/10 px-3.5 py-1 border border-[#D9C7A0]/20 inline-block font-semibold">The Kiara Promise</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#061F46] tracking-wider uppercase">Signature Materials</h2>
                <div className="w-16 h-[1.5px] bg-[#D9C7A0] mx-auto mt-4" />
              </div>

              {/* Bento Grid highlighting main conversion attributes */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Promo Card 1: Waterproof */}
                <div onClick={() => setView("catalog")} className="group cursor-pointer select-none bg-white p-8 rounded-sm shadow-xs border border-[#D9C7A0]/30 hover:border-[#D9C7A0] transition-all duration-300 hover:shadow-lg flex flex-col justify-between h-[280px]">
                  <div className="space-y-4">
                    <span className="text-xs text-[#AC9666] tracking-widest font-cinzel font-bold">01 / SHOWER SAFE</span>
                    <h3 className="font-serif text-xl font-normal text-[#061F46] uppercase tracking-wider">100% Waterproof</h3>
                    <p className="text-xs text-[#3D3D3D] leading-relaxed font-sans font-light">
                      Never take your jewelry off. Our signature solid 316L Surgical Stainless Steel base underlying thick gold layers handles baths, sweat, exercise, and pools with absolute ease.
                    </p>
                  </div>
                  <span className="text-[10px] font-cinzel tracking-widest uppercase text-[#AC9666] group-hover:underline flex items-center gap-1 font-bold">Explore Waterproof Range <ChevronRight className="w-3.5 h-3.5" /></span>
                </div>

                {/* Promo Card 2: Anti-Tarnish */}
                <div onClick={() => setView("catalog")} className="group cursor-pointer select-none bg-white p-8 rounded-sm shadow-xs border border-[#D9C7A0]/30 hover:border-[#D9C7A0] transition-all duration-300 hover:shadow-lg flex flex-col justify-between h-[280px]">
                  <div className="space-y-4">
                    <span className="text-xs text-[#AC9666] tracking-widest font-cinzel font-bold font-semibold">02 / ADVANCED PVD</span>
                    <h3 className="font-serif text-xl font-normal text-[#061F46] uppercase tracking-wider">Anti-Tarnish Assurance</h3>
                    <p className="text-xs text-[#3D3D3D] leading-relaxed font-sans font-light">
                      No oxidation. No green skin. Our Physical Vapor Deposition technique applies key gold coats inside an ultra-sterile vacuum environment, binding the molecules molecularly.
                    </p>
                  </div>
                  <span className="text-[10px] font-cinzel tracking-widest uppercase text-[#AC9666] group-hover:underline flex items-center gap-1 font-bold font-semibold">Explore Anti-Tarnish Selection <ChevronRight className="w-3.5 h-3.5" /></span>
                </div>

                {/* Promo Card 3: Hypoallergenic */}
                <div onClick={() => setView("about")} className="group cursor-pointer select-none bg-[#061F46] p-8 rounded-sm shadow-xs border border-[#D9C7A0]/20 hover:border-[#D9C7A0] transition-all duration-300 hover:shadow-lg flex flex-col justify-between h-[280px]">
                  <div className="space-y-4">
                    <span className="text-xs text-[#D9C7A0] tracking-widest font-cinzel font-bold font-semibold">03 / COIMBATORE ATELIER</span>
                    <h3 className="font-serif text-xl font-normal text-white uppercase tracking-wider">Hypoallergenic Nickel-Free</h3>
                    <p className="text-xs text-[#FAF7F2]/80 leading-relaxed font-sans font-light">
                      Specially modeled for delicate Indian skin tones. 100% bio-compatible surgical core prevents redness, rashes, and chemical irritations permanently. Safe to sleep with.
                    </p>
                  </div>
                  <span className="text-[10px] font-cinzel tracking-widest uppercase text-[#D9C7A0] group-hover:underline flex items-center gap-1 font-bold font-semibold">Read Founder's Letter <ChevronRight className="w-3.5 h-3.5" /></span>
                </div>

              </div>
            </div>

            {/* TESTIMONIALS SECTION CAROUSEL */}
            <div className="bg-[#FAF7F2] text-[#3D3D3D] py-16 md:py-20 border-b border-[#D9C7A0]/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <React.Suspense fallback={null}>
                  <Testimonials
                    state={state}
                    activeProductId="all"
                    productName="Curated Selection"
                  />
                </React.Suspense>
              </div>
            </div>

          </div>
        )}

        {/* VIEW: CATALOG VIEW */}
        {state.currentView === "catalog" && (
          <ProductCatalog
            state={state}
            onSelectProduct={handleSelectProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCartDirect={(p, size, e) => { handleAddToCart(p, 1, e); setView("cart"); }}
            initialCategory={catalogCategoryFilter}
            initialCollection={catalogCollectionFilter}
            onClearInitialFilters={() => { setCatalogCategoryFilter(""); setCatalogCollectionFilter(""); }}
          />
        )}

        {/* VIEW: PRODUCT DETAIL */}
        {state.currentView === "product-detail" && selectedProduct && (
          <div className="animate-fade-in bg-[#FAF7F2] text-[#3D3D3D] py-12" id="product-details-view">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              
              <button 
                onClick={() => setView("catalog")}
                className="text-[#061F46] hover:text-[#D9C7A0] uppercase tracking-widest text-xs flex items-center gap-2 cursor-pointer font-cinzel font-bold"
                id="back-to-catalogue"
              >
                ← Return to Showroom Showcases
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Images grid gallery */}
                <div className="space-y-4" id="atelier-image-inspection-grid">
                  <LusterMagnifier 
                    src={selectedProduct.images[activeImageIdx]} 
                    alt={selectedProduct.name} 
                    className="aspect-square w-full h-[320px] md:h-[450px]"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    {selectedProduct.images.map((img, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setActiveImageIdx(idx)}
                        className={`aspect-square rounded-sm overflow-hidden border bg-white shadow-xs focus:outline-none transition-all duration-200 cursor-pointer ${
                          activeImageIdx === idx 
                            ? "border-[#D9C7A0] ring-1 ring-[#D9C7A0] scale-102" 
                            : "border-[#D9C7A0]/25 opacity-75 hover:opacity-100"
                        }`}
                        id={`gallery-thumb-${idx}`}
                      >
                        <img src={img} alt={`alt-${idx}`} className="w-full h-full object-cover filter brightness-95" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details layout right column */}
                <div className="space-y-5" id="pdp-details-right-col">
                  
                  {/* 1. PRODUCT TITLE */}
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#AC9666] font-cinzel font-bold">{selectedProduct.category}</span>
                    <h1 className="text-2xl sm:text-3xl font-serif text-[#061F46] leading-tight tracking-wide font-medium uppercase min-w-0" id="pdp-main-title">
                      {selectedProduct.name}
                    </h1>
                  </div>

                  {/* 2. SKU / PRODUCT CODE */}
                  <div className="text-[11px] sm:text-xs text-neutral-500 font-sans tracking-widest font-normal" id="pdp-sku-line">
                    JWJ{selectedProduct.id.substring(0, 5).toUpperCase()}
                  </div>

                  {/* 3. REVIEWS ROW */}
                  <div className="flex items-center gap-1.5 pt-1" id="pdp-reviews-row">
                    <div className="flex items-center text-[#DC2626]">
                      <Star className="w-4 h-4 fill-current text-[#DC2626]" />
                      <Star className="w-4 h-4 fill-current text-[#DC2626]" />
                      <Star className="w-4 h-4 fill-current text-[#DC2626]" />
                      <Star className="w-4 h-4 fill-current text-[#DC2626]" />
                      <Star className="w-4 h-4 fill-current text-[#DC2626] opacity-90" />
                    </div>
                    <span className="text-xs text-stone-600 font-sans ml-1 font-medium">
                      {(selectedProduct.rating * 5).toFixed(0)} reviews
                    </span>
                  </div>

                  {/* 4. PRICING SECTION */}
                  <div className="pt-2 space-y-1.5" id="pdp-pricing-structure">
                    {/* Crossed out MRP */}
                    <div className="text-stone-500 line-through text-xs font-sans">
                      MRP: ₹{(selectedProduct.originalPrice || Math.round(selectedProduct.price * 1.5 + 1350)).toLocaleString("en-IN")}.00
                    </div>

                    {/* RED COUPON/OFFER STRIP */}
                    <div>
                      <span className="bg-[#DC2626] text-white font-sans text-[10px] sm:text-[11px] font-semibold py-1 px-3 uppercase tracking-wider rounded-[1px] inline-block">
                        Extra 50% off USE CODE- END50
                      </span>
                    </div>

                    {/* Bold Large Final Price & Savings */}
                    <div className="flex items-baseline gap-3.5 pt-1">
                      <span className="text-2xl sm:text-3xl font-sans font-bold text-[#061F46]">
                        ₹{selectedProduct.price.toLocaleString("en-IN")}.00
                      </span>
                      <span className="text-xs sm:text-sm text-[#9B2C2C] font-semibold font-sans">
                        Save {Math.round((((selectedProduct.originalPrice || Math.round(selectedProduct.price * 1.5 + 1350)) - selectedProduct.price) / (selectedProduct.originalPrice || Math.round(selectedProduct.price * 1.5 + 1350))) * 100)}%
                      </span>
                    </div>

                    {/* Tax note */}
                    <div className="text-[11px] text-stone-500 font-sans">
                      (incl. of all taxes)
                    </div>
                  </div>

                  {/* 5. CASHBACK OFFER */}
                  <div className="pt-2" id="pdp-cashback-emi">
                    <span className="inline-flex items-center bg-[#25D366]/10 text-[#0F6F32] border border-[#25D366]/20 text-[9.5px] font-bold px-2.5 py-1 uppercase tracking-wider rounded-[1px] font-sans">
                      Flat 10% cashback up to ₹300
                    </span>
                  </div>

                  {/* 6. LIVE VIEWING COUNTER */}
                  <div className="bg-[#FDF2F4] border border-[#F5E1E4] text-[#742A2A] rounded-sm py-2.5 px-4 mt-3 flex items-center gap-2 text-xs font-sans shadow-2xs" id="pdp-viewer-counter">
                    <svg className="w-4 h-4 text-[#742A2A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <span>
                      <strong className="font-bold">{(800 + (selectedProduct.name.length * 7) % 150)}</strong> People viewing this right now
                    </span>
                  </div>

                  {/* 8. TRUST BADGES */}
                  <div className="grid grid-cols-3 gap-2 border-y border-[#D9C7A0]/20 py-5 mt-6 text-center font-sans" id="pdp-trust-badges">
                    <div className="flex flex-col items-center space-y-1.5">
                      {/* Diamond shape */}
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 12L12 3l6 9-6 9-6-9z" />
                      </svg>
                      <span className="text-[10px] sm:text-xs text-[#061F46] font-medium leading-tight text-center">Premium Metal Alloy</span>
                    </div>
                    
                    <div className="flex flex-col items-center space-y-1.5">
                      {/* Trusted by lakhs/group */}
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m16-10a4 4 0 11-8 0 4 4 0 018 0zm-2-7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-[10px] sm:text-xs text-[#061F46] font-medium leading-tight text-center">Trusted by 10 Lakh+ people</span>
                    </div>

                    <div className="flex flex-col items-center space-y-1.5">
                      {/* Shield check */}
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-[10px] sm:text-xs text-[#061F46] font-medium leading-tight text-center">1 Year Warranty</span>
                    </div>
                  </div>

                  {/* 6. QUANTITY SELECTOR */}
                  <div className="space-y-1.5" id="pdp-quantity-selector">
                    <span className="text-[9.5px] font-bold text-neutral-500 uppercase tracking-widest block font-sans">QUANTITY</span>
                    <div className="inline-flex items-center border border-neutral-300 bg-white shadow-3xs">
                      <button 
                        type="button"
                        onClick={() => setDetailQty(prev => Math.max(1, prev - 1))}
                        className="px-3.5 py-1.5 text-stone-600 hover:bg-neutral-50 transition text-sm cursor-pointer border-r border-neutral-200"
                        id="qty-decrement"
                      >
                        −
                      </button>
                      <span className="px-6 py-1.5 text-stone-800 font-medium text-xs select-none font-sans">
                        {detailQty}
                      </span>
                      <button 
                        type="button"
                        onClick={() => setDetailQty(prev => prev + 1)}
                        className="px-3.5 py-1.5 text-stone-600 hover:bg-neutral-50 transition text-sm cursor-pointer border-l border-neutral-200"
                        id="qty-increment"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* 10. CTA BUTTONS */}
                  <div className="grid grid-cols-1 gap-3.5 pt-4 font-sans" id="pdp-cta-block">
                    <CartBlastEffect>
                      <button
                        onClick={(e) => { handleAddToCart(selectedProduct, detailQty, e); setView("cart"); }}
                        className="w-full py-4 bg-white border border-[#061F46] hover:bg-neutral-50 text-[#061F46] text-xs font-bold uppercase tracking-widest rounded-sm transition-all duration-350 cursor-pointer text-center active:scale-98 font-sans"
                        id="add-to-cart-specimen-btn"
                      >
                        ADD TO CART
                      </button>
                    </CartBlastEffect>

                    <button
                      onClick={(e) => { handleAddToCart(selectedProduct, detailQty, e); setView("checkout"); }}
                      className="w-full py-4 bg-[#061F46] hover:bg-[#102B5A] text-white text-xs font-bold uppercase tracking-widest rounded-sm transition-all duration-350 cursor-pointer text-center active:scale-98 shadow-sm font-sans"
                      id="buy-it-now-specimen-btn"
                    >
                      BUY NOW
                    </button>
                  </div>

                  {/* Wishlist toggle integrated seamlessly underneath */}
                  <div className="pt-2 text-center">
                    <button
                      onClick={(e) => handleToggleWishlist(selectedProduct.id, e)}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider font-sans text-neutral-500 hover:text-[#061F46] transition cursor-pointer"
                      id="details-wishlist-toggle"
                    >
                      <Heart className={`w-4 h-4 ${state.wishlist.includes(selectedProduct.id) ? "fill-[#DC2626] text-[#DC2626]" : "text-stone-500"}`} />
                      <span>{state.wishlist.includes(selectedProduct.id) ? "In Your Saved Wishlist" : "Save to Secret Wishlist"}</span>
                    </button>
                  </div>

                  {/* Description segment */}
                  <div className="pt-2 text-xs text-[#3D3D3D]/90 leading-relaxed font-sans font-light">
                    {selectedProduct.description}
                  </div>

                </div>
              </div>

              {/* Product reviews list section */}
              <div className="pt-8 bg-[#FAF7F2] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                <React.Suspense fallback={null}>
                  <Testimonials
                    state={state}
                    activeProductId={selectedProduct.id}
                    productName={selectedProduct.name}
                  />
                </React.Suspense>
              </div>

            </div>
          </div>
        )}

        {/* VIEW: DEDICATED WISHLIST VIEW (Linked via Navbar Link) */}
        {state.currentView === "wishlist" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8 animate-fade-in" id="wishlist-page-view">
            <div className="text-center md:text-left border-b border-[#D9C7A0]/20 pb-8 space-y-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D9C7A0] font-cinzel font-bold">Patron Vault</p>
              <h2 className="text-3xl md:text-5xl font-cinzel text-[#061F46] font-light leading-tight">Your Saved Wishlist</h2>
            </div>

            {state.wishlist.length === 0 ? (
              <div className="text-center py-20 bg-white border border-[#D9C7A0]/20 rounded-sm space-y-4" id="empty-wl-box">
                <p className="text-[#061F46] font-cinzel text-lg tracking-widest uppercase">Your Wishlist selection is empty</p>
                <p className="text-xs text-[#3D3D3D]/60 max-w-sm mx-auto font-sans font-light leading-relaxed">
                  Bookmark masterpieces from our showroom collections to monitor availability and discover new arrivals.
                </p>
                <button 
                  onClick={() => setView("catalog")}
                  className="px-6 py-3 bg-[#061F46] text-[#D9C7A0] hover:bg-[#102B5A] text-xs font-cinzel tracking-widest uppercase transition rounded-sm cursor-pointer font-bold"
                  id="wl-return-catalogue"
                >
                  Explore Showroom Catalog
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in" id="wishlist-grid-list">
                {wlProducts.map(p => (
                  <div key={p.id} className="bordered-card relative bg-[#061F46] text-white rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#D9C7A0] group">
                    <div className="relative aspect-square overflow-hidden bg-neutral-900">
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                      
                      {/* Delete index item */}
                      <button 
                        onClick={(e) => handleToggleWishlist(p.id, e)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 hover:bg-red-950 text-white hover:text-red-400 transition cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-4 space-y-4 bg-[#061F46]">
                      <div className="space-y-1">
                        <span className="text-[9px] text-[#D9C7A0] uppercase tracking-wider block font-cinzel">{p.category}</span>
                        <h4 className="text-sm font-cinzel font-light text-white truncate">{p.name}</h4>
                        <p className="text-xs font-serif text-[#D9C7A0] font-semibold">₹{p.price.toLocaleString("en-IN")}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => handleSelectProduct(p.id)}
                          className="py-1.5 text-[9px] border border-[#D9C7A0]/30 hover:border-[#D9C7A0] text-[#D9C7A0] font-cinzel uppercase tracking-wider text-center"
                        >
                          Details
                        </button>
                        <button 
                          onClick={(e) => { handleAddToCart(p, 1, e); setView("cart"); }}
                          className="py-1.5 text-[9px] bg-[#D9C7A0] text-[#061F46] font-semibold text-center hover:bg-white"
                        >
                          Acquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW: PAGE 4 — About Us (Built fully custom as requested) */}
        {state.currentView === "about" && (
          <div className="animate-fade-in-up space-y-16 py-12 font-sans text-[#3D3D3D] bg-[#FAF7F2]" id="about-us-view-page">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              
              {/* Header Title with Coimbatore reference */}
              <div className="text-center space-y-3">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#D9C7A0] bg-[#061F46] px-4 py-1 font-cinzel font-semibold inline-block">The Coimbatore Legacy</span>
                <h1 className="text-3xl md:text-5xl font-cinzel text-[#061F46] font-light leading-tight tracking-widest">
                  Our Legacy of Trust
                </h1>
                <div className="h-px w-20 bg-[#D9C7A0] mx-auto mt-4" />
              </div>

              {/* Founder's Premium Note / Letter column */}
              <div className="bg-white border border-[#D9C7A0]/30 p-8 md:p-12 shadow-sm rounded-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-center" id="founder-col">
                <div className="md:col-span-1 text-center space-y-4">
                  <div className="w-32 h-32 rounded-full border border-[#D9C7A0]/60 mx-auto overflow-hidden bg-neutral-100">
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop" 
                      alt="Anjali CBE, Founder of Kiara Jewels CBE" 
                      className="w-full h-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-cinzel text-[#061F46] font-bold">Anjali CBE</h4>
                    <p className="text-[10px] uppercase text-[#D9C7A0] tracking-widest font-semibold font-cinzel">Managing Proprietor</p>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4 relative">
                  <Quote className="absolute -top-6 -left-6 w-12 h-12 text-[#D9C7A0]/10" />
                  <h3 className="text-lg font-cinzel font-light text-[#061F46] italic">"Luxury is not about the price tag; it is about the endurance of the memory it honors."</h3>
                  <p className="text-xs text-[#3D3D3D] leading-relaxed font-sans font-light font-sans">
                    Welcome to Kiara Jewels CBE. Having lived and breathed Coimbatore's unmatched metallurgical heritage for decades, I noticed a striking void. Modern women had to choose between highly overpriced solid-gold items or extremely cheap, reactive metal alloy counter counterfeits that change color after a brief afternoon of wear.
                  </p>
                  <p className="text-xs text-[#3D3D3D] leading-relaxed font-sans font-light font-sans">
                    Kiara Jewels CBE was founded as a proud, women-led boutique dedicated to rewriting this story. We combined high-durability surgical-grade cores with advanced Physical Vapor Deposition techniques to curate anti-tarnish, waterproof treasures that look identical to solid gold, at a fraction of standard prices. Every piece is safe, persistent, and handled with meticulous Indian pride. Thank you for walking this golden path with us.
                  </p>
                </div>
              </div>

              {/* Promise Cards (Waterproof, Anti-Tarnish, Hypoallergenic, 6-Month Warranty) */}
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#D9C7A0] font-cinzel font-semibold">The Core Pillars</p>
                  <h3 className="text-2xl font-cinzel text-[#061F46] tracking-wide font-light">Our Four Safeguards</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="safeguards-panel">
                  
                  {/* Promise Card 1: Waterproof */}
                  <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 text-center space-y-3 shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#102B5A]/5 border border-[#D9C7A0]/50 flex items-center justify-center mx-auto text-[#061F46]">
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <h4 className="text-sm font-cinzel text-[#061F46] font-semibold">100% Showerproof</h4>
                    <p className="text-[11px] text-[#3D3D3D]/80 leading-relaxed font-sans font-light">Can be worn safely in local streams, tap waters, showers, workouts, and swimming pools without oxidation.</p>
                  </div>

                  {/* Promise Card 2: Anti-Tarnish */}
                  <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 text-center space-y-3 shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#102B5A]/5 border border-[#D9C7A0]/50 flex items-center justify-center mx-auto text-[#061F46]">
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h4 className="text-sm font-cinzel text-[#061F46] font-semibold">Anti-Tarnish Coating</h4>
                    <p className="text-[11px] text-[#3D3D3D]/80 leading-relaxed font-sans font-light">Molecularly bound 18K Yellow Gold coat executed under dry-vacuum environment that halts natural blackening.</p>
                  </div>

                  {/* Promise Card 3: Hypoallergenic */}
                  <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 text-center space-y-3 shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#102B5A]/5 border border-[#D9C7A0]/50 flex items-center justify-center mx-auto text-[#061F46]">
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h4 className="text-sm font-cinzel text-[#061F46] font-semibold">Hypoallergenic Safe</h4>
                    <p className="text-[11px] text-[#3D3D3D]/80 leading-relaxed font-sans font-light">100% bio-compatible medical-grade base structure containing zero traces of harmful nickel, lead, or tin alloys.</p>
                  </div>

                  {/* Promise Card 4: Warranty */}
                  <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 text-center space-y-3 shadow-2xs">
                    <div className="w-10 h-10 rounded-full bg-[#102B5A]/5 border border-[#D9C7A0]/50 flex items-center justify-center mx-auto text-[#061F46]">
                      <svg className="w-5 h-5 text-[#061F46]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12H4.828a1 1 0 01-.707-1.707l1.414-1.414A1 1 0 005.828 8H9m0 4v6.172c0 .53-.21 1.04-.586 1.414l-1.5 1.5C6.39 23.61 5.4 22.9 5.4 22v-4.172c0-.53-.21-1.04-.586-1.414l-1.5-1.5C2.39 13.9 2.1 12.9 2.1 12h6.9m0 0V4" />
                      </svg>
                    </div>
                    <h4 className="text-sm font-cinzel text-[#061F46] font-semibold">6 Months Warranty</h4>
                    <p className="text-[11px] text-[#3D3D3D]/80 leading-relaxed font-sans font-light">Every single purchase triggers an authenticated digital electronic warranty code for high protection integrity.</p>
                  </div>

                </div>
              </div>

              {/* WHY CHOOSE US TABULAR COMPARISON */}
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#D9C7A0] font-cinzel font-semibold">Scientific Breakdown</p>
                  <h3 className="text-2xl font-cinzel text-[#061F46] tracking-wide font-light">Why Choose Kiara Jewels CBE?</h3>
                </div>

                <div className="overflow-x-auto border border-[#D9C7A0]/30 rounded-sm">
                  <table className="w-full text-xs text-left bg-white font-sans">
                    <thead className="bg-[#061F46] text-[#FAF7F2] font-cinzel tracking-wider text-[10px]">
                      <tr>
                        <th className="p-4 border-b border-[#D9C7A0]/20">Attribute Spec</th>
                        <th className="p-4 border-b border-[#D9C7A0]/20 text-[#D9C7A0]">Kiara Jewels CBE (Surgical Steel)</th>
                        <th className="p-4 border-b border-[#D9C7A0]/20 text-white/50">Standard Local Plating (Brass/Zinc)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9C7A0]/20">
                      <tr>
                        <td className="p-4 font-semibold text-[#061F46]">Underlying Core Metal</td>
                        <td className="p-4 text-[#061F46]">Solid 316L Surgical/Medical Stainless Steel Core</td>
                        <td className="p-4 text-[#3D3D3D]/70">Low-grade raw Brass, Copper, or contaminated alloys</td>
                      </tr>
                      <tr className="bg-[#FAF7F2]/50">
                        <td className="p-4 font-semibold text-[#061F46]">Application of Gold</td>
                        <td className="p-4 text-[#061F46]">Vaporized 18K Yellow Gold deposited in dry vacuum</td>
                        <td className="p-4 text-[#3D3D3D]/70">Standard wet water-chemical gilding / flash electroplating</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#061F46]">Water, Moisture & Swim safe</td>
                        <td className="p-4 text-[#061F46] font-medium flex items-center gap-1"><span className="text-green-600 font-bold">✓</span> Yes, 100% rustproof forever</td>
                        <td className="p-4 text-[#3D3D3D]/70">No, triggers structural tarnish within 3 hours</td>
                      </tr>
                      <tr className="bg-[#FAF7F2]/50">
                        <td className="p-4 font-semibold text-[#061F46]">Hypoallergenic Skincare</td>
                        <td className="p-4 text-[#061F46] font-medium">100% red-rash free for sensitive skin</td>
                        <td className="p-4 text-[#3D3D3D]/70">Chemical reaction leaves green stains on skin</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#061F46]">Expected Shelf Durability</td>
                        <td className="p-4 text-[#061F46]">2 - 5 Years with simple soap washes</td>
                        <td className="p-4 text-[#3D3D3D]/70">1.5 Weeks before chrome completely peels off</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* INTERACTIVE NUMBERS GRID MILESTONES */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stats-board">
                <div className="bg-[#061F46] p-6 text-center border border-[#D9C7A0]/25 rounded-sm">
                  <div className="text-3xl font-cinzel text-[#D9C7A0] font-bold">12,000+</div>
                  <div className="text-[9px] uppercase tracking-widest text-[#FAF7F2]/60 font-cinzel pt-1">Patrons Served</div>
                </div>
                <div className="bg-[#061F46] p-6 text-center border border-[#D9C7A0]/25 rounded-sm">
                  <div className="text-3xl font-cinzel text-[#D9C7A0] font-bold">450+</div>
                  <div className="text-[9px] uppercase tracking-widest text-[#FAF7F2]/60 font-cinzel pt-1">Specimen Models</div>
                </div>
                <div className="bg-[#061F46] p-6 text-center border border-[#D9C7A0]/25 rounded-sm">
                  <div className="text-3xl font-cinzel text-[#D9C7A0] font-bold">0%</div>
                  <div className="text-[9px] uppercase tracking-widest text-[#FAF7F2]/60 font-cinzel pt-1">Tarnish Claims</div>
                </div>
                <div className="bg-[#061F46] p-6 text-center border border-[#D9C7A0]/25 rounded-sm">
                  <div className="text-3xl font-cinzel text-[#D9C7A0] font-bold">CBE Pride</div>
                  <div className="text-[9px] uppercase tracking-widest text-[#FAF7F2]/60 font-cinzel pt-1">Made in Coimbatore</div>
                </div>
              </div>

              {/* LUXURY E-COMMERCE FAQ ACCORDION */}
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#D9C7A0] font-cinzel font-semibold">Atelier Knowledge Hub</p>
                  <h3 className="text-2xl font-cinzel text-[#061F46] tracking-wide font-light">Frequently Answered Queries</h3>
                </div>

                <div className="space-y-3" id="faq-accordion-container">
                  {[
                    {
                      q: "Is the jewelry genuinely 100% waterproof?",
                      a: "Absolutely. Standard solid gold tarnishes very minimally, but cheap imitation gold plated silver rusts instantly. Our pieces use clinical-grade Solid 316S Surgical Steel finished using solid 18K Yellow Gold Molecular vaporized contours in dry chambers. It will never rust, flake, blacken, or tarnish when matching everyday elements."
                    },
                    {
                      q: "Will this trigger allergy rashes on raw ears or sensitive skin?",
                      a: "No, never. Rashes and biological skin reactions are fueled by cheap nickel and lead impurities used inside base copper, bronze or pewter loops. Kiara Jewels CBE commits to double vacuuming, using 100% hypoallergenic surgical steel and solid medical titanium cores entirely free of skin irritants."
                    },
                    {
                      q: "How does the Coimbatore shipping and transit flow operate?",
                      a: "We process and clear all transactions inside 24 hours. Delivery parcels are sequentially packed in highly sterilized storage sleeves and dispatched from our Coimbatore headquarters using trusted courier services (Blue Dart or Delhivery) in highly tracked envelopes."
                    },
                    {
                      q: "How should I clean and preserve the champagne mirror finish?",
                      a: "Simply clean the pieces of accumulated dirt, lotion, or skin sebum using regular mild soap or handwash liquid and ambient running tap water. Dry using a soft lint-free microfiber fabric to permanently preserve the deep metallic reflection."
                    }
                  ].map((faq, idx) => (
                    <div key={idx} className="bg-white border border-[#D9C7A0]/35 rounded-sm overflow-hidden text-xs">
                      <button 
                        onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                        className="w-full p-4 text-left font-semibold text-[#061F46] hover:bg-[#FAF7F2] transition flex justify-between items-center cursor-pointer font-cinzel text-[11px] tracking-wide"
                        aria-expanded={openFaqIdx === idx}
                      >
                        <span>{faq.q}</span>
                        <span className="text-[#D9C7A0] font-bold text-sm block">
                          {openFaqIdx === idx ? "−" : "+"}
                        </span>
                      </button>
                      
                      {openFaqIdx === idx && (
                        <div className="p-4 bg-[#FAF7F2]/50 text-[#3D3D3D] leading-relaxed border-t border-[#D9C7A0]/15 font-sans font-light animate-fade-in">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW: SHOPPING CART */}
        {state.currentView === "cart" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-left" id="cart-showroom-view">
            
            {/* Elegant Compact Breadcrumb Section */}
            <div className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-widest text-[#a89070] font-semibold border-b border-[#e8e0d0]/60 pb-4 select-none mb-8">
              <Home className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-300">›</span>
              <button 
                type="button" 
                onClick={() => setView("home")} 
                className="hover:text-[#b8892a] hover:underline cursor-pointer transition"
              >
                Collections
              </button>
              <span className="text-stone-300">›</span>
              <span className="text-[#b8892a] font-bold">My Cart</span>
            </div>

            {state.cart.length === 0 ? (
              <div className="text-center py-24 space-y-5 bg-white/40 border border-[#e8e0d0] rounded-xs select-none max-w-3xl mx-auto" id="empty-cart-card">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF7F2] border border-[#d4a84b]/20 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-[#b8892a]" />
                </div>
                <p className="text-[#b8892a] font-serif text-2xl font-light tracking-wide">Empty Selections Catalog</p>
                <p className="text-xs text-[#3D3D3D]/75 max-w-sm mx-auto leading-relaxed font-sans">
                  You have not added any pieces to your golden selection. Let's explore our handcrafted jewellery in the showroom.
                </p>
                <button 
                  onClick={() => setView("catalog")}
                  className="px-8 py-4 bg-[#1a1209] text-[#d4a84b] hover:bg-black text-xs uppercase tracking-widest font-sans font-bold transition duration-200 cursor-pointer shadow-xs active:scale-98"
                  id="cart-return-showroom"
                >
                  Explore Showroom
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Left Section: List items */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex justify-between items-baseline pb-4 border-b border-[#e8e0d0]">
                    <h3 className="font-serif text-2.5xl font-light text-[#1a1209]">Your Cart</h3>
                    <span className="text-xs tracking-wider uppercase text-[#a89070] font-sans font-bold select-none">
                      {state.cart.reduce((sum, item) => sum + item.qty, 0)} {state.cart.reduce((sum, item) => sum + item.qty, 0) === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="divide-y divide-[#e8e0d0]">
                    {state.cart.map((item, idx) => {
                      const displayBadge = item.product.badge || (item.product.price > 12000 ? "22kt" : "Classic");
                      const displayPurity = item.product.variants?.[0]?.purity || "18K Gold";
                      const displayMaterial = item.product.specifications?.Material || "Titanium Golden Accent";
                      
                      const baseOriginal = Math.round(item.product.price * 1.25);
                      const rowPrice = item.product.price * item.qty;
                      const rowOrigPrice = baseOriginal * item.qty;
                      const rowSaved = rowOrigPrice - rowPrice;

                      return (
                        <div 
                          key={idx} 
                          className="grid grid-cols-1 sm:grid-cols-[100px_1fr_auto] gap-6 py-6 items-start group transition duration-300"
                          id={`cart-item-${idx}`}
                        >
                          {/* Image box */}
                          <div className="w-[100px] h-[100px] bg-[#2d2318] border border-[#e8e0d0] flex items-center justify-center shrink-0 relative overflow-hidden shadow-xs rounded-[1px]">
                            <img 
                              src={item.product.images[0]} 
                              alt={item.product.name} 
                              className="w-full h-full object-cover group-hover:scale-103 transition duration-500" 
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute top-1.5 left-1.5 bg-[#1a1209] text-[#d4a84b] text-[8px] font-bold font-sans tracking-widest uppercase py-0.5 px-1.5 rounded-[1px]">
                              {displayBadge}
                            </span>
                          </div>

                          {/* Content block */}
                          <div className="space-y-2 text-left">
                            <h4 
                              onClick={() => handleSelectProduct(item.product.id)}
                              className="text-lg font-serif font-medium text-[#1a1209] hover:text-[#b8892a] cursor-pointer transition line-clamp-1"
                            >
                              {item.product.name}
                            </h4>
                            <p className="text-[10px] text-[#a89070] font-sans font-bold tracking-wider uppercase">
                              {displayPurity} · {item.product.category}
                            </p>

                            {/* Tags list */}
                            <div className="flex flex-wrap gap-1.5 pt-1.5 select-none">
                              <span className="border border-[#c8b88a] text-[9.5px] uppercase tracking-wide text-[#5a4a2a] px-2 py-0.5 bg-white font-medium">
                                {displayMaterial}
                              </span>
                            </div>

                            {/* Controls and items updates row */}
                            <div className="flex flex-wrap items-center gap-4 pt-3">
                              {/* Quantity selection buttons */}
                              <div className="flex items-center border border-[#d8cfc0] bg-white select-none">
                                <button 
                                  type="button"
                                  onClick={() => handleQtyChange(idx, -1)} 
                                  className="w-7 h-7 bg-transparent hover:bg-[#1a1209] hover:text-[#d4a84b] transition text-[#5a4a2a] font-bold flex items-center justify-center cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <div className="w-8 text-center text-xs font-semibold font-mono text-[#1a1209]">
                                  {item.qty}
                                </div>
                                <button 
                                  type="button"
                                  onClick={() => handleQtyChange(idx, 1)} 
                                  className="w-7 h-7 bg-transparent hover:bg-[#1a1209] hover:text-[#d4a84b] transition text-[#5a4a2a] font-bold flex items-center justify-center cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Wishlist and Delete triggers */}
                              <div className="flex items-center gap-1 select-none">
                                <button 
                                  type="button"
                                  onClick={(e) => handleToggleWishlist(item.product.id, e)}
                                  className="p-1.5 text-stone-400 hover:text-[#b8892a] transition cursor-pointer"
                                  aria-label="Wishlist toggler"
                                  title="Save for Later"
                                >
                                  <Heart className={`w-4 h-4 ${state.wishlist.includes(item.product.id) ? "fill-[#DF1B1B] text-[#DF1B1B]" : ""}`} />
                                </button>
                                <button 
                                  type="button"
                                  onClick={() => handleRemoveFromCart(idx)} 
                                  className="p-1.5 text-stone-400 hover:text-red-700 transition cursor-pointer"
                                  aria-label="Trash remover"
                                  title="Remove selection"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Pricing align right */}
                          <div className="text-left sm:text-right sm:min-w-[110px] space-y-1">
                            <span className="text-xl font-serif font-semibold text-[#b8892a] block">
                              ₹{rowPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-xs text-stone-400 line-through block">
                              ₹{rowOrigPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[10px] text-emerald-700 font-semibold tracking-wide block">
                              Save ₹{rowSaved.toLocaleString("en-IN")}
                            </span>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Section: Sticky order summary sidebar */}
                <div className="lg:col-span-1 bg-[#f3ede3] border border-[#e8e0d0] p-6 lg:sticky lg:top-24 rounded-xs text-left shadow-xs">
                  <h3 className="font-serif text-lg font-light text-[#1a1209] border-b border-[#e8e0d0]/80 pb-3 mb-4 select-none">
                    Order Summary
                  </h3>

                  {/* Calculations Details Table */}
                  <div className="space-y-3 font-sans text-xs text-[#5a4a2a]">
                    <div className={`rounded-xs p-3 text-[11px] font-semibold ${isFreeShippingUnlocked ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-[#fff6e8] text-[#5a4a2a] border border-[#e8d7b5]"}`}>
                      {freeShippingNotification}
                    </div>

                    {cartCountNotification && (
                      <div className="rounded-xs p-3 text-[11px] font-semibold bg-[#f7f2e8] border border-[#e8e0d0] text-[#5a4a2a]">
                        {cartCountNotification}
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="tracking-wide">Subtotal ({state.cart.reduce((sum, item) => sum + item.qty, 0)} items)</span>
                      <span className="font-semibold text-[#1a1209]">₹{cartSubtotal.toLocaleString("en-IN")}</span>
                    </div>

                    {state.appliedCoupon && !hasTrioBoxOffer && (
                      <div className="flex justify-between items-center text-emerald-800 font-bold bg-emerald-50 p-2 border border-emerald-100 rounded-2xs">
                        <span className="flex items-center gap-1 uppercase text-[9.5px] tracking-wider">
                          <Tag className="w-3.5 h-3.5 animate-bounce" /> {state.appliedCoupon.code} (10% OFF Applied)
                        </span>
                        <div className="flex items-center gap-2">
                          <span>−₹{couponDiscountAmount.toLocaleString("en-IN")}</span>
                          <button 
                            type="button" 
                            onClick={() => setState(prev => ({ ...prev, appliedCoupon: null }))}
                            className="text-[9px] text-[#c0392b] underline lowercase cursor-pointer hover:font-bold"
                          >
                            remove
                          </button>
                        </div>
                      </div>
                    )}

                    {hasTrioBoxOffer && (
                      <div className="flex justify-between items-center text-[#1a1209] bg-[#fff8f0] p-2 border border-[#e8d7b5] rounded-2xs">
                        <span className="text-[11px] uppercase tracking-[0.16em] font-bold">Trio Box Offer</span>
                        <span className="font-semibold">−₹{trioBoxDiscountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    {hasBuy4Offer && (
                      <div className="flex justify-between items-center text-[#1a1209] bg-[#fff8f0] p-2 border border-[#e8d7b5] rounded-2xs">
                        <span className="text-[11px] uppercase tracking-[0.16em] font-bold">Buy Any 4 Offer</span>
                        <span className="font-semibold">−₹{buy4DiscountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-emerald-800 font-medium">
                      <span>You saved</span>
                      <span>
                        ₹{(state.cart.reduce((acc, it) => acc + (Math.round(it.product.price * 0.25) * it.qty), 0) + couponDiscountAmount).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span>Platform Custom Fee</span>
                      <span className="text-emerald-800 font-semibold uppercase text-[10px]">Free</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span>Secure Shipping Fee</span>
                      <span className="text-emerald-800 font-semibold flex items-center gap-1.5">
                        Free <span className="line-through text-stone-400 font-normal">₹49</span>
                      </span>
                    </div>

                    {/* Grand totals payable */}
                    <div className="flex justify-between items-baseline pt-4 border-t border-[#d8cfc0] mt-4">
                      <span className="text-xs uppercase font-extrabold text-[#1a1209] tracking-wider">Total Payable</span>
                      <span className="text-2xl font-serif font-semibold text-[#b8892a]" id="s-total">
                        ₹{totalPayableAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Coupon section apply boxes */}
                  {!state.appliedCoupon && (
                    <div className="space-y-1.5 pb-5 select-none text-left">
                      <label htmlFor="coupon-input" className="text-[9px] text-[#5a4a2a] uppercase block font-extrabold tracking-wider">
                        Promo Coupon Code
                      </label>
                      <div className="relative flex">
                        <input 
                          type="text" 
                          id="coupon-input"
                          placeholder="e.g. KIARA10" 
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="bg-white px-3.5 py-2.5 text-xs border border-[#d8cfc0] border-r-0 rounded-l-xs flex-1 outline-none focus:border-[#b8892a] text-[#1a1209] placeholder-stone-300 font-sans"
                        />
                        <button 
                          type="button"
                          onClick={handleApplyCouponCode} 
                          className="px-4.5 bg-[#1a1209] text-[#d4a84b] hover:bg-black rounded-r-xs text-xs font-bold uppercase tracking-widest transition cursor-pointer font-sans"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && (
                        <p className="text-[10px] text-red-700 font-bold font-sans pt-1">
                          {couponError}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Checkout CTA trigger */}
                  <button 
                    type="button"
                    onClick={() => {
                      setAddressValidationError("");
                      setSelectedAddressIndex(null);
                      setEditingAddressIndex(null);
                      setDeleteConfirmIndex(null);

                      if (!state.user) {
                        setAuthModalOpen(true);
                        return;
                      }

                      // Do NOT auto-select an address. Prefill only contact fields.
                      setChkName(state.user.name);
                      setChkPhone(state.user.mobile || "");

                      // Clear delivery address fields so user must explicitly select an address.
                      setChkStreet("");
                      setChkCity("");
                      setChkState("");
                      setChkZip("");

                      setView("checkout");
                    }}
                    className="w-full py-4.5 bg-[#b8892a] hover:bg-[#d4a84b] text-[#1a1209] text-[11px] font-extrabold uppercase tracking-[0.18em] transition duration-200 rounded-xs cursor-pointer text-center flex items-center justify-center gap-2 select-none shadow-xs font-sans active:scale-98"
                    id="proceed-checkout-btn"
                  >
                    <Lock className="w-4 h-4 text-[#1a1209]" />
                    <span>Proceed tosecure checkout</span>
                  </button>

                  {/* Trust details cards list */}
                  <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[#e8e0d0] mt-5 select-none text-[10px] font-sans text-[#8a7a5a]">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span className="text-[#b8892a] text-xs">✦</span> Secure Payment
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span className="text-[#b8892a] text-xs">✦</span> BIS Sovereign stamp
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span className="text-[#b8892a] text-xs">✦</span> Easy returns status
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span className="text-[#b8892a] text-xs">✦</span> COD Available
                    </div>
                  </div>

                  {/* Accepted payment methods */}
                  <div className="pt-4 border-t border-[#e8e0d0]/60 mt-4 text-center select-none">
                    <p className="text-[9px] uppercase tracking-wider text-stone-400 font-bold mb-2 font-sans">Accepted payments</p>
                    <div className="flex gap-1.5 justify-center flex-wrap">
                      {["UPI", "Cards", "Netbanking", "COD"].map(pay => (
                        <span key={pay} className="text-[9px] uppercase tracking-wider px-2 py-0.5 border border-[#d8cfc0] text-[#8a7a5a] font-bold bg-white/40">{pay}</span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* CURATED RECOMMENDED PRODUCTS IN THE CART BOTTOM: "YOU MIGHT ALSO LOVE" */}
            {(() => {
              const recommendationList = ALL_NEW_ARRIVALS_PRODUCTS
                .filter(p => !state.cart.some(it => it.product.id === p.id))
                .slice(0, 4);
                
              if (recommendationList.length < 4) {
                const extraProds = ALL_NEW_ARRIVALS_PRODUCTS.filter(p => !recommendationList.some(r => r.id === p.id)).slice(0, 4 - recommendationList.length);
                recommendationList.push(...extraProds);
              }

              if (recommendationList.length === 0) return null;

              return (
                <div className="border-t border-[#e8e0d0] pt-12 mt-16 max-w-7xl mx-auto text-left" id="cart-recently">
                  <h3 className="font-serif text-2xl text-[#1a1209] font-normal">You might also love</h3>
                  <p className="text-xs text-[#a89070] font-sans font-light tracking-wide pb-6 mt-1">Handcrafted luxury masterpieces born from Coimbatore, curated for your specific taste</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="cart-rec-grid">
                    {recommendationList.map((recProd) => (
                      <div 
                        key={recProd.id} 
                        onClick={() => handleSelectProduct(recProd.id)}
                        className="bg-white border border-[#e8e0d0] cursor-pointer hover:-translate-y-1 hover:shadow-md transition duration-300 flex flex-col justify-between group"
                      >
                        <div className="aspect-square bg-[#FAF7F2] flex items-center justify-center relative overflow-hidden">
                          <img 
                            src={recProd.images[0]} 
                            alt={recProd.name} 
                            className="w-full h-full object-cover group-hover:scale-103 duration-500 transition" 
                            referrerPolicy="no-referrer" 
                          />
                        </div>
                        
                        <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                          <div>
                            <p className="text-sm font-serif font-medium text-[#1a1209] group-hover:text-[#b8892a] transition duration-200 line-clamp-1">{recProd.name}</p>
                            <p className="text-[11px] text-[#b8892a] font-semibold">₹{recProd.price.toLocaleString("en-IN")}</p>
                          </div>

                          <CartBlastEffect>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(recProd, 1, e);
                              }}
                              className="text-[9.5px] font-bold uppercase tracking-widest text-[#a89070] hover:text-[#b8892a] transition flex items-center gap-1.5 pt-1 border-t border-[#e8e0d0]/40 w-full mt-2"
                            >
                              <span>+ Add to cart</span>
                            </button>
                          </CartBlastEffect>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

          </div>
        )}

        {/* VIEW: CHECKOUT DETAILS & SECURE GATEWAY */}
        {state.currentView === "checkout" && (() => {
          // Address lists prep
          const displayAddresses = addresses.map((addr, idx) => ({
            id: idx,
            name: addr.name,
            tag: addr.type,
            street: addr.line1 + (addr.line2 ? ", " + addr.line2 : ""),
            line1: addr.line1,
            line2: addr.line2,
            city: addr.city,
            state: addr.state,
            zipCode: addr.pincode,
            phone: addr.mobile,
            isDefault: addr.isDefault
          }));

          const handleSaveNewAddress = (e: React.FormEvent) => {
            e.preventDefault();
            
            if (!newFullName.trim()) {
              setAddressValidationError("Full Name is required.");
              return;
            }
            if (!newContactPhone.trim()) {
              setAddressValidationError("Mobile Number is required.");
              return;
            }
            if (!newZipCode.trim() || newZipCode.trim().length !== 6) {
              setAddressValidationError("A valid 6-digit Pincode is required.");
              return;
            }
            if (!newFlat.trim()) {
              setAddressValidationError("Address Line 1 is required.");
              return;
            }
            if (!newCity.trim()) {
              setAddressValidationError("City is required.");
              return;
            }
            if (!newState.trim()) {
              setAddressValidationError("State is required.");
              return;
            }

            setAddressValidationError("");

            const newAddr = {
              id: editingAddressIndex !== null ? addresses[editingAddressIndex].id : Date.now(),
              name: newFullName.trim(),
              mobile: newContactPhone.trim(),
              pincode: newZipCode.trim(),
              line1: newFlat.trim(),
              line2: (newArea || "").trim(),
              city: newCity.trim(),
              state: newState.trim(),
              type: newAddressType,
              isDefault: isDefaultAddr
            };

            let updated = [...addresses];

            if (isDefaultAddr) {
              // Ensure no other address is default
              updated = updated.map(a => ({ ...a, isDefault: false }));
            }

            if (editingAddressIndex !== null) {
              updated[editingAddressIndex] = newAddr;
            } else {
              updated.push(newAddr);
            }

            // Force at least 1 default if list is not empty
            if (updated.length === 1) {
              updated[0].isDefault = true;
            }

            setAddresses(updated);

            const activeIdx = editingAddressIndex !== null ? editingAddressIndex : updated.length - 1;
            setSelectedAddressIndex(activeIdx);

            const item = updated[activeIdx];
            setChkStreet(`${item.line1}${item.line2 ? ", " + item.line2 : ""}`);
            setChkCity(item.city);
            setChkState(item.state);
            setChkZip(item.pincode);
            setChkName(item.name);
            setChkPhone(item.mobile);

            setNewAddressOpen(false);
            setEditingAddressIndex(null);
            setNewFullName("");
            setNewContactPhone("");
            setNewFlat("");
            setNewArea("");
            setNewZipCode("");
            setNewCity("");
            setNewState("");
            setIsDefaultAddr(false);
          };

          // Auto-select address updates values
          const selectAddressCard = (idx: number) => {
            setSelectedAddressIndex(idx);
            const item = displayAddresses[idx];
            if (item) {
              setChkStreet(item.street);
              setChkCity(item.city);
              setChkState(item.state);
              setChkZip(item.zipCode);
              setChkName(item.name);
              setChkPhone(item.phone);
            }
          };

          // Edit selected address loader
          const handleEditAddress = (idx: number, e: React.MouseEvent) => {
            e.stopPropagation();
            const addr = addresses[idx];
            if (addr) {
              setEditingAddressIndex(idx);
              setNewAddressOpen(true);
              setNewAddressType(addr.type || "home");
              setNewFullName(addr.name || "");
              setNewContactPhone(addr.mobile || "");
              setNewFlat(addr.line1 || "");
              setNewArea(addr.line2 || "");
              setNewZipCode(addr.pincode || "");
              setNewCity(addr.city || "");
              setNewState(addr.state || "");
              setIsDefaultAddr(!!addr.isDefault);
              setAddressValidationError("");
            }
          };

          // Delete selected address worker
          const handleDeleteAddress = (idx: number, e: React.MouseEvent) => {
            e.stopPropagation();
            const filtered = addresses.filter((_, i) => i !== idx);
            setAddresses(filtered);
            setDeleteConfirmIndex(null);

            if (selectedAddressIndex === idx) {
              if (filtered.length > 0) {
                const defaultIdx = filtered.findIndex(a => a.isDefault);
                const targetIdx = defaultIdx !== -1 ? defaultIdx : 0;
                setSelectedAddressIndex(targetIdx);
                const item = filtered[targetIdx];
                setChkStreet(`${item.line1}${item.line2 ? ", " + item.line2 : ""}`);
                setChkCity(item.city);
                setChkState(item.state);
                setChkZip(item.pincode);
                setChkName(item.name);
                setChkPhone(item.mobile);
              } else {
                setSelectedAddressIndex(null);
                setChkStreet("");
                setChkCity("");
                setChkState("");
                setChkZip("");
                setChkName("");
                setChkPhone("");
              }
            } else if (selectedAddressIndex !== null && selectedAddressIndex > idx) {
              setSelectedAddressIndex(selectedAddressIndex - 1);
            }
          };

          return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-left select-none" id="checkout-root-view">
              
              {/* Stepper progress bar */}
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 border-b border-[#e8e0d0]/60 pb-6 mb-10 text-[10px] uppercase tracking-[0.12em]">
                <div className="flex items-center gap-2 text-[#b8892a] cursor-pointer" onClick={() => setView("cart")}>
                  <div className="w-6 h-6 rounded-full bg-stone-100 text-[#b8892a] border border-[#b8892a] flex items-center justify-center font-bold">
                    <Check className="w-3 h-3 text-[#b8892a]" />
                  </div>
                  <span className="font-semibold">Cart</span>
                </div>
                <div className="w-8 h-[0.5px] bg-[#d8cfc0]"></div>
                <div className="flex items-center gap-2 text-[#1a1209]">
                  <div className="w-6 h-6 rounded-full bg-[#1a1209] text-[#d4a84b] border border-[#1a1209] flex items-center justify-center font-bold">
                    2
                  </div>
                  <span className="font-bold">Delivery</span>
                </div>
                <div className="w-8 h-[0.5px] bg-[#d8cfc0]"></div>
                <div className="flex items-center gap-2 text-stone-400">
                  <div className="w-6 h-6 rounded-full bg-white text-stone-400 border border-stone-200 flex items-center justify-center">
                    3
                  </div>
                  <span>Payment</span>
                </div>
                <div className="w-8 h-[0.5px] bg-[#d8cfc0]"></div>
                <div className="flex items-center gap-2 text-stone-400">
                  <div className="w-6 h-6 rounded-full bg-white text-stone-400 border border-stone-200 flex items-center justify-center">
                    4
                  </div>
                  <span>Confirm</span>
                </div>
              </div>

              {/* Main checkout content layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                
                {/* Left shipping/delivery/payment forms column */}
                <div className="lg:col-span-2 space-y-10">
                  
                  {/* CONTACT DETAILS SECTION */}
                  <div className="space-y-6">
                    <div className="flex items-baseline justify-between border-b border-[#e8e0d0] pb-3">
                      <h3 className="font-serif text-xl font-normal text-[#1a1209]">Contact Details</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* First name & Last Name mapped directly via split/join of chkName */}
                      <div className="space-y-2">
                        <label htmlFor="c-fname" className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">First Name</label>
                        <input 
                          type="text" 
                          id="c-fname"
                          placeholder="Priya"
                          value={chkName.split(" ")[0] || ""}
                          onChange={(e) => {
                            const lPart = chkName.split(" ").slice(1).join(" ") || "Krishnan";
                            setChkName(`${e.target.value} ${lPart}`.trim());
                          }}
                          className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-[#c0b09a] font-sans focus:bg-white focus:border-[#b8892a] outline-none rounded-none"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="c-lname" className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Last Name</label>
                        <input 
                          type="text" 
                          id="c-lname"
                          placeholder="Krishnan"
                          value={chkName.split(" ").slice(1).join(" ") || ""}
                          onChange={(e) => {
                            const fPart = chkName.split(" ")[0] || "Priya";
                            setChkName(`${fPart} ${e.target.value}`.trim());
                          }}
                          className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-[#c0b09a] font-sans focus:bg-white focus:border-[#b8892a] outline-none rounded-none"
                          required
                        />
                      </div>
                      
                      {/* Mobile & Email coordinates */}
                      <div className="space-y-2">
                        <label htmlFor="c-phone" className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Mobile Number</label>
                        <div className="relative flex">
                          <div className="bg-[#f3ede3] border border-[#d8cfc0] border-r-0 px-3 py-3 text-xs text-[#5a4a2a] select-none flex items-center justify-center font-semibold font-sans">
                            +91
                          </div>
                          <input 
                            type="tel" 
                            id="c-phone"
                            placeholder="98765 43210"
                            value={chkPhone.replace("+91", "").trim()}
                            onChange={(e) => setChkPhone(`+91 ${e.target.value.trim()}`)}
                            className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-[#c0b09a] font-sans focus:bg-white focus:border-[#b8892a] outline-none rounded-none"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="c-email" className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Email Address</label>
                        <input 
                          type="email" 
                          id="c-email"
                          placeholder="priya@example.com"
                          defaultValue={state.user?.email || "customer@kiarajewels.com"}
                          className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-[#c0b09a] font-sans focus:bg-white focus:border-[#b8892a] outline-none rounded-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* DELIVERY ADDRESS SECTION */}
                  <div className="space-y-6">
                    <div className="flex items-baseline justify-between border-b border-[#e8e0d0] pb-3">
                      <h3 className="font-serif text-xl font-normal text-[#1a1209]">Delivery Address</h3>
                      <button 
                        type="button"
                        onClick={() => {
                          setNewAddressOpen(true);
                          setEditingAddressIndex(null);
                          setNewFullName("");
                          setNewContactPhone("");
                          setNewFlat("");
                          setNewArea("");
                          setNewZipCode("");
                          setNewCity("");
                          setNewState("");
                          setIsDefaultAddr(false);
                          setAddressValidationError("");
                        }}
                        className="text-[10px] uppercase font-bold tracking-widest text-[#b8892a] hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Add New
                      </button>
                    </div>

                    {/* Saved address cards mapper */}
                    <div className="space-y-3">
                      {displayAddresses.length === 0 ? (
                        <div className="border border-dashed border-[#e8e0d0] p-8 text-center bg-[#faf8f5]/50">
                          <MapPin className="w-8 h-8 text-[#b8892a]/50 mx-auto mb-2 animate-bounce" />
                          <p className="text-xs text-[#5a4a2a] italic font-sans font-light">No saved delivery addresses. Please add an address to proceed with checkout.</p>
                        </div>
                      ) : (
                        displayAddresses.map((addr, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => selectAddressCard(idx)}
                            className={`relative border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-start ${selectedAddressIndex === idx && !newAddressOpen ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-[#b8892a]/40"}`}
                          >
                            <div className="pt-1">
                              <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${selectedAddressIndex === idx && !newAddressOpen ? "bg-[#b8892a]" : ""}`}>
                                {selectedAddressIndex === idx && !newAddressOpen && (
                                  <div className="w-2 h-2 rounded-full bg-white"></div>
                                )}
                              </div>
                            </div>
                            <div className="text-left space-y-1 flex-1 pr-24">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-medium text-[#1a1209] font-sans">{addr.name}</span>
                                <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 bg-[#1a1209] text-[#d4a84b] rounded-[1px]">{addr.tag}</span>
                                {addr.isDefault && (
                                  <span className="text-[8px] uppercase tracking-wider font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-[1px]">Default</span>
                                )}
                              </div>
                              <p className="text-xs text-[#5a4a2a] leading-relaxed font-sans font-light">{addr.street}<br />{addr.city}, {addr.state} – {addr.zipCode}</p>
                              <p className="text-[10px] text-stone-400 font-sans flex items-center gap-1 pt-1 font-light">
                                <Phone className="w-3 h-3 text-[#b8892a]" /> {addr.phone}
                              </p>
                            </div>

                            {/* Edit & Delete CTA Actions */}
                            <div className="absolute top-4 right-4 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <button
                                type="button"
                                onClick={(e) => handleEditAddress(idx, e)}
                                className="p-1 px-2.5 text-[9px] text-[#8a7a5a] border border-[#d8cfc0] hover:border-[#b8892a] hover:text-[#b8892a] bg-stone-50 hover:bg-[#fffdf8] transition font-bold uppercase rounded-none cursor-pointer"
                                title="Edit Address"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteConfirmIndex(idx);
                                }}
                                className="p-1 px-2.5 text-[9px] text-stone-400 border border-stone-200 hover:border-red-600 hover:text-red-600 bg-stone-50 hover:bg-stone-100 transition font-bold uppercase rounded-none cursor-pointer"
                                title="Delete Address"
                              >
                                Delete
                              </button>
                            </div>

                            {/* Delete confirm inline prompt overlay */}
                            {deleteConfirmIndex === idx && (
                              <div 
                                className="absolute inset-0 bg-white/95 flex flex-col justify-center items-center p-4 text-center z-10"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <p className="text-xs font-bold text-stone-800 mb-2">Delete this address?</p>
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={(e) => handleDeleteAddress(idx, e)}
                                    className="px-3 py-1 bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider hover:bg-red-700 transition rounded-none cursor-pointer"
                                  >
                                    Yes, Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setDeleteConfirmIndex(null);
                                    }}
                                    className="px-3 py-1 bg-stone-200 text-stone-800 text-[10px] font-bold uppercase tracking-wider hover:bg-stone-300 transition rounded-none cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>

                    {/* Add a new address expand buttons list */}
                    {!newAddressOpen && (
                      <button 
                        type="button"
                        onClick={() => {
                          setNewAddressOpen(true);
                          setEditingAddressIndex(null);
                          setNewFullName("");
                          setNewContactPhone(chkPhone);
                          setNewFlat("");
                          setNewArea("");
                          setNewZipCode("");
                          setNewCity("");
                          setNewState("");
                          setIsDefaultAddr(false);
                          setAddressValidationError("");
                        }}
                        className="w-full py-4 border border-[#e8e0d0] hover:border-[#b8892a] hover:text-[#d4a84b] transition font-sans text-[11px] font-bold uppercase tracking-widest text-[#b8892a] flex items-center justify-center gap-2 bg-transparent cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add a new address
                      </button>
                    )}

                    {/* Expandable New delivery address panel form */}
                    {newAddressOpen && (
                      <div className="overflow-hidden animate-fade-in bg-white border border-[#e8e0d0] p-6 text-left space-y-6">
                        <div className="text-xs font-bold uppercase tracking-widest text-[#b8892a] border-b pb-3 border-[#e8e0d0]/50">
                          {editingAddressIndex !== null ? "Edit Delivery Address Coordinates" : "New Delivery Address Coordinates"}
                        </div>

                        {/* Address Type selector */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Address Type</label>
                          <div className="flex gap-2">
                            {["home", "office", "other"].map(t => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setNewAddressType(t)}
                                className={`px-4 py-2 border text-[10px] font-bold uppercase tracking-wider transition ${newAddressType === t ? "bg-[#1a1209] text-[#d4a84b] border-[#1a1209]" : "bg-transparent border-[#d8cfc0] text-[#5a4a2a] hover:bg-stone-50"}`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Name & phone details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2 space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Full Name</label>
                            <input 
                              type="text"
                              value={newFullName}
                              onChange={(e) => setNewFullName(e.target.value)}
                              placeholder="e.g. Priya Krishnan"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                          
                          <div className="sm:col-span-2 space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Mobile Number</label>
                            <input 
                              type="tel"
                              value={newContactPhone}
                              onChange={(e) => setNewContactPhone(e.target.value)}
                              placeholder="e.g. 9876543210"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                        </div>

                        {/* Residence, Street & landmark */}
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Address Line 1 (Flat / House No. & Building)</label>
                            <input 
                              type="text"
                              value={newFlat}
                              onChange={(e) => setNewFlat(e.target.value)}
                              placeholder="e.g. 42, Sree Apartments"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Address Line 2 (Optional - Street / Locality)</label>
                            <input 
                              type="text"
                              value={newArea}
                              onChange={(e) => setNewArea(e.target.value)}
                              placeholder="e.g. Race Course Road, Bharathi Nagar"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                        </div>

                        {/* Tri-grid Pincode autofills */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Pincode</label>
                            <div className="relative">
                              <input 
                                type="text"
                                maxLength={6}
                                value={newZipCode}
                                onChange={(e) => setNewZipCode(e.target.value.replace(/\D/g, ''))}
                                placeholder="e.g. 641018"
                                className="w-full bg-[#faf7f2] border border-[#d8cfc0] pl-3.5 pr-10 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a] font-sans"
                              />
                              {isPincodeLoading && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center" id="pincode-fetch-loader">
                                  <svg className="animate-spin h-4 w-4 text-[#b8892a]" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                  </svg>
                                </div>
                              )}
                            </div>
                            {pincodeError && (
                              <p className="text-[10px] text-red-600 mt-1 font-sans font-light leading-snug">{pincodeError}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">City</label>
                            <input 
                              type="text"
                              value={newCity}
                              onChange={(e) => setNewCity(e.target.value)}
                              placeholder="e.g. Coimbatore"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">State</label>
                            <input 
                              type="text"
                              value={newState}
                              onChange={(e) => setNewState(e.target.value)}
                              placeholder="e.g. Tamil Nadu"
                              className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 focus:bg-white outline-none focus:border-[#b8892a]"
                            />
                          </div>
                        </div>

                        {/* Country selection */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-[#8a7a5a]">Country</label>
                          <select className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] outline-none cursor-pointer focus:border-[#b8892a] rounded-none">
                            <option>India</option>
                          </select>
                        </div>

                        {/* Default check button box */}
                        <div className="flex items-center gap-2 pt-2 cursor-pointer select-none" onClick={() => setIsDefaultAddr(!isDefaultAddr)}>
                          <div className={`w-4 h-4 border border-[#c8b88a] flex items-center justify-center transition-all ${isDefaultAddr ? "bg-[#1a1209] border-[#1a1209]" : "bg-transparent"}`}>
                            {isDefaultAddr && <Check className="w-3 h-3 text-[#d4a84b] font-bold" />}
                          </div>
                          <span className="text-[11px] text-[#5a4a2a] select-none tracking-wide font-sans">Set as default account address</span>
                        </div>

                        {/* Validation Error Message */}
                        {addressValidationError && (
                          <p className="text-xs text-red-600 bg-red-50 p-2.5 border border-red-100 font-sans">{addressValidationError}</p>
                        )}

                        {/* Submit SaveAddress CTA */}
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={handleSaveNewAddress}
                            className="flex-1 bg-[#1a1209] text-[#d4a84b] hover:bg-[#2d2318] hover:text-[#fff] transition duration-200 py-3.5 text-xs font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 cursor-pointer shadow-xs rounded-none font-sans"
                          >
                            <Check className="w-4 h-4" /> Save Address
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setNewAddressOpen(false);
                              setEditingAddressIndex(null);
                            }}
                            className="bg-transparent border border-[#d8cfc0] text-[#5a4a2a] hover:bg-stone-50 transition duration-200 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-center cursor-pointer rounded-none font-sans"
                          >
                            Cancel
                          </button>
                        </div>

                      </div>
                    )}

                  </div>

                  {/* DELIVERY METHOD SECTION */}
                  <div className="space-y-6">
                    <div className="border-b border-[#e8e0d0] pb-3">
                      <h3 className="font-serif text-xl font-normal text-[#1a1209]">Delivery Method</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      {/* Local Delivery (Coimbatore Only) - Free - Shown only for 641 PIN codes */}
                      {isCoimbatoreLocal(chkZip) ? (
                        <div
                          onClick={() => {
                            setShippingFee(0);
                            setDeliveryMethod("local");
                          }}
                          className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${deliveryMethod === "local" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                          id="local-delivery-option"
                        >
                          <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${deliveryMethod === "local" ? "bg-[#b8892a]" : ""}`}>
                            {deliveryMethod === "local" && (
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <div className="w-10 h-10 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5 text-[#b8892a]" />
                          </div>
                          <div className="text-left flex-grow">
                            <p className="text-sm font-medium text-[#1a1209]">Local Delivery (Coimbatore Only)</p>
                            <p className="text-[11px] text-[#8a7a5a]">1–2 working days · Free Delivery</p>
                          </div>
                          <div className="text-right">
                            <span className="text-emerald-800 text-sm font-bold block">Free</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Standard Delivery (Free) Option */}
                          <div
                            onClick={() => {
                              setShippingFee(0);
                              setDeliveryMethod("standard");
                            }}
                            className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${deliveryMethod === "standard" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                          >
                            <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${deliveryMethod === "standard" ? "bg-[#b8892a]" : ""}`}>
                              {deliveryMethod === "standard" && (
                                <div className="w-2 h-2 rounded-full bg-white"></div>
                              )}
                            </div>
                            <div className="w-10 h-10 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                              <Truck className="w-5 h-5 text-[#b8892a]" />
                            </div>
                            <div className="text-left flex-grow">
                              <p className="text-sm font-medium text-[#1a1209]">Standard Delivery</p>
                              <p className="text-[11px] text-[#8a7a5a]">5–7 working days · Pan India</p>
                            </div>
                            <div className="text-right">
                              <span className="text-emerald-800 text-sm font-bold block">Free</span>
                              <span className="text-[10px] text-stone-400 line-through">₹49</span>
                            </div>
                          </div>

                          {/* Express Delivery (₹99) Option */}
                          <div
                            onClick={() => {
                              setShippingFee(99);
                              setDeliveryMethod("express");
                            }}
                            className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${deliveryMethod === "express" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                          >
                            <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${deliveryMethod === "express" ? "bg-[#b8892a]" : ""}`}>
                              {deliveryMethod === "express" && (
                                <div className="w-2 h-2 rounded-full bg-white"></div>
                              )}
                            </div>
                            <div className="w-10 h-10 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                              <Sparkles className="w-5 h-5 text-[#b8892a]" />
                            </div>
                            <div className="text-left flex-grow">
                              <p className="text-sm font-medium text-[#1a1209]">Express Delivery</p>
                              <p className="text-[11px] text-[#8a7a5a]">2–3 working days · Pan India</p>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-serif font-bold text-[#b8892a]">₹99</span>
                            </div>
                          </div>
                        </>
                      )}

                    </div>
                  </div>

                  {/* PAYMENT METHOD SECTION */}
                  <div className="space-y-6">
                    <div className="border-b border-[#e8e0d0] pb-3">
                      <h3 className="font-serif text-xl font-normal text-[#1a1209]">Payment Method</h3>
                    </div>

                    <div className="space-y-3">
                      
                      {/* UPI Option */}
                      <div className={`border p-4 bg-white transition duration-200 cursor-pointer ${paymentMethod === "upi" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0]"}`}>
                        <div 
                          onClick={() => setPaymentMethod("upi")}
                          className="flex gap-4 items-center"
                        >
                          <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${paymentMethod === "upi" ? "bg-[#b8892a]" : ""}`}>
                            {paymentMethod === "upi" && (
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <div className="w-8 h-8 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                            <Smartphone className="w-4 h-4 text-[#b8892a]" />
                          </div>
                          <div className="text-left flex-grow">
                            <p className="text-sm font-medium text-[#1a1209]">UPI Option</p>
                            <p className="text-[11px] text-stone-400">GPay, PhonePe, Paytm, BHIM & more</p>
                          </div>
                          <span className="text-[10px] tracking-wide uppercase font-extrabold text-[#b8892a]">Instant</span>
                        </div>
                        {paymentMethod === "upi" && (
                          <div className="mt-4 pt-4 border-t border-[#e8e0d0]/50 animate-fade-in text-left">
                            <input 
                              type="text"
                              placeholder="Enter UPI Address  e.g. priya@okaxis"
                              className="w-full bg-white border border-[#d8cfc0] px-3.5 py-3 text-xs text-[#1a1209] placeholder-stone-300 font-sans outline-none focus:border-[#b8892a]"
                            />
                          </div>
                        )}
                      </div>

                      {/* Credit/Debit card option */}
                      <div 
                        onClick={() => setPaymentMethod("card")}
                        className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${paymentMethod === "card" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                      >
                        <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${paymentMethod === "card" ? "bg-[#b8892a]" : ""}`}>
                          {paymentMethod === "card" && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <div className="w-8 h-8 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                          <CreditCard className="w-4 h-4 text-[#b8892a]" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-[#1a1209]">Credit / Debit Card</p>
                          <p className="text-[11px] text-stone-400">Visa, Mastercard, RuPay & Amex supported</p>
                        </div>
                      </div>

                      {/* Netbanking option */}
                      <div 
                        onClick={() => setPaymentMethod("netbanking")}
                        className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${paymentMethod === "netbanking" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                      >
                        <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${paymentMethod === "netbanking" ? "bg-[#b8892a]" : ""}`}>
                          {paymentMethod === "netbanking" && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <div className="w-8 h-8 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                          <Building className="w-4 h-4 text-[#b8892a]" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-[#1a1209]">Net Banking</p>
                          <p className="text-[11px] text-stone-400">All major Indian banks fully active</p>
                        </div>
                      </div>

                      {/* Cash on Delivery option */}
                      <div 
                        onClick={() => setPaymentMethod("cod")}
                        className={`border p-4 bg-white transition duration-200 cursor-pointer flex gap-4 items-center ${paymentMethod === "cod" ? "border-[#b8892a] bg-[#fffdf8]" : "border-[#e8e0d0] hover:border-stone-300"}`}
                      >
                        <div className={`w-4 h-4 rounded-full border border-[#c8b88a] flex items-center justify-center ${paymentMethod === "cod" ? "bg-[#b8892a]" : ""}`}>
                          {paymentMethod === "cod" && (
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                          )}
                        </div>
                        <div className="w-8 h-8 bg-[#f3ede3] border border-[#e8e0d0] flex items-center justify-center shrink-0">
                          <ShoppingBag className="w-4 h-4 text-[#b8892a]" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-medium text-[#1a1209]">Cash on Delivery (COD)</p>
                          <p className="text-[11px] text-stone-400">Pay inside secure cash handover upon arrival</p>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* DELIVERY INSTRUCTIONS SECTION */}
                  <div className="space-y-6">
                    <div className="flex justify-between items-baseline border-b border-[#e8e0d0] pb-3">
                      <h3 className="font-serif text-xl font-normal text-[#1a1209]">Delivery Instructions</h3>
                      <span className="text-[9px] uppercase tracking-widest text-[#a89070] font-bold">Optional</span>
                    </div>

                    <textarea 
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      placeholder="e.g. Please call before delivery · Ring the gate bell twice · Leave package with apartment reception security if not home"
                      className="w-full bg-[#faf7f2] border border-[#d8cfc0] px-4 py-3.5 text-xs text-[#1a1209] placeholder-stone-300 font-sans outline-none focus:bg-white focus:border-[#b8892a] h-20 resize-none rounded-none"
                    />
                  </div>

                </div>

                {/* Right Sticky Order Summary column */}
                <div className="lg:sticky lg:top-24 bg-[#f3ede3] border border-[#e8e0d0] p-6 rounded-xs text-left shadow-xs">
                  <h3 className="font-serif text-lg font-light text-[#1a1209] border-b border-[#e8e0d0]/80 pb-3 mb-6 select-none">
                    Order Summary
                  </h3>

                  {/* Curated list / mini items */}
                  <div className="space-y-4 mb-6 max-h-[280px] overflow-y-auto pr-1">
                    {state.cart.map((it, i) => {
                      const rowPrice = it.product.price * it.qty;
                      return (
                        <div key={i} className="flex gap-3 items-start text-xs font-sans text-stone-800">
                          {/* Item image with count badge overlay */}
                          <div className="w-12 h-12 bg-[#2d2318] border border-stone-200 relative shrink-0">
                            <img 
                              src={it.product.images[0]} 
                              alt={it.product.name} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#b8892a] text-[#1a1209] text-[9px] font-bold flex items-center justify-center shadow-2xs">
                              {it.qty}
                            </div>
                          </div>

                          {/* Titles */}
                          <div className="flex-1 min-w-0 text-left">
                            <p className="font-serif text-xs text-[#1a1209] font-medium leading-tight truncate">{it.product.name}</p>
                            <span className="text-[9px] text-[#a89070] tracking-wider uppercase font-bold">{it.product.category}</span>
                          </div>

                          {/* Pricing align right */}
                          <span className="font-medium text-[#b8892a] shrink-0 font-serif text-xs">
                            ₹{rowPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Cost Calculations Table */}
                  <div className="space-y-3 pt-4 border-t border-[#e8e0d0] font-sans text-xs text-[#5a4a2a]">
                    <div className={`rounded-xs p-3 text-[11px] font-semibold ${isFreeShippingUnlocked ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-[#fff6e8] text-[#5a4a2a] border border-[#e8d7b5]"}`}>
                      {freeShippingNotification}
                    </div>

                    {cartCountNotification && (
                      <div className="rounded-xs p-3 text-[11px] font-semibold bg-[#f7f2e8] border border-[#e8e0d0] text-[#5a4a2a]">
                        {cartCountNotification}
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span>Subtotal ({state.cart.reduce((sum, item) => sum + item.qty, 0)} items)</span>
                      <span className="font-semibold text-stone-800">₹{cartSubtotal.toLocaleString("en-IN")}</span>
                    </div>

                    {state.appliedCoupon && !hasTrioBoxOffer && (
                      <div className="flex justify-between items-center text-emerald-800 font-bold bg-emerald-50 p-2 border border-emerald-100 rounded-2xs">
                        <span className="flex items-center gap-1 uppercase text-[9.5px] tracking-wider">
                          <Tag className="w-3.5 h-3.5 animate-bounce" /> {state.appliedCoupon.code} (10% OFF Applied)
                        </span>
                        <span>−₹{couponDiscountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    {hasTrioBoxOffer && (
                      <div className="flex justify-between items-center text-[#1a1209] bg-[#fff8f0] p-2 border border-[#e8d7b5] rounded-2xs">
                        <span className="text-[11px] uppercase tracking-[0.16em] font-bold">Trio Box Offer</span>
                        <span className="font-semibold">−₹{trioBoxDiscountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    {hasBuy4Offer && (
                      <div className="flex justify-between items-center text-[#1a1209] bg-[#fff8f0] p-2 border border-[#e8d7b5] rounded-2xs">
                        <span className="text-[11px] uppercase tracking-[0.16em] font-bold">Buy Any 4 Offer</span>
                        <span className="font-semibold">−₹{buy4DiscountAmount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-emerald-800 font-bold">
                      <span>You saved</span>
                      <span>
                        ₹{(state.cart.reduce((acc, it) => acc + (Math.round(it.product.price * 0.25) * it.qty), 0) + couponDiscountAmount).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-left">
                      <span>{isCoimbatoreLocal(chkZip) ? "Local Delivery (Coimbatore)" : "Secure Shipping Fee"}</span>
                      <span className="text-emerald-800 font-semibold flex items-center gap-1.55">
                        {isCoimbatoreLocal(chkZip) ? "Free" : (shippingFee === 0 ? "Free" : `₹${shippingFee}`)}
                        {!isCoimbatoreLocal(chkZip) && shippingFee === 0 && <span className="line-through text-stone-400 font-normal">₹49</span>}
                      </span>
                    </div>

                    {/* Total payable row emphasized with luxury font */}
                    <div className="flex justify-between items-baseline pt-4 border-t border-[#d8cfc0] mt-4">
                      <span className="text-xs uppercase font-extrabold text-[#1a1209] tracking-wider">Total</span>
                      <span className="text-2xl font-serif font-bold text-[#b8892a]" id="c-total">
                        ₹{totalPayableAmount.toLocaleString("en-IN")}
                      </span>
                    </div>

                  </div>

                  {/* INTEGRATED SECURE GATEWAY CTA */}
                  <div className="pt-6">
                    <RazorpaysButton 
                      amount={totalPayableAmount}
                      customerData={{
                        name: chkName || state.user?.name || "Patron of Kiara",
                        email: state.user?.email || "concierge@kiarajewels.com",
                        mobile: chkPhone || state.user?.mobile || "+919025903384"
                      }}
                      addressData={{
                        street: chkStreet,
                        city: chkCity,
                        state: chkState,
                        zipCode: chkZip
                      }}
                      paymentMethod={paymentMethod}
                      onSuccess={handlePaymentCheckoutSuccess}
                      onFailure={(err) => alert(`Gateway Transaction Aborted: ${err}`)}
                    />
                  </div>

                  <div className="mt-6 p-4 bg-white border border-[#d8cfc0] rounded-xs shadow-sm">
                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#8a7a5a] mb-4">{checkoutProgressHeader}</p>
                    <div className="grid gap-3">
                      {[
                        {
                          label: "FREE SHIPPING",
                          unlocked: isFreeShippingUnlocked,
                          caption: "Cart Value ≥ ₹499"
                        },
                        {
                          label: "ANY 3 FOR ₹999",
                          unlocked: hasTrioBoxOffer,
                          caption: "Cart contains exactly 3 products"
                        },
                        {
                          label: "BUY 4 GET 25% OFF",
                          unlocked: hasBuy4Offer,
                          caption: "Cart contains 4+ products"
                        }
                      ].map((milestone) => (
                        <div key={milestone.label} className="flex items-center gap-3 p-3 rounded-xs border border-[#e8e0d0] bg-[#faf7f2]">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center ${milestone.unlocked ? "bg-emerald-100 text-emerald-900" : "bg-stone-200 text-stone-500"}`}>
                            {milestone.unlocked ? <Check className="w-4 h-4" /> : <span className="text-xs font-bold">•</span>}
                          </div>
                          <div className="text-left">
                            <p className="text-[11px] font-bold text-[#1a1209] uppercase tracking-[0.2em]">{milestone.label}</p>
                            <p className="text-[10px] text-[#5a4a2a] mt-1">{milestone.caption}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Checkout Policy notes */}
                  <div className="text-[10px] text-[#a89070] text-center leading-relaxed tracking-wide pt-4 border-t border-[#e8e0d0] mt-6 select-none font-sans font-medium">
                    By placing your order you agree to our<br />
                    <button type="button" onClick={() => setView("support")} className="underline hover:text-[#b8892a] cursor-pointer bg-transparent border-none p-0 inline">Terms of Service</button> &amp; <button type="button" onClick={() => setView("support")} className="underline hover:text-[#b8892a] cursor-pointer bg-transparent border-none p-0 inline">Privacy Policy</button>
                  </div>

                  {/* Trust Badge Grid Icons */}
                  <div className="grid grid-cols-4 gap-1.5 pt-5 border-t border-[#e8e0d0] mt-5 select-none text-[8.5px] uppercase font-bold tracking-wider text-[#a89070] text-center font-sans">
                    <div className="flex flex-col items-center gap-1">
                      <ShieldCheck className="w-5 h-5 text-[#b8892a]" />
                      <span>Secure</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Award className="w-5 h-5 text-[#b8892a]" />
                      <span>BIS Hallmark</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <RotateCcw className="w-5 h-5 text-[#b8892a]" />
                      <span>Easy Return</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <ShoppingBag className="w-5 h-5 text-[#b8892a]" />
                      <span>COD Active</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          );
        })()}

        {/* VIEW: ORDER TRACKER SHIPMENT */}
        {state.currentView === "tracking" && (
          <React.Suspense fallback={null}>
            <OrderTracker initialOrderToTrack={state.activeOrderToTrack} />
          </React.Suspense>
        )}

        {/* VIEW: ORDER SUCCESS CELEBRATION */}
        {state.currentView === "order-success" && state.activeOrderToTrack && (
          <React.Suspense fallback={null}>
            <OrderSuccess
              order={state.activeOrderToTrack}
              customerEmail={state.user?.email || "concierge@kiarajewels.com"}
              onContinueShopping={() => setView("catalog")}
            />
          </React.Suspense>
        )}

        {/* VIEW: CONCIERGE SUPPORT CENTRALE */}
        {state.currentView === "support" && (
          <div className="bg-[#FAF7F2] text-[#061F46] py-20 px-6 sm:px-12 md:px-16 font-sans border-b border-[#D9C7A0]/20" id="support-view-page">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-3">
                <p className="text-[10px] uppercase tracking-[0.35em] text-[#AC9666] font-cinzel font-bold">Maison Service</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#061F46] font-light tracking-wider uppercase">Contact Atelier Concierge</h2>
                <div className="w-16 h-[1.5px] bg-[#D9C7A0] mx-auto mt-4" />
              </div>

              <div className="bg-white p-8 border border-[#D9C7A0]/25 shadow-md text-center space-y-6">
                <p className="text-xs sm:text-sm font-light text-[#3D3D3D] max-w-xl mx-auto leading-relaxed font-sans">
                  We are delighted to assist you with order status, product sizing details, specialized custom sketches, or payment coordination. Our dedicated Coimbatore concierge team is fully active and happy to converse with you on WhatsApp.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                  <a
                    href="https://wa.me/9025903384"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#061F46] hover:bg-[#102B5A] text-[#D9C7A0] border border-[#D9C7A0]/45 py-3.5 px-8 text-xs tracking-widest font-bold uppercase rounded-sm transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <span>Direct WhatsApp Chat</span>
                  </a>
                  <a
                    href="mailto:support@kiarajewels.com"
                    className="inline-flex items-center gap-2 bg-transparent hover:bg-neutral-50 text-[#061F46] border border-neutral-300 py-3.5 px-8 text-xs tracking-widest font-bold uppercase rounded-sm transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <span>Email Support</span>
                  </a>
                </div>
              </div>

              {/* High-end policy callout grids */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 text-left">
                <div className="bg-white/40 p-6 border border-[#D9C7A0]/20 space-y-2">
                  <h4 className="font-serif text-[15px] font-normal tracking-wider uppercase text-[#061F46]">Maison Exchanges</h4>
                  <p className="text-[11px] sm:text-xs text-[#3D3D3D] font-light leading-relaxed font-sans">
                    Enjoy a hassle-free 7-day exchange window across non-custom masterpieces. Standard items must carry intact hallmark certifications and packaging.
                  </p>
                </div>
                <div className="bg-white/40 p-6 border border-[#D9C7A0]/20 space-y-2">
                  <h4 className="font-serif text-[15px] font-normal tracking-wider uppercase text-[#061F46]">Fully Insured Shipping</h4>
                  <p className="text-[11px] sm:text-xs text-[#3D3D3D] font-light leading-relaxed font-sans">
                    We deliver safe, fully insured courier packages straight to your doorstep across India. Order dispatches occur daily from our Coimbatore atelier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: PATRON PROFILE ACCOUNT */}
        {state.currentView === "account" && state.user && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 animate-fade-in font-sans text-[#3D3D3D]" id="patron-profile-page">
            <div className="border-b border-[#D9C7A0]/30 pb-6 flex justify-between items-baseline">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#D9C7A0] font-cinzel font-bold">Maison Patron Ledger Account</p>
                <h2 className="text-3xl font-cinzel text-[#061F46] font-light font-semibold">Welcome, {state.user.name}</h2>
              </div>
              <span className="p-1.5 px-3 rounded-sm text-[10px] bg-[#D9C7A0]/20 text-[#061F46] border border-[#D9C7A0]/30 font-cinzel tracking-widest">VIP Member</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              {/* Left Column: Coordinates */}
              <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 shadow-xs space-y-4 text-xs">
                <h4 className="text-xs font-cinzel text-[#061F46] uppercase font-bold border-b border-[#D9C7A0]/10 pb-2">Patron Coordinates</h4>
                <div className="space-y-1.5 text-[#3D3D3D] font-light">
                  <p><strong>Name Tag:</strong> {state.user.name}</p>
                  <p><strong>Mail ID:</strong> {state.user.email}</p>
                  <p><strong>Secure Mobile:</strong> {state.user.mobile || "N/A"}</p>
                </div>

                <div className="space-y-2 pt-2">
                  <h5 className="font-bold text-[#061F46] uppercase text-[9px] font-cinzel tracking-wider">Saved Shipping Address</h5>
                  {addresses && addresses.length > 0 ? (
                    addresses.map((a, i) => (
                      <div key={i} className="p-2.5 bg-[#FAF7F2] rounded-sm border border-[#D9C7A0]/20 text-[11px] leading-relaxed">
                        <div className="flex justify-between items-start">
                          <p className="font-semibold font-cinzel text-[#1a1209]">{a.fullName}</p>
                          <span className="text-[8px] uppercase font-bold tracking-wider px-1 bg-[#fffdf8] border border-[#d8cfc0] text-[#b8892a] rounded-[1px]">{a.addressType}</span>
                        </div>
                        <p>{a.flat}{a.area ? `, ${a.area}` : ""}, {a.city}, {a.state} - {a.zipCode}</p>
                        <p className="text-[10px] text-stone-400 mt-1">📞 {a.contactPhone}</p>
                      </div>
                    ))
                  ) : state.user.addresses && state.user.addresses.length > 0 ? (
                    state.user.addresses.map((a, i) => (
                      <div key={i} className="p-2.5 bg-[#FAF7F2] rounded-sm border border-[#D9C7A0]/20 text-[11px] leading-relaxed">
                        <p className="font-semibold font-cinzel text-[#061F46]">{a.fullName}</p>
                        <p>{a.street}, {a.city}, {a.state} - {a.zipCode}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-black/40 italic text-[11px]">No addresses saved. Log shipping addresses during secure checkout step.</p>
                  )}
                </div>
              </div>

              {/* Right Columns: Wishlist and order history */}
              <div className="md:col-span-2 space-y-6">
                
                {/* Wishlist item previews */}
                <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 shadow-xs space-y-4">
                  <h4 className="text-xs font-cinzel text-[#061F46] uppercase font-bold border-b border-[#D9C7A0]/10 pb-2">Your Wishlist Vault</h4>
                  
                  {state.wishlist.length === 0 ? (
                    <p className="text-xs text-[#3D3D3D]/50 italic">Your wishlist is empty. Tap the heart symbol on catalog cards to bookmark masterpieces.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      {state.wishlist.map(pId => (
                        <div 
                          key={pId}
                          onClick={() => handleSelectProduct(pId)}
                          className="p-3 bg-[#FAF7F2] border border-[#D9C7A0]/20 rounded-sm hover:border-[#D9C7A0] transition cursor-pointer flex justify-between items-center min-w-0"
                        >
                          <span className="text-xs font-cinzel font-light text-[#061F46] truncate flex-1">{pId.replace("prod", "Kiara Specimen")}</span>
                          <span className="text-[10px] text-[#D9C7A0] flex items-center font-bold font-cinzel tracking-wider">View Page →</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {state.wishlist.length > 0 && (
                    <button onClick={() => setView("wishlist")} className="text-[10px] uppercase tracking-widest text-[#D9C7A0] font-cinzel hover:underline font-bold">Open Full Wishlist Suite →</button>
                  )}
                </div>

                {/* historical orders log link */}
                <div className="bg-white p-6 rounded-sm border border-[#D9C7A0]/25 shadow-xs space-y-4">
                  <h4 className="text-xs font-cinzel text-[#061F46] uppercase font-bold border-b border-[#D9C7A0]/10 pb-2">Historical Purchases Stamped</h4>
                  
                  <div className="space-y-3.5 text-xs">
                    <p className="text-[#3D3D3D]/70 font-light leading-relaxed">Purchased specimens are validated in automated secure transport blocks. Trace them live from our tracking suite.</p>
                    <button 
                      onClick={() => setView("tracking")}
                      className="px-4 py-2 border border-[#D9C7A0] rounded-sm text-[#061F46] hover:bg-[#D9C7A0] text-[10px] font-semibold uppercase tracking-wider transition cursor-pointer font-cinzel"
                    >
                      Browse tracking suite
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* FLOATING CLIENT CHAT SCREEN WIDGET */}
      <FloatingWhatsAppButton />

      {/* USER AUTHENTICATION DIALOG OVERLAY */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop overlay filter */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setAuthModalOpen(false)} />
          
          {/* Premium responsive split-layout modal container */}
          <div className="relative w-full max-w-[780px] bg-[#FAF7F2] border border-[#D9C7A0]/30 text-[#061F46] rounded-sm shadow-2xl overflow-hidden font-sans grid grid-cols-1 md:grid-cols-2 animate-fade-in-up duration-300 min-h-[500px]" id="auth-dialog-modal">
            
            {/* LEFT COLUMN: BRAND TRUST & LUXURY GRAPHICS */}
            <div className="hidden md:flex bg-[#061F46] p-10 flex-col justify-between relative overflow-hidden border-r border-[#D9C7A0]/20 select-none">
              {/* Decorative circular vector wireframes */}
              <div className="absolute -top-10 -right-10 w-[200px] h-[200px] border border-[#D9C7A0]/10 rounded-full pointer-events-none" />
              <div className="absolute -bottom-16 -left-8 w-[160px] h-[160px] border border-[#D9C7A0]/5 rounded-full pointer-events-none" />

              {/* Branding Header logo */}
              <div className="text-xl font-serif font-light tracking-[0.2em] uppercase text-[#FAF7F2]">
                Kiara <span className="text-[#D9C7A0]">Jewels</span>
              </div>

              {/* Beautiful luxury vector jewel layout diagram */}
              <div className="my-6 opacity-90 flex justify-center">
                <svg viewBox="0 0 120 60" className="w-[125px] h-[65px]" fill="none">
                  <polygon points="60,4 76,20 60,36 44,20" stroke="#D9C7A0" strokeWidth="0.8" fill="rgba(217,199,160,0.08)"/>
                  <polygon points="60,36 76,46 60,52 44,46" stroke="#AC9666" strokeWidth="0.5" fill="rgba(172,150,102,0.04)"/>
                  <circle cx="60" cy="20" r="4" fill="#D9C7A0" stroke="#AC9666" strokeWidth="0.5"/>
                  <line x1="20" y1="20" x2="44" y2="20" stroke="#D9C7A0" strokeWidth="0.5" opacity="0.6"/>
                  <line x1="76" y1="20" x2="100" y2="20" stroke="#D9C7A0" strokeWidth="0.5" opacity="0.6"/>
                  <circle cx="20" cy="20" r="3" fill="none" stroke="#D9C7A0" strokeWidth="0.5" opacity="0.5"/>
                  <circle cx="100" cy="20" r="3" fill="none" stroke="#D9C7A0" strokeWidth="0.5" opacity="0.5"/>
                </svg>
              </div>

              {/* Slogans and details */}
              <div className="space-y-4">
                <p className="font-serif text-[26px] font-light text-[#FAF7F2] leading-snug">
                  Crafted in <br/>
                  <em className="italic text-[#D9C7A0] not-italic font-serif">Coimbatore,</em><br/>
                  delivered to<br/>
                  your heart.
                </p>
                <p className="text-[11px] text-[#FAF7F2]/60 leading-relaxed font-sans font-light tracking-wide max-w-xs">
                  Handcrafted gold & bridal masterpieces born from Coimbatore goldsmith heritage, delivered across all of India.
                </p>
              </div>

              {/* Trust badges footer of left panel */}
              <div className="space-y-2.5 text-[10px] text-[#FAF7F2]/85 tracking-wide font-sans font-semibold pt-4 border-t border-[#D9C7A0]/10">
                <div className="flex items-center gap-2">
                  <span className="text-[#D9C7A0]">✦</span> Secure checkout · COD available
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#D9C7A0]">✦</span> Free shipping across India
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#D9C7A0]">✦</span> WhatsApp order concierge support
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#D9C7A0]">✦</span> BIS sovereign certification Pure gold
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: LUXURY TABS & INPUT COMPREHENSION */}
            <div className="p-8 md:p-10 flex flex-col justify-center relative bg-[#FAF7F2]">
              {/* Close gate absolute icon */}
              <button 
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-4 right-4 text-stone-400 hover:text-[#061F46] transition duration-200 cursor-pointer p-1"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Tabs list switch header */}
              <div className="flex border-b border-[#e8e0d0] mb-6 gap-0 select-none" role="tablist">
                <button
                  type="button"
                  onClick={() => { setAuthMethod("otp"); resetAuthFields(); }}
                  className={`flex-1 text-center pb-2.5 text-[10px] tracking-[0.15em] uppercase font-bold cursor-pointer transition-all ${
                    authMethod === "otp" 
                      ? "text-[#b8892a] border-b-2 border-[#b8892a]" 
                      : "text-stone-400 hover:text-stone-600 border-b-2 border-transparent"
                  }`}
                >
                  Phone OTP
                </button>
                <button
                  type="button"
                  onClick={() => { setAuthMethod("password"); resetAuthFields(); }}
                  className={`flex-1 text-center pb-2.5 text-[10px] tracking-[0.15em] uppercase font-bold cursor-pointer transition-all ${
                    authMethod === "password" 
                      ? "text-[#b8892a] border-b-2 border-[#b8892a]" 
                      : "text-stone-400 hover:text-stone-600 border-b-2 border-transparent"
                  }`}
                >
                  Password Login
                </button>
              </div>

              {/* Sub-label under Tab choice */}
              <div className="space-y-1 mb-6 text-center select-none">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#AC9666] font-extrabold font-sans">Maison Gatekeeper</p>
                <h4 className="text-xl font-serif text-[#061F46] font-light leading-snug">Verify VIP Status</h4>
              </div>

              {/* Dynamic validation system errors */}
              {authError && (
                <p className="text-[10px] text-red-700 text-center bg-red-50 p-2.5 border border-red-200/50 rounded-xs font-sans mb-4 tracking-wide shadow-2xs">
                  {authError}
                </p>
              )}

              {/* PHONE OTP AUTH FLOW */}
              {authMethod === "otp" && (
                <div className="space-y-4">
                  {!otpSent ? (
                    <form onSubmit={handleSendOtpForm} className="space-y-4 text-xs font-sans text-left">
                      
                      <div className="space-y-1 text-left">
                        <label htmlFor="auth-name-tag" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Your Full Name</label>
                        <input
                          type="text"
                          id="auth-name-tag"
                          className="w-full bg-white border border-[#d8cfc0] rounded-xs px-3.5 py-2.5 text-[#061F46] outline-none focus:border-[#b8892a] font-sans placeholder-stone-300 transition duration-150"
                          placeholder="e.g. Anand Kumar"
                          value={authName}
                          onChange={(e) => setAuthName(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label htmlFor="auth-email-tag" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Your Email Address</label>
                        <input
                          type="email"
                          id="auth-email-tag"
                          className="w-full bg-white border border-[#d8cfc0] rounded-xs px-3.5 py-2.5 text-[#061F46] outline-none focus:border-[#b8892a] font-sans placeholder-stone-300 transition duration-150"
                          placeholder="e.g. anand@gmail.com"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1 text-left">
                        <label htmlFor="auth-phone-field" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Secure Phone Number</label>
                        <div className="flex">
                          <span className="bg-neutral-100 border border-r-0 border-[#d8cfc0] px-3.5 py-2.5 rounded-l-xs text-stone-500 font-sans text-xs flex items-center justify-center">+91</span>
                          <input
                            type="text"
                            id="auth-phone-field"
                            required
                            className="flex-1 bg-white border border-[#d8cfc0] rounded-r-xs px-3.5 py-2.5 text-[#061F46] outline-none focus:border-[#b8892a] font-sans placeholder-stone-300 transition duration-150"
                            placeholder="99999 88888"
                            value={authPhone}
                            onChange={(e) => setAuthPhone(e.target.value)}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-[#061F46] hover:bg-[#102B5A] text-[#D9C7A0] hover:text-white transition duration-200 rounded-xs font-bold text-xs uppercase tracking-widest font-sans flex items-center justify-center gap-2 cursor-pointer mt-5 active:scale-98"
                      >
                        <span>Dispatch Code SMS</span>
                      </button>

                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtpForm} className="space-y-4 text-xs font-sans text-left">
                      {simulatedOtp && import.meta.env.DEV ? (
                        <div className="bg-[#AC9666]/10 border border-[#AC9666]/30 p-3 rounded-xs text-center mb-4 transition duration-200">
                          <p className="text-[11px] text-[#061F46] font-sans">
                            <span className="font-bold text-[#AC9666] uppercase tracking-wider block mb-1">Sandbox Simulation Mode</span>
                            Your verification code is: <strong className="font-mono text-[#061F46] text-sm bg-white border border-[#AC9666]/20 px-2 py-0.5 rounded shadow-2xs tracking-widest">{simulatedOtp}</strong>
                          </p>
                        </div>
                      ) : (
                        <p className="text-[10px] text-[#AC9666] leading-relaxed text-center font-sans font-semibold">
                          Passcode dispatched to <strong className="font-mono text-[#061F46]">{authPhone}</strong>. Please enter the verification code to proceed.
                        </p>
                      )}
                      
                      <div className="space-y-1 text-left">
                        <label htmlFor="auth-otp-field" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Enter OTP Code</label>
                        <input
                          type="text"
                          id="auth-otp-field"
                          required
                          className="w-full bg-white border border-[#d8cfc0] rounded-xs px-3.5 py-3 text-[#061F46] text-center font-bold font-mono tracking-widest text-lg Focus:border-[#b8892a] outline-none transition"
                          placeholder="••••••"
                          value={authOtp}
                          onChange={(e) => setAuthOtp(e.target.value)}
                        />
                      </div>

                      <div className="flex gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setOtpSent(false)}
                          className="flex-1 py-3 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-semibold text-xs rounded-xs font-sans transition duration-150 cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-[#061F46] hover:bg-[#102B5A] text-[#D9C7A0] font-bold text-xs rounded-xs font-sans transition duration-150 cursor-pointer"
                        >
                          Verify OTP
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* EMAIL PASSWORD AUTH FLOW */}
              {authMethod === "password" && (
                <form onSubmit={handleCredentialsLoginForm} className="space-y-4 text-xs font-sans text-left">
                  <div className="space-y-1 text-left">
                    <label htmlFor="cred-email" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Email Address</label>
                    <input
                      type="email"
                      id="cred-email"
                      required
                      className="w-full bg-white border border-[#d8cfc0] rounded-xs px-3.5 py-2.5 text-[#061F46] outline-none focus:border-[#b8892a] font-sans placeholder-stone-300 transition duration-150"
                      placeholder="concierge@kiarajewels.com"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1 text-left">
                    <div className="flex justify-between items-center mb-1">
                      <label htmlFor="cred-pwd" className="text-[9px] text-[#061F46]/80 uppercase font-bold tracking-wider font-sans block">Secret Password</label>
                      <span className="text-[9px] text-[#AC9666] hover:underline cursor-pointer font-bold tracking-wide">Forgot password?</span>
                    </div>
                    <input
                      type="password"
                      id="cred-pwd"
                      required
                      className="w-full bg-white border border-[#d8cfc0] rounded-xs px-3.5 py-2.5 text-[#061F46] outline-none focus:border-[#b8892a] font-sans placeholder-stone-300 transition duration-150"
                      placeholder="••••••••"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#061F46] hover:bg-[#102B5A] text-[#D9C7A0] active:scale-98 font-bold uppercase tracking-widest transition duration-200 rounded-xs cursor-pointer text-xs flex items-center justify-center gap-2"
                  >
                    <span>Authenticate Account</span>
                  </button>

                  <p className="text-[9.5px] text-stone-500 text-center leading-relaxed font-sans font-light mt-2 py-2 border-t border-[#D9C7A0]/20 select-none">
                    Default demo credentials:<br />
                    <strong className="text-[#061F46]">concierge@kiarajewels.com</strong> | password: <strong className="text-[#061F46]">luxury</strong>
                  </p>
                </form>
              )}

              {/* Close helper button footer */}
              <div className="text-center pt-4 select-none">
                <button 
                  onClick={() => setAuthModalOpen(false)}
                  className="text-xs text-[#AC9666] hover:text-[#061F46] underline cursor-pointer font-sans tracking-wide"
                >
                  Close Gateway Interface
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Redesigned Luxury Responsive Footer Section */}
      <React.Suspense fallback={null}>
        <FooterSection 
          onNavTo={(view) => {
            setView(view);
            setState(prev => ({ ...prev, searchQuery: "" }));
          }}
        />
      </React.Suspense>

      {/* Global persistent cart blast animation engine overlay */}
      <CartBlastEffect 
        trigger={globalCartAnimation} 
        onComplete={() => setGlobalCartAnimation(null)} 
      />

    </div>
  );
}
