import React, { useEffect } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ShoppingBag, MapPin, User, Mail, Phone, Calendar, ArrowRight, ShieldCheck, Sparkles, Heart } from "lucide-react";
import confetti from "canvas-confetti";
import { Order } from "../types.js";

interface OrderSuccessProps {
  order: Order;
  customerEmail: string;
  onContinueShopping: () => void;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({
  order,
  customerEmail,
  onContinueShopping,
}) => {
  useEffect(() => {
    // Laser-precise celebrity-tier luxury gold confetti animation
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    // Luxury gold palette: #D4AF37, #FFD700, #F5E6A3
    const colors = ["#D4AF37", "#FFD700", "#F5E6A3", "#D9C7A0"];

    // Detect mobile to optimize particle density
    const isMobile = window.innerWidth < 768;
    const particleMult = isMobile ? 0.4 : 1.0;

    const frame = () => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) return;

      const particleCount = Math.floor(40 * (timeLeft / duration) * particleMult);

      // Launch golden bursts from left and right corners
      confetti({
        particleCount,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: colors,
      });
      confetti({
        particleCount,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: colors,
      });

      requestAnimationFrame(frame);
    };

    frame();
  }, []);

  const handleWhatsAppTrack = () => {
    // Generate order-specific message using business config
    const rawMessage = `Hello, I would like to track my Kiara Jewels order #${order.orderId}`;
    const encodedMessage = encodeURIComponent(rawMessage);
    const phoneNumber = "919025903384"; // WhatsApp Business Number from configuration
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as any,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as any },
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3D3D3D] py-12 px-4 sm:px-6 lg:px-8 font-sans scroll-smooth" id="order-success-view">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto space-y-8"
      >
        {/* Luxury Banner Header */}
        <motion.div
          variants={itemVariants}
          className="bg-[#061F46] rounded-sm p-8 sm:p-12 text-center border border-[#D9C7A0]/30 shadow-2xl relative overflow-hidden"
          id="success-header-banner"
        >
          {/* Subtle gold sparkles backdrop decoration */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D9C7A0_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 150 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF7F2]/10 border border-[#D9C7A0]/40"
          >
            <CheckCircle2 className="h-10 w-10 text-[#D9C7A0]" />
          </motion.div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#FAF7F2] tracking-widest leading-snug mb-4">
            Thank You For Choosing <br />
            <span className="text-[#D9C7A0] font-bold">Kiara Jewels ✨</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#FAF7F2]/80 max-w-md mx-auto leading-relaxed font-light mb-2">
            Your anti-tarnish jewellery is being carefully packed and prepared for dispatch.
          </p>
          
          <p className="text-[10px] sm:text-xs text-[#D9C7A0]/90 font-mono break-all px-2">
            A confirmation email has been sent to <span className="font-semibold underline">{customerEmail}</span>
          </p>
        </motion.div>

        {/* Premium Trust Badges */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3"
          id="success-trust-badges"
        >
          {[
            "Anti Tarnish",
            "Waterproof",
            "Hypoallergenic",
            "316L Stainless Steel",
            "Skin Friendly",
            "Premium Quality",
          ].map((badge) => (
            <div
              key={badge}
              className="bg-white border border-[#D9C7A0]/20 rounded-xs py-2.5 px-1.5 text-center flex flex-col items-center justify-center shadow-2xs hover:border-[#D9C7A0]/60 transition-colors duration-300"
            >
              <ShieldCheck className="h-4 w-4 text-[#D9C7A0] mb-1 flex-shrink-0" />
              <span className="text-[9px] font-sans font-medium text-[#061F46] tracking-wide uppercase leading-tight select-none">
                {badge}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Order Details & Summary Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white border border-[#D9C7A0]/25 rounded-sm p-5 sm:p-8 space-y-6 shadow-md"
          id="order-details-card"
        >
          {/* Header Order Id Row */}
          <div className="border-b border-stone-100 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-cinzel">
            <div>
              <p className="text-[10px] text-stone-400 tracking-wider">ORDER IDENTIFICATION</p>
              <h2 className="text-base sm:text-lg font-cinzel font-light text-[#061F46]">
                #{order.orderId}
              </h2>
            </div>
            <div className="text-stone-500 text-left sm:text-right">
              <p className="text-[10px] text-stone-400 tracking-wider">ESTIMATED ARRIVAL</p>
              <div className="flex items-center gap-1.5 text-[#061F46] mt-0.5">
                <Calendar className="h-3.5 w-3.5 text-[#D9C7A0]" />
                <span className="text-xs font-semibold uppercase tracking-wider">{order.estimatedDelivery || "3-5 Business Days"}</span>
              </div>
            </div>
          </div>

          {/* Items Container */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#061F46] font-bold border-l-2 border-[#D9C7A0] pl-2">
              Purchased Masterpieces
            </h3>
            <div className="divide-y divide-stone-50">
              {order.items.map((item, index) => (
                <div key={index} className="py-4 flex items-center justify-between gap-4 font-sans">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 h-12 object-cover bg-neutral-50 border border-stone-100 rounded-xs flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#061F46] truncate font-sans">
                        {item.productName}
                      </p>
                      <p className="text-[10px] text-stone-400 font-light pt-0.5">
                        Qty: {item.qty} • Metal: {item.metal || "18K Gold PVD"}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#061F46] font-mono">
                    ₹{item.price * item.qty}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing breakdown */}
          <div className="border-t border-stone-100 pt-5 space-y-2 text-xs sm:text-sm text-stone-500 font-sans">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-stone-700">₹{(order.totalAmount + (order.discountAmount || 0))}</span>
            </div>
            {order.discountAmount ? (
              <div className="flex justify-between text-green-600">
                <span>Privilege Discount ({order.couponCode || "COUPON"})</span>
                <span className="font-mono">-₹{order.discountAmount}</span>
              </div>
            ) : null}
            <div className="flex justify-between">
              <span>Shipping & Premium Insurance</span>
              <span className="uppercase text-green-600 font-semibold tracking-wider text-[10px]">FREE LUXURY DELIVERY</span>
            </div>
            <div className="flex justify-between border-t border-stone-100 pt-3 text-sm sm:text-base text-[#061F46]">
              <span className="font-medium">Total Paid</span>
              <span className="font-bold text-[#b8892a] font-mono">₹{order.totalAmount}</span>
            </div>
          </div>

          {/* Order Metadata and Tracking Info */}
          <div className="border-t border-stone-100 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#3D3D3D]">
            <div className="space-y-1.5" id="delivery-address-summary">
              <h4 className="text-[10px] uppercase text-[#061F46] font-bold tracking-widest mb-1 select-none">
                Delivery Destiny
              </h4>
              <div className="flex items-start gap-1.5 mt-1 font-sans">
                <MapPin className="h-3.5 w-3.5 text-stone-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-stone-700">{order.deliveryAddress.fullName}</p>
                  <p className="text-stone-500 pt-0.5 leading-relaxed">
                    {order.deliveryAddress.street}, <br />
                    {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.zipCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-1.5" id="customer-identity-summary">
              <h4 className="text-[10px] uppercase text-[#061F46] font-bold tracking-widest mb-1 select-none">
                Patron Details
              </h4>
              <div className="space-y-1 text-stone-500 font-sans">
                <div className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-stone-400" />
                  <span className="font-medium text-stone-700">{order.deliveryAddress.fullName}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-stone-400" />
                  <span className="break-all">{customerEmail}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-stone-400" />
                  <span>{order.deliveryAddress.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tracking metadata if present */}
          {order.trackingNumber && (
            <div className="mt-4 p-4 bg-[#FAF7F2] border border-[#D9C7A0]/30 rounded-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
              <div className="font-sans">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">COURIER ASSIGNED</span>
                <span className="font-semibold text-[#061F46] uppercase tracking-wide">{order.courier || "Blue Dart / Delhivery"}</span>
              </div>
              <div className="font-mono">
                <span className="text-[9px] uppercase tracking-wider text-stone-400 font-semibold block">TRACKING ID</span>
                <span className="font-bold text-[#b8892a]">{order.trackingNumber}</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* CTA Actions Group */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 pt-4"
          id="success-cta-actions"
        >
          <button
            onClick={handleWhatsAppTrack}
            className="flex-1 bg-[#1A1209] text-white hover:bg-[#2A1D0F] border border-[#b8892a]/50 py-3.5 px-6 rounded-sm text-xs font-cinzel font-light tracking-widest flex items-center justify-center gap-2 hover:border-[#b8892a] transition-all duration-300 shadow-md cursor-pointer inline-flex items-center"
          >
            <Sparkles className="h-4 w-4 text-[#D9C7A0]" />
            Track Order On WhatsApp
          </button>
          
          <button
            onClick={onContinueShopping}
            className="flex-1 bg-white text-[#061F46] hover:bg-stone-50 border border-stone-200 py-3.5 px-6 rounded-sm text-xs font-cinzel font-light tracking-widest transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer inline-flex items-center"
          >
            Continue Shopping
            <ArrowRight className="h-3.5 w-3.5 ml-1" />
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};
