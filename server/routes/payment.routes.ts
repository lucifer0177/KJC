import { Router, Request, Response } from "express";
import crypto from "crypto";
import { createRazorpayOrder, verifyRazorpayPaymentSignature } from "../services/razorpay.service.js";
import { dbStore } from "../services/dbStore.js";
import { supabaseAdmin } from "../config/supabase.js";
import { getIsConnected } from "../config/db.js";
import { sendOrderConfirmationEmail } from "../services/email.service.js";
import { sendOtpSms } from "../services/sms.service.js";
import { z } from "zod";

const router = Router();

// Create Razorpay checkout order
router.post("/create-order", async (req: Request, res: Response) => {
  const { amount, couponCode } = req.body;

  if (!amount || Number(amount) <= 0) {
    return res.status(400).json({ error: "Invalid payment amount request." });
  }

  const receiptId = `rcpt_${Math.floor(Math.random() * 900000 + 100000)}`;

  try {
    const razorpayOrder = await createRazorpayOrder({
      amountInRupees: Number(amount),
      receiptId
    });

    return res.json({
      success: true,
      razorpayOrder
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || "Failed to initialize payment gateway order." });
  }
});

// Verify signature and create order
// Razorpay order details fetch helper
async function getRazorpayOrderDetails(orderId: string, computedTotal: number): Promise<any> {
  const keyId = process.env.RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const isProduction = process.env.NODE_ENV === "production";
  const hasRealKeys = !!keyId && !!keySecret && !keyId.includes("MOCK") && !keyId.startsWith("YOUR_");

  if (isProduction || hasRealKeys) {
    try {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const res = await fetch(`https://api.razorpay.com/v1/orders/${orderId}`, {
        method: "GET",
        headers: {
          "Authorization": `Basic ${auth}`
        }
      });
      if (res.ok) {
        return await res.json();
      }
      console.error(`Razorpay retrieve order API returned status: ${res.status}`);
    } catch (err: any) {
      console.error("Error retrieving Razorpay order details:", err.message);
    }
  }

  if (!isProduction && !hasRealKeys) {
    // Return simulated order details for safe sandbox testing
    return { id: orderId, amount: Math.round(computedTotal * 100), status: "paid" };
  }
  return null;
}

