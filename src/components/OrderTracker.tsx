import React, { useState } from "react";
import { Order } from "../types.js";
import { api } from "../lib/api.js";
import { Search, MapPin, Truck, CheckCircle, Package, ShieldCheck, Mail, Phone, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

interface OrderTrackerProps {
  initialOrderToTrack?: Order | null;
}

const ALL_STATUS_STEPS = [
  "Order Placed",
  "Payment Confirmed",
  "Being Crafted",
  "Quality Check",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

export default function OrderTracker({ initialOrderToTrack }: OrderTrackerProps) {
  const [orderQuery, setOrderQuery] = useState("");
  const [phoneNumberQuery, setPhoneNumberQuery] = useState("");
  const [activeOrder, setActiveOrder] = useState<Order | null>(initialOrderToTrack || null);
  const [matchedOrdersList, setMatchedOrdersList] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery.trim() && !phoneNumberQuery.trim()) {
      setError("Please supply either an Order ID or a Mobile Number.");
      return;
    }

    setLoading(true);
    setError(null);
    setActiveOrder(null);
    setMatchedOrdersList([]);

    try {
      if (orderQuery.trim()) {
        const res = await api.trackShipment(orderQuery.trim(), undefined);
        if (res.success && res.order) {
          setActiveOrder(res.order);
        } else {
          setError(res.error || "No matching order found by that reference code.");
        }
      } else if (phoneNumberQuery.trim()) {
        const res = await api.trackShipment(undefined, phoneNumberQuery.trim());
        if (res.success && res.orders && res.orders.length > 0) {
          if (res.orders.length === 1) {
            setActiveOrder(res.orders[0]);
          } else {
            setMatchedOrdersList(res.orders);
          }
        } else {
          setError("No shipments matching that mobile number found.");
        }
      }
    } catch {
      setError("Unable to complete secure tracking lookup. Service is offline.");
    } finally {
      setLoading(false);
    }
  };

  const getStepIndex = (status: string) => {
    return ALL_STATUS_STEPS.indexOf(status);
  };

  const currentStepIdx = activeOrder ? getStepIndex(activeOrder.status) : -1;

  return (
    <div className="bg-charcoal text-white min-h-screen py-10" id="order-tracker-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Page Head Header */}
        <div className="text-center space-y-2 pb-4">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-deep font-semibold">Atelier Shipment Pipeline</p>
          <h1 className="text-4xl md:text-5xl font-serif text-ivory tracking-tight">Trace Your Fine Heirloom</h1>
          <p className="text-xs text-white/50 max-w-md mx-auto">Monitor the custom crafting, gemology testing, and secure delivery logistics of your Aurelia creation.</p>
        </div>

        {/* Search query inputs panel (Standard or Mobile tracing) */}
        <div className="glass-panel p-6 rounded-2xl border border-gold-deep/10 space-y-6 bg-vintage-black/80">
          <form onSubmit={handleTrackSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6" id="trace-order-inputs-form">
            
            {/* Trace by ID selector */}
            <div className="space-y-2">
              <label htmlFor="search-order-id" className="text-[10px] text-white/40 uppercase tracking-widest block font-semibold">Option A: Global Order Reference ID</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center pl-0.5 text-white/30">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  id="search-order-id"
                  className="w-full pl-10 pr-3 py-3 bg-neutral-900 rounded-lg border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none focus:border-gold-deep/40"
                  placeholder="e.g. AUR-38495"
                  value={orderQuery}
                  onChange={(e) => { setOrderQuery(e.target.value); setPhoneNumberQuery(""); }}
                />
              </div>
            </div>

            {/* Trace by Phone Number */}
            <div className="space-y-2">
              <label htmlFor="search-order-phone" className="text-[10px] text-white/40 uppercase tracking-widest block font-semibold">Option B: Track by Mobile Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center pl-0.5 text-white/30">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  id="search-order-phone"
                  className="w-full pl-10 pr-3 py-3 bg-neutral-900 rounded-lg border border-white/10 text-xs text-white placeholder-white/20 focus:outline-none"
                  placeholder="e.g. +91 98765 43210"
                  value={phoneNumberQuery}
                  onChange={(e) => { setPhoneNumberQuery(e.target.value); setOrderQuery(""); }}
                />
              </div>
            </div>

            <div className="md:col-span-2 pt-2 flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 rounded bg-gradient-to-r from-gold-deep to-gold-light text-vintage-black hover:opacity-95 font-medium text-xs uppercase tracking-widest transition duration-150 cursor-pointer disabled:opacity-50"
                id="execute-trace-btn"
              >
                {loading ? "Decrypting Ledger..." : "Initiate Secure Trace"}
              </button>
            </div>

          </form>

          {/* Feedback error messages */}
          {error && (
            <div className="text-center p-3 rounded bg-red-950/40 text-red-300 border border-red-900/30 text-xs" id="trace-error-box">
              {error}
            </div>
          )}
        </div>

        {/* LIST MULTIPLE MATCHED ORDERS RESULTS IN PREVIEW */}
        {matchedOrdersList.length > 0 && (
          <div className="glass-panel p-6 rounded-2xl border border-gold-deep/15 space-y-4 bg-vintage-black" id="multi-match-orders-drawer">
            <h4 className="text-sm uppercase tracking-wider text-gold-deep font-semibold">Matched Shipments</h4>
            <div className="divide-y divide-white/5 space-y-3">
              {matchedOrdersList.map(item => (
                <div 
                  key={item.id}
                  onClick={() => { setActiveOrder(item); setMatchedOrdersList([]); }}
                  className="pt-3 flex justify-between items-center cursor-pointer hover:bg-white/5 p-2 rounded transition"
                  id={`match-order-${item.orderId}`}
                >
                  <div>
                    <span className="text-xs font-serif text-ivory font-medium block">{item.orderId}</span>
                    <span className="text-[10px] text-white/40 block">Placed {new Date(item.createdAt).toLocaleDateString("en-IN")}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-gold-light uppercase font-semibold block">{item.status}</span>
                    <span className="text-[10px] text-white/40 block">₹{item.totalAmount.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVE VISUAL PIPELINE STAGE GRID */}
        {activeOrder && (
          <motion.div
            className="space-y-8 glass-panel p-6 md:p-8 rounded-2xl border border-gold-deep/15 bg-vintage-black"
            id="shipment-pipeline-visual-panel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Shipment Summary Panel */}
            <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-6 gap-4">
              <div>
                <span className="text-[10px] uppercase font-semibold text-gold-deep tracking-widest pl-0.5">Order ID Reference</span>
                <h3 className="text-2xl font-serif text-ivory font-medium">{activeOrder.orderId}</h3>
                {/* LOCAL DELIVERY badge */}
                {activeOrder.isLocalDelivery === true && (
                  <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-[9px] uppercase tracking-widest font-bold">
                    LOCAL DELIVERY
                  </span>
                )}
                <p className="text-xs text-white/40">Status: <strong className="text-gold-light font-serif uppercase tracking-widest">{activeOrder.status}</strong></p>
              </div>

              <div className="md:text-right">
                <span className="text-[10px] uppercase font-semibold text-white/40 tracking-widest">Expected Handover Estate</span>
                <p className="text-base font-serif text-gold-light font-medium pt-0.5">
                  {new Date(activeOrder.estimatedDelivery).toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric" })}
                </p>
                <p className="text-[10px] text-white/40 font-mono">
                  {activeOrder.isLocalDelivery === true
                    ? `Courier: ${activeOrder.courier || "Coimbatore Local Delivery"}`
                    : `AWB: ${activeOrder.trackingNumber || "N/A"} (${activeOrder.courier || "Maison Secure Courier"})`}
                </p>
              </div>
            </div>

            {/* PIPELINE PROGRESS BAR COMPONENT */}
            <div className="space-y-6 pt-4" id="progress-bar-pipeline">
              
              {/* Desktop Pipeline Stage Links */}
              <div className="relative hidden md:flex justify-between items-center">
                {/* Horizontal line */}
                <div className="absolute top-1/2 left-3 right-3 h-0.5 bg-white/15" />
                <div 
                  className="absolute top-1/2 left-3 h-0.5 bg-gold-deep transition-all duration-700 ease-out" 
                  style={{ width: `${(currentStepIdx / (ALL_STATUS_STEPS.length - 1)) * 100}%` }}
                />

                {ALL_STATUS_STEPS.map((step, idx) => {
                  const isCompleted = idx < currentStepIdx;
                  const isActive = idx === currentStepIdx;
                  const isFuture = idx > currentStepIdx;

                  return (
                    <div key={step} className="relative z-10 flex flex-col items-center select-none w-16">
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition duration-300 ${isCompleted ? "bg-gold-deep text-vintage-black border-gold-deep" : isActive ? "bg-vintage-black border-gold-light text-gold-light shadow-[0_0_12px_rgba(201,168,76,0.5)]" : "bg-neutral-900 border-white/10 text-white/40"}`}>
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <span className={`text-[9px] uppercase tracking-wider text-center mt-2.5 leading-none transition font-semibold truncate max-w-[80px] ${isActive ? "text-gold-deep scale-105" : isCompleted ? "text-white/80" : "text-white/30"}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Vertical Pipeline Steps */}
              <div className="space-y-4 md:hidden block" id="mobile-vertical-pipeline">
                {ALL_STATUS_STEPS.map((step, idx) => {
                  const isCompleted = idx < currentStepIdx;
                  const isActive = idx === currentStepIdx;

                  return (
                    <div key={step} className="flex gap-4 items-center">
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border shrink-0 ${isCompleted ? "bg-gold-deep text-vintage-black border-gold-deep" : isActive ? "bg-vintage-black border-gold-light text-gold-light shadow-md" : "bg-neutral-900 border-white/10 text-white/30"}`}>
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <span className={`text-xs uppercase tracking-widest font-semibold ${isActive ? "text-gold-deep" : isCompleted ? "text-white/80" : "text-white/30"}`}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* History logs detailed listing */}
            <div className="space-y-3 bg-neutral-900/60 p-5 rounded-lg border border-white/5">
              <span className="text-[10px] tracking-widest uppercase font-semibold text-white/40">Shipment Status Logs</span>
              <div className="divide-y divide-white/5 text-xs text-white/80">
                {activeOrder.statusHistory.slice().reverse().map((sh, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between gap-4 items-baseline">
                    <div className="space-y-0.5">
                      <span className="font-serif text-gold-deep font-semibold font-medium block">{sh.status}</span>
                      <span className="text-white/60 font-sans block text-[11px]">{sh.note}</span>
                    </div>
                    <span className="text-[10px] text-white/30 font-mono text-right font-medium">{new Date(sh.timestamp).toLocaleTimeString("en-IN")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address specifications snippet */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans border-t border-white/5 pt-6 text-white/70">
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-wider text-white/30 font-bold flex items-center gap-1">
                  <MapPin className="w-3" /> Hand Delivery Estate
                </p>
                <p className="font-serif text-ivory text-sm font-medium">{activeOrder.deliveryAddress.fullName}</p>
                <p className="font-light">{activeOrder.deliveryAddress.street}</p>
                <p className="font-light">{activeOrder.deliveryAddress.city}, {activeOrder.deliveryAddress.state} - {activeOrder.deliveryAddress.zipCode}</p>
              </div>

              <div className="space-y-2">
                <p className="text-[9px] uppercase tracking-wider text-white/30 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3" /> Aurelia Integrity Protection Protocol
                </p>
                <div className="bg-gold-deep/5 p-3 rounded-lg border border-gold-deep/10 text-[11px] text-rose-soft font-light leading-relaxed">
                  Every Aurelia shipment arrives secure via armed courier transport. In transit insurance is fully underwritten by our atelier premium vaults logic.
                </div>
              </div>
            </div>

          </motion.div>
        )}

      </div>
    </div>
  );
}
