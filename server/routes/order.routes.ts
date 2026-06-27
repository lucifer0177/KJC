import { Router, Request, Response } from "express";
import { dbStore } from "../services/dbStore.js";
import { supabase, supabaseAdmin } from "../config/supabase.js";
import { getIsConnected } from "../config/db.js";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.middleware.js";

const router = Router();

// Get all orders for authenticated user
router.get("/", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) return res.status(401);
  const userId = req.user.id;

  const isSupabase = getIsConnected();
  if (isSupabase) {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (data) return res.json({ success: true, orders: data });
    } catch {
      // Fallback
    }
  }

  const userOrders = dbStore.orders.filter(o => o.userId === userId);
  return res.json({ success: true, orders: userOrders });
});

// Get specific order
router.get("/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) return res.status(401).json({ error: "Unauthenticated." });
  const { id } = req.params;

  // Sanitize ID to prevent PostgREST formatting/injection issues
  const cleanId = id ? id.replace(/[(),:".]/g, " ").trim() : "";

  const isSupabase = getIsConnected();
  if (isSupabase) {
    try {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .or(`id.eq.${cleanId},order_id.eq.${cleanId}`)
        .maybeSingle();

      if (data) {
        const orderUid = data.user_id || data.userId;
        if (orderUid && orderUid !== req.user.id && req.user.role !== "admin") {
          return res.status(403).json({ error: "Access denied. You do not own this order record." });
        }
        return res.json({ success: true, order: data });
      }
    } catch {
      // Fallback
    }
  }

  const order = dbStore.orders.find(o => o.id === id || o.orderId === id);
  if (!order) {
    return res.status(404).json({ error: "Order specimen not found in atelier ledger files." });
  }

  const orderUid = (order as any).user_id || order.userId;
  if (orderUid && orderUid !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({ error: "Access denied. You do not own this order record." });
  }

  return res.json({ success: true, order });
});

export default router;