// Verify signature and create order
router.post("/verify", async (req: Request, res: Response) => {
  // 0. Request validation using Zod
  const paymentSchema = z.object({
    razorpayOrderId: z.string(),
    razorpayPaymentId: z.string(),
    razorpaySignature: z.string(),
    items: z.array(
      z.object({
        productId: z.string(),
        productName: z.string(),
        productImage: z.string().optional().nullable(),
        metal: z.string(),
        size: z.string().optional().nullable(),
        price: z.number().nonnegative(),
        qty: z.number().int().positive()
      })
    ),
    totalAmount: z.number().nonnegative(),
    discountAmount: z.number().nonnegative().optional().nullable(),
    couponCode: z.string().nullable().optional(),
    deliveryAddress: z.object({
      fullName: z.string().optional().nullable(),
      phone: z.string().optional().nullable(),
      street: z.string(),
      city: z.string(),
      state: z.string(),
      zipCode: z.any()
    }).optional().nullable(),
    userId: z.string().nullable().optional(),
    customerEmail: z.string().optional().nullable(),
    customerPhone: z.string().optional(),
    isLocalDelivery: z.boolean().optional()
  });

  const parsed = paymentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payment request payload format.", details: parsed.error.issues });
  }

  const {
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    items,
    totalAmount,
    discountAmount,
    couponCode,
    deliveryAddress,
    userId,
    customerEmail,
    customerPhone,
    isLocalDelivery
  } = parsed.data;

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return res.status(400).json({ error: "Gateway transaction parameters missing verification signatures." });
  }

  // 1. Verify payment authenticity signature
  const isSignatureValid = verifyRazorpayPaymentSignature(
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature
  );

  if (!isSignatureValid) {
    return res.status(400).json({ error: "HMAC security verification failed." });
  }

  // 2. SERVER-SIDE COMPUTED VALUATION FOR TOTAL AMOUNT & ITEM PRICES
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Order must contain at least one item." });
  }

  const isSupabase = getIsConnected();
  let computedSubtotal = 0;
  const validatedItems: any[] = [];

  for (const item of items) {
    let dbProduct: any = null;
    if (isSupabase) {
      try {
        const { data } = await supabaseAdmin
          .from("products")
          .select("*")
          .eq("id", item.productId)
          .maybeSingle();
        dbProduct = data;
      } catch {}
    }
    if (!dbProduct) {
      dbProduct = dbStore.products.find(p => p.id === item.productId);
    }

    if (!dbProduct) {
      return res.status(400).json({ error: `Product ${item.productId} was not found in our catalogs.` });
    }

    const realPrice = Number(dbProduct.price);
    
    // Check stock limit for products
    if (dbProduct.stock < item.qty) {
      return res.status(400).json({ error: `Insufficient stock remaining for ${dbProduct.name}. Requested: ${item.qty}, Available: ${dbProduct.stock}` });
    }

    computedSubtotal += realPrice * item.qty;
    
    // Overwrite with authenticated database variables
    validatedItems.push({
      ...item,
      price: realPrice
    });
  }

  // Calculate and validate discount with coupon code
  let discount = 0;
  let coupon: any = null;

  if (couponCode) {
    if (isSupabase) {
      try {
        const { data } = await supabaseAdmin
          .from("coupons")
          .select("*")
          .eq("code", couponCode)
          .maybeSingle();
        coupon = data;
      } catch {}
    }
    if (!coupon) {
      coupon = dbStore.coupons.find(c => c.code === couponCode);
    }

    if (coupon) {
      const expiry = coupon.expiry_date || coupon.expiryDate;
      const usedCount = coupon.used_count || coupon.usedCount || 0;
      const usageLimit = coupon.usage_limit || coupon.usageLimit || 999999;

      if (expiry && new Date(expiry) < new Date()) {
        return res.status(400).json({ error: "The provided discount code has expired." });
      }
      if (usedCount >= usageLimit) {
        return res.status(400).json({ error: "The provided discount code reached its placement threshold." });
      }

      const type = coupon.discount_type || coupon.discountType;
      const discountVal = coupon.discount_value || coupon.discountValue || 0;
      const maxD = coupon.max_discount || coupon.maxDiscount || Infinity;

      if (type === "percentage") {
        discount = Math.min((computedSubtotal * discountVal) / 100, maxD);
      } else {
        discount = Math.min(discountVal, computedSubtotal);
      }
    } else {
      return res.status(400).json({ error: "Invalid discount code supplied." });
    }
  }

  const computedTotal = computedSubtotal - discount;

  // Verify client-submitted values do not mismatch from computed values
  if (Math.abs(computedTotal - Number(totalAmount)) > 1.0) {
    return res.status(400).json({ error: "Payment verification failed: Total pricing credentials mismatch computed server totals." });
  }

  // Cross-verify with the actual Razorpay Order from API
  const razorpayOrder = await getRazorpayOrderDetails(razorpayOrderId, computedTotal);
  if (!razorpayOrder) {
    return res.status(400).json({ error: "Failed to fetch supporting logistics details from gateway." });
  }

  const gatewayAmountInRupees = Number(razorpayOrder.amount) / 100;
  if (Math.abs(gatewayAmountInRupees - computedTotal) > 1.0) {
    return res.status(400).json({ error: `Amount mismatch: Database computed total is ₹${computedTotal}, but checkout gateway details registered ₹${gatewayAmountInRupees}.` });
  }

  // 3. Decrement Product Stock & Increment Coupon Used Count
  for (const item of items) {
    let dbProduct: any = null;
    if (isSupabase) {
      try {
        const { data } = await supabaseAdmin
          .from("products")
          .select("*")
          .eq("id", item.productId)
          .maybeSingle();
        dbProduct = data;
        
        if (dbProduct) {
          await supabaseAdmin
            .from("products")
            .update({ stock: Math.max(0, dbProduct.stock - item.qty) })
            .eq("id", item.productId);
        }
      } catch (err: any) {
        console.error("Failed to decrement DB product stock:", err.message);
      }
    } else {
      dbProduct = dbStore.products.find(p => p.id === item.productId);
      if (dbProduct) {
        dbProduct.stock = Math.max(0, dbProduct.stock - item.qty);
      }
    }
  }

  if (couponCode && coupon) {
    try {
      if (isSupabase) {
        const currentCount = coupon.used_count || 0;
        await supabaseAdmin
          .from("coupons")
          .update({ used_count: currentCount + 1 })
          .eq("code", couponCode);
      } else {
        coupon.usedCount = (coupon.usedCount || 0) + 1;
      }
    } catch (err: any) {
      console.error("Failed to update coupon usage count:", err.message);
    }
  }

  // 4. Generate order ID
  const userOrderId = `KRA-${Math.floor(10000 + Math.random() * 90000)}`;
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  const isCoimbatoreLocal = isLocalDelivery === true || (
    deliveryAddress?.zipCode &&
    String(deliveryAddress.zipCode).trim().startsWith("641")
  );

  const cleanUserId = (userId && userId !== "guest" && userId !== "undefined") ? userId : null;

  const newOrder = {
    id: `ord-${Date.now()}`,
    order_id: userOrderId,
    user_id: cleanUserId,
    items: validatedItems,
    subtotal: computedSubtotal,
    shipping_cost: 0,
    discount: discount,
    total: computedTotal,
    coupon_code: couponCode || null,
    razorpay_order_id: razorpayOrderId,
    razorpay_payment_id: razorpayPaymentId,
    razorpay_signature: razorpaySignature,
    payment_status: "paid",
    order_status: "Payment Confirmed",
    tracking_number: isCoimbatoreLocal ? "LOCAL" : `AWB${Math.floor(100000000000 + Math.random() * 900000000000)}`,
    courier: isCoimbatoreLocal ? "Coimbatore Local Delivery" : "Sequel Secure Luxury Logistics",
    status_history: [
      { status: "Order Placed", timestamp: new Date().toISOString(), note: "Order record written securely." },
      { status: "Payment Confirmed", timestamp: new Date().toISOString(), note: `Razorpay payment ${razorpayPaymentId} verified.` }
    ],
    delivery_address: deliveryAddress || {},
    estimated_delivery: estimatedDelivery.toISOString(),
    created_at: new Date().toISOString()
  };

  if (isSupabase) {
    try {
      // Insert order
      const { data: orderData, error: orderError } = await supabaseAdmin
        .from("orders")
        .insert({
          order_id: newOrder.order_id,
          user_id: newOrder.user_id,
          subtotal: newOrder.subtotal,
          shipping_cost: newOrder.shipping_cost,
          discount: newOrder.discount,
          total: newOrder.total,
          coupon_code: newOrder.coupon_code,
          razorpay_order_id: newOrder.razorpay_order_id,
          razorpay_payment_id: newOrder.razorpay_payment_id,
          razorpay_signature: newOrder.razorpay_signature,
          payment_status: newOrder.payment_status,
          order_status: newOrder.order_status,
          tracking_number: newOrder.tracking_number,
          courier: newOrder.courier,
          delivery_address: newOrder.delivery_address,
          estimated_delivery: newOrder.estimated_delivery,
          status_history: newOrder.status_history
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Insert order items
      if (items && items.length > 0 && orderData) {
        const orderItems = items.map((item: any) => ({
          order_id: orderData.id,
          product_id: item.productId,
          product_name: item.productName,
          product_image: item.productImage,
          metal: item.metal,
          size: item.size,
          price: item.price,
          qty: item.qty
        }));

        const { error: itemsError } = await supabaseAdmin
          .from("order_items")
          .insert(orderItems);

        if (itemsError) console.error("Order items insert error:", itemsError);
      }
    } catch (err: any) {
      console.error("Supabase order save failed:", err.message);
    }
  }

  // Always persist locally
  dbStore.orders.push({
    ...newOrder,
    userId: newOrder.user_id,
    totalAmount: newOrder.total,
    discountAmount: newOrder.discount,
    couponCode: newOrder.coupon_code,
    status: newOrder.order_status,
    trackingNumber: newOrder.tracking_number,
    courier: newOrder.courier,
    deliveryAddress: newOrder.delivery_address,
    estimatedDelivery: newOrder.estimated_delivery,
    createdAt: newOrder.created_at,
    isLocalDelivery: isCoimbatoreLocal
  } as any);

  // 3. Send confirmation
  if (customerEmail) {
    await sendOrderConfirmationEmail({
      ...newOrder,
      items,
      customerEmail
    } as any, customerEmail);
  }
  if (customerPhone) {
    const trackingMsg = isCoimbatoreLocal
      ? `Kiara: Your order ${userOrderId} confirmed! Local delivery for Coimbatore.`
      : `Kiara: Your order ${userOrderId} confirmed! Track at portal.`;
    await sendOtpSms(customerPhone, trackingMsg);
  }

  return res.json({
    success: true,
    message: "Fine pieces are queued for crafting. Order confirmed.",
    order: newOrder
  });
});

