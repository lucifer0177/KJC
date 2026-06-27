import { Router, Request, Response } from "express";
import { dbStore } from "../services/dbStore.js";
import { supabaseAdmin } from "../config/supabase.js";
import { getIsConnected } from "../config/db.js";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.middleware.js";

const router = Router();

// Create Support Ticket
router.post("/ticket", async (req: Request, res: Response) => {
  const { subject, category, customerEmail, customerPhone, message } = req.body;

  if (!subject || !category || !customerEmail || !message) {
    return res.status(400).json({ error: "Completed parameters are requested to lodge a Support Ticket." });
  }

  const generatedTicketId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;

  const newTicket = {
    ticket_id: generatedTicketId,
    customer_email: customerEmail,
    customer_phone: customerPhone || null,
    subject,
    category,
    status: "Open",
    conversation: [
      { sender: "user", message, timestamp: new Date().toISOString() },
      { sender: "ai", message: `Greetings. Ticket #${generatedTicketId} has been created. Our team will respond within 6 business hours.`, timestamp: new Date().toISOString() }
    ],
    created_at: new Date().toISOString()
  };

  const isSupabase = getIsConnected();
  if (isSupabase) {
    try {
      const { error } = await supabaseAdmin
        .from("support_tickets")
        .insert(newTicket);

      if (error) throw error;
    } catch (err: any) {
      console.error("Supabase ticket save error:", err.message);
    }
  }

  // Save locally
  dbStore.tickets.push({
    ...newTicket,
    id: `tkt-${Date.now()}`,
    ticketId: newTicket.ticket_id,
    customerEmail: newTicket.customer_email,
    customerPhone: newTicket.customer_phone,
    createdAt: newTicket.created_at
  } as any);

  return res.json({
    success: true,
    message: `Support Ticket created successfully under ID #${generatedTicketId}.`,
    ticket: newTicket
  });
});

// Fetch tickets for customer
router.get("/tickets", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized access, please login first." });
  }
  const email = req.user.email;

  const isSupabase = getIsConnected();
  if (isSupabase) {
    try {
      const { data, error } = await supabaseAdmin
        .from("support_tickets")
        .select("*")
        .eq("customer_email", email);

      if (error) throw error;
      return res.json({ success: true, tickets: data || [] });
    } catch (err: any) {
      console.error("Supabase tickets select failed, using fallback:", err.message);
    }
  }

  const matched = dbStore.tickets.filter(t => t.customerEmail?.toLowerCase() === email.toLowerCase());
  return res.json({ success: true, tickets: matched });
});

export default router;