import { Router, Request, Response } from "express";
import { dbStore } from "../services/dbStore.js";
import { supabase } from "../config/supabase.js";
import { getIsConnected } from "../config/db.js";

const router = Router();

// Track order by OrderId AND matching last 4 digits of phone number
router.get("/track", async (req: Request, res: Response) => {
  const { orderId, last4Mobile } = req.query;

  if (!orderId || !last4Mobile) {
    return res.status(400).json({ error: "Provide both a valid Order ID (e.g. KRA-38495) and the last 4 digits of your registered Phone Number." });
  }

  const formattedId = orderId.toString().trim().toUpperCase();
  const rawLast4 = last4Mobile.toString().trim();

  if (rawLast4.length !== 4 || isNaN(Number(rawLast4))) {
    return res.status(400).json({ error: "The phone indicator must be exactly the last 4 digits." });
  }

  // Clean sensitive properties from order
  const sanitizeOrderForTracking = (orderObj: any) => {
    if (!orderObj) return null;
    const cleaned = { ...orderObj };
    delete cleaned.razorpay_payment_id;
    delete cleaned.razorpay_signature;
    delete cleaned.razorpay_order_id;
    delete cleaned.razorpayPaymentId;
    delete cleaned.razorpaySignature;
    delete cleaned.razorpayOrderId;
    return cleaned;
  };

  const checkPhoneMatches = (orderObj: any): boolean => {
    const rawPhone = orderObj.delivery_address?.phone || orderObj.deliveryAddress?.phone || orderObj.customerPhone || "";
    const cleanPhone = String(rawPhone).replace(/\D/g, "");
    return cleanPhone.endsWith(rawLast4);
  };

  const isSupabase = getIsConnected();

  if (isSupabase) {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("order_id", formattedId)
        .maybeSingle();

      if (data) {
        if (!checkPhoneMatches(data)) {
          return res.status(403).json({ error: "Access denied. Order number matches but mobile pairing verification failed." });
        }
        return res.json({ success: true, order: sanitizeOrderForTracking(data) });
      }
    } catch {}
  }

  const order = dbStore.orders.find(o => o.orderId.toUpperCase() === formattedId);
  if (!order) {
    return res.status(404).json({ error: "No active shipment matches this tracking ID." });
  }

  if (!checkPhoneMatches(order)) {
    return res.status(403).json({ error: "Access denied. Order number matches but mobile pairing verification failed." });
  }

  return res.json({ success: true, order: sanitizeOrderForTracking(order) });
});

export default router;