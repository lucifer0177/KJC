/**
 * Aurelia Luxury Jewellery Type Definitions
 */

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  type?: "home" | "office" | "other";
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  isVerified: boolean;
  addresses: Address[];
  wishlist: string[]; // Product IDs
  createdAt: string;
}

export interface ProductVariant {
  metal: "Gold" | "Silver" | "Platinum";
  metalColor: "Yellow Gold" | "White Gold" | "Rose Gold" | "Platinum";
  purity: "14K" | "18K" | "22K" | "950 Platinum";
  stoneType: "Diamond" | "Emerald" | "Sapphire" | "Ruby" | "Akoya Pearl" | "Solitaire";
  size?: string; // e.g. "6", "7", "8" for rings
  stock: number;
}

export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: "Rings" | "Necklaces" | "Earrings" | "Bracelets" | "Pendants" | "Tulip Bracelets";
  price: number;
  originalPrice?: number;
  badge?: "New" | "Bestseller" | "Limited Edition";
  rating: number;
  images: string[]; // array of image URLs
  description: string;
  specifications: Record<string, string>;
  careInstructions: string;
  certifications: string[];
  variants: ProductVariant[];
  seo: ProductSEO;
  isFeatured?: boolean;
  createdAt: string;
}

export interface OrderStatusHistory {
  status: "Order Placed" | "Payment Confirmed" | "Being Crafted" | "Quality Check" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered";
  timestamp: string;
  note: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  metal: string;
  size?: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  orderId: string; // User-facing code e.g. AUR-89234
  userId?: string;
  items: OrderItem[];
  totalAmount: number;
  discountAmount?: number;
  couponCode?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: "Order Placed" | "Payment Confirmed" | "Being Crafted" | "Quality Check" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered" | "Payment Failed";
  trackingNumber?: string;
  courier?: string;
  statusHistory: OrderStatusHistory[];
  deliveryAddress: Address;
  estimatedDelivery: string;
  createdAt: string;
  isLocalDelivery?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  productName?: string;
  userName: string;
  userCity: string;
  rating: number; // 1 to 5
  comment: string;
  isVerified: boolean;
  isAdminApproved: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface SupportMessage {
  sender: "user" | "ai" | "agent";
  message: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  ticketId: string; // e.g. TKT-74853
  userId?: string;
  subject: string;
  status: "Open" | "In Progress" | "Resolved";
  category: "Order Tracking" | "Product Details" | "Return Policy" | "Ring Sizing" | "Customization" | "Other";
  customerEmail: string;
  customerPhone?: string;
  conversation: SupportMessage[];
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
}