// Razorpay webhook
router.post("/webhook", (req: Request, res: Response) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.headers["x-razorpay-signature"];

  if (secret && signature) {
    try {
      const shasum = crypto.createHmac("sha256", secret);
      shasum.update(JSON.stringify(req.body));
      const digest = shasum.digest("hex");

      if (digest !== signature) {
        return res.status(400).send("Invalid webhook signature.");
      }

      const event = req.body.event;
      console.log(`📡 Razorpay Webhook: ${event}`);

      if (req.body.payload?.payment?.entity) {
        const entity = req.body.payload.payment.entity;
        const razorpayOrderId = entity.order_id;
        const razorpayPaymentId = entity.id;

        const isSupabase = getIsConnected();
        if (isSupabase) {
          (async () => {
            try {
              const { data: orderData, error } = await supabaseAdmin
                .from("orders")
                .select("*")
                .eq("razorpay_order_id", razorpayOrderId)
                .maybeSingle();

              if (error) {
                console.error("Webhook check error:", error.message);
                return;
              }
              if (orderData) {
                // Return early if webhook is processed or already updated to final state
                if (orderData.razorpay_payment_id === razorpayPaymentId && orderData.payment_status === "paid") {
                  console.log(`📡 [WEBHOOK IDEMPOTENT] Webhook for order ${orderData.order_id} already completed.`);
                  return;
                }

                let targetStatus = "Payment Confirmed";
                let pyStatus = "paid";
                if (event === "payment.failed") {
                  targetStatus = "Payment Failed";
                  pyStatus = "failed";
                }

                // Update database
                const { error: patchError } = await supabaseAdmin
                  .from("orders")
                  .update({
                    payment_status: pyStatus,
                    order_status: targetStatus,
                    razorpay_payment_id: razorpayPaymentId
                  })
                  .eq("razorpay_order_id", razorpayOrderId);

                if (patchError) {
                  console.error("Failed to commit webhook update:", patchError.message);
                } else {
                  console.log(`✅ [WEBHOOK] Updated database order ${orderData.order_id} to status: ${targetStatus}`);
                }
              }
            } catch (err: any) {
              console.error("Webhook Supabase process fail:", err.message || err);
            }
          })();
        }

        const order = dbStore.orders.find(o => o.razorpayOrderId === razorpayOrderId);
        if (order) {
          // Idempotency check for local storage
          if (order.razorpayPaymentId === razorpayPaymentId && order.status === "Payment Confirmed") {
            console.log(`📡 [WEBHOOK IDEMPOTENT] Local order ${order.orderId} already completed.`);
            return res.send({ status: "ok" });
          }

          if (event === "payment.captured") {
            order.status = "Payment Confirmed";
            order.razorpayPaymentId = razorpayPaymentId;
            order.statusHistory.push({
              status: "Payment Confirmed",
              timestamp: new Date().toISOString() as any,
              note: `Webhook confirmed: ${razorpayPaymentId}`
            });
          } else if (event === "payment.failed") {
            order.status = "Payment Failed" as any;
          }
        }
      }
    } catch (e: any) {
      console.error("Webhook error:", e.message);
    }
  }

  return res.send({ status: "ok" });
});

export default router;