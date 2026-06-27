import { Product, Category, Review, Order, User, Coupon } from "../types.js";

const getStoredValue = (primaryKey: string, legacyKey: string): string | null => {
  try {
    return localStorage.getItem(primaryKey) ?? localStorage.getItem(legacyKey);
  } catch {
    return null;
  }
};

const getStoredArray = <T,>(primaryKey: string, legacyKey: string): T[] => {
  const value = getStoredValue(primaryKey, legacyKey);
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Unified Client state controller
export interface CartItem {
  product: Product;
  qty: number;
}

export interface AppState {
  user: User | null;
  token: string | null;
  wishlist: string[];
  cart: CartItem[];
  currentView: "home" | "catalog" | "product-detail" | "cart" | "checkout" | "tracking" | "support" | "orders" | "account" | "about" | "wishlist" | "order-success";
  selectedProductId: string | null;
  activeOrderToTrack: Order | null;
  searchQuery: string;
  appliedCoupon: Coupon | null;
}

// Default initial state
export const initialAppState: AppState = {
  user: null,
  token: getStoredValue("kiara_token", "aurelia_token"),
  wishlist: getStoredArray<string>("kiara_wishlist", "aurelia_wishlist"),
  cart: getStoredArray<CartItem>("kiara_cart", "aurelia_cart"),
  currentView: "home",
  selectedProductId: null,
  activeOrderToTrack: null,
  searchQuery: "",
  appliedCoupon: null
};

// Normalise a product from the API to ensure all fields exist
function normaliseProduct(p: any): Product {
  if (!p) return p;
  return {
    ...p,
    images: Array.isArray(p.images) ? p.images.filter(Boolean) : [],
    description: p.description || "",
    specifications: p.specifications || {},
    certifications: Array.isArray(p.certifications) ? p.certifications : [],
    variants: Array.isArray(p.variants) ? p.variants : [],
    seo: p.seo || { title: p.name || "", description: "", keywords: [] },
    rating: Number(p.rating) || 0,
    price: Number(p.price) || 0,
    category: p.category || "",
    isFeatured: !!p.isFeatured,
    createdAt: p.createdAt || new Date().toISOString()
  };
}

// API Client
export const api = {
  // Products Endpoints
  async getProducts(params?: Record<string, string>): Promise<{ products: Product[]; totalCount: number }> {
    try {
      const q = params ? new URLSearchParams(params).toString() : "";
      const res = await fetch(`/api/products${q ? "?" + q : ""}`);
      if (!res.ok) throw new Error("Products fetch failed");
      const data = await res.json();
      const products = (data.products || []).map(normaliseProduct);
      return { products, totalCount: data.totalCount || products.length };
    } catch {
      return { products: [], totalCount: 0 };
    }
  },

  async getProduct(id: string): Promise<Product | null> {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(id)}`);
      if (!res.ok) return null;
      const data = await res.json();
      return data.product ? normaliseProduct(data.product) : null;
    } catch {
      return null;
    }
  },

  async getCategories(): Promise<Category[]> {
    try {
      const res = await fetch("/api/products/categories");
      if (!res.ok) return [];
      const data = await res.json();
      return data.categories || [];
    } catch {
      return [];
    }
  },

  async getFeaturedProducts(): Promise<Product[]> {
    try {
      const res = await fetch("/api/products/featured");
      if (!res.ok) return [];
      const data = await res.json();
      return (data.products || []).map(normaliseProduct);
    } catch {
      return [];
    }
  },

  async getReviews(productId: string): Promise<Review[]> {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.reviews || [];
    } catch {
      return [];
    }
  },

  async submitReview(productId: string, rating: number, comment: string, reviewerName: string, userCity: string, productName: string, token: string): Promise<Review | null> {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment, userName: reviewerName, userCity, productName })
      });
      const data = await res.json();
      return data.review || null;
    } catch {
      return null;
    }
  },

  // Authentication Endpoints
  async sendOtp(mobile: string, email?: string): Promise<{ success: boolean; otpCode?: string; message: string }> {
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, email })
      });
      const data = await res.json();
      if (!res.ok) return { success: false, message: data.error || "OTP send failed" };
      return data;
    } catch {
      return { success: false, message: "Server connection failed." };
    }
  },

  async verifyOtp(mobile: string, otpCode: string, name?: string, email?: string): Promise<{ success: boolean; accessToken?: string; user?: User; error?: string; newUserRequired?: boolean }> {
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otpCode, name, email })
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || "OTP verification failed.", newUserRequired: data.newUserRequired };
      return data;
    } catch {
      return { success: false, error: "Authentication verification failed." };
    }
  },

  async submitCredentialsLogin(email: string, password: string): Promise<{ success: boolean; accessToken?: string; user?: User; error?: string }> {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || "Login failed." };
      return data;
    } catch {
      return { success: false, error: "Login failed." };
    }
  },

  async getMe(token: string): Promise<User | null> {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.user || null;
    } catch {
      return null;
    }
  },

  async toggleWishlist(productId: string, token: string): Promise<string[] | null> {
    try {
      const res = await fetch("/api/auth/me/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ productId })
      });
      const data = await res.json();
      return data.wishlist || null;
    } catch {
      return null;
    }
  },

  async addAddress(address: any, token: string): Promise<User | null> {
    try {
      const res = await fetch("/api/auth/me/address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(address)
      });
      const data = await res.json();
      return data.user || null;
    } catch {
      return null;
    }
  },

  async updateAddress(index: number, address: any, token: string): Promise<User | null> {
    try {
      const res = await fetch(`/api/auth/me/address/${index}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(address)
      });
      const data = await res.json();
      return data.user || null;
    } catch {
      return null;
    }
  },

  async deleteAddress(index: number, token: string): Promise<User | null> {
    try {
      const res = await fetch(`/api/auth/me/address/${index}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const data = await res.json();
      return data.user || null;
    } catch {
      return null;
    }
  },

  async createPaymentOrder(amount: number, couponCode?: string): Promise<any> {
    try {
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, couponCode })
      });
      const data = await res.json();
      return data.razorpayOrder;
    } catch {
      return null;
    }
  },

  async verifyPayment(paymentPayload: any): Promise<{ success: boolean; order?: Order; error?: string }> {
    try {
      const res = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentPayload)
      });
      return await res.json();
    } catch {
      return { success: false, error: "Payment verification failed." };
    }
  },

  async trackShipment(orderId?: string, phone?: string): Promise<{ success: boolean; order?: Order; orders?: Order[]; error?: string }> {
    try {
      const q = orderId ? `orderId=${encodeURIComponent(orderId)}` : `phone=${encodeURIComponent(phone || "")}`;
      const res = await fetch(`/api/tracking/track?${q}`);
      return await res.json();
    } catch {
      return { success: false, error: "Tracking network request failed." };
    }
  },

  async submitComplaintTicket(payload: { subject: string; category: string; customerEmail: string; customerPhone?: string; message: string }): Promise<any> {
    try {
      const res = await fetch("/api/support/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return await res.json();
    } catch {
      return { success: false, error: "Failed to create support ticket." };
    }
  }
};