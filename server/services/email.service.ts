import { Order } from "../../src/types.js";

export async function sendOrderConfirmationEmail(order: Order, recipientEmail: string): Promise<boolean> {
  const sendgridKey = process.env.SENDGRID_API_KEY;

  const summary = order.items.map(item => `• ${item.productName} (${item.metal}) x${item.qty} - ₹${item.price.toLocaleString("en-IN")}`).join("\n");

  const emailBody = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 [AURELIA LUXURY EMAIL SERVICE]
To: ${recipientEmail}
Subject: Order Confirmed: ${order.orderId} - Aurelia Luxury Jewellery

Dear Patron,

Thank you for your order with Aurelia. We are delighted to begin handcrafting your fine jewellery pieces.

Order Summary (${order.orderId}):
${summary}

Grand Total Paid: ₹${order.totalAmount.toLocaleString("en-IN")}

Underwritten Estimated Delivery: ${new Date(order.estimatedDelivery).toLocaleDateString("en-IN", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
Live Tracking Reference: ${order.orderId}

Warm regards,
Conciege Relations, Aurelia Atelier
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;
  console.log(emailBody);

  if (sendgridKey) {
    try {
      // In genuine setup, call the SendGrid Mail API:
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${sendgridKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: recipientEmail }] }],
          from: { email: "concierge@aurelia.com" },
          subject: `Order Confirmed: ${order.orderId} | Aurelia Luxury Jewellery`,
          content: [
            {
              type: "text/plain",
              value: `Dear Patron, your order ${order.orderId} has been confirmed. Total paid: ₹${order.totalAmount.toLocaleString("en-IN")}.`
            }
          ]
        })
      });
      if (response.ok) {
        console.log(`✅ Sendgrid email confirmation dispatched to ${recipientEmail}`);
        return true;
      }
      console.error("❌ Sendgrid API responded with fail");
    } catch (err: any) {
      console.error("❌ SendGrid email transport error:", err.message);
    }
  }

  return true;
}

export async function sendOtpEmail(recipientEmail: string, otpCode: string): Promise<boolean> {
  const isProduction = process.env.NODE_ENV === "production";
  const displayOtp = isProduction ? "••• •••" : otpCode;
  const emailBody = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 [AURELIA LUXURY OTP EMAIL]
To: ${recipientEmail}
Subject: One-Time Verification Passcode - Aurelia Login

Use the following one-time authentication code to verify your digital signature on Aurelia:

🔐 PASSCODE: ${displayOtp}

This code is valid for 5 minutes. Do not share this security token with third-parties.

Warm regards,
Digital Ledger Relations, Aurelia
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;
  console.log(emailBody);
  return true;
}
