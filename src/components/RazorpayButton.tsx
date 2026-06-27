import React, { useState } from "react";
import { CreditCard, Sparkles, AlertCircle, ShieldCheck } from "lucide-react";

interface RazorpayButtonProps {
  amount: number;
  customerData: {
    name: string;
    email: string;
    mobile: string;
  };
  addressData?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod?: string;
  onSuccess: (paymentId: string, orderId: string, signature: string) => void;
  onFailure: (reason: string) => void;
}

// Function to dynamically load the official Razorpay script
const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function RazorpayButton({ 
  amount, 
  customerData, 
  addressData, 
  paymentMethod = "upi", 
  onSuccess, 
  onFailure 
}: RazorpayButtonProps) {
  const [loading, setLoading] = useState(false);
  const [showSimulatedCheckout, setShowSimulatedCheckout] = useState(false);
  const [simulatedMethod, setSimulatedMethod] = useState<"upi" | "card" | "netbanking">("upi");
  
  // Card Inputs for simulated fallback
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");

  const handlePayPress = async () => {
    // 1. Mandatory Validations
    if (!amount || amount <= 0) {
      onFailure("Cart is empty. Please add magnificent jewelry pieces before checkout.");
      return;
    }

    if (!customerData.name || customerData.name.trim() === "") {
      onFailure("Please provide a name of the patron for the secure certificate.");
      return;
    }

    if (!customerData.mobile || customerData.mobile.trim() === "" || customerData.mobile.replace(/\D/g, "").length < 8) {
      onFailure("Please provide a valid shipping contact telephone number.");
      return;
    }

    // Verify shipping address details are present (if we have addressData supplied)
    if (paymentMethod !== "cod" && addressData) {
      if (!addressData.street || addressData.street.trim() === "") {
        onFailure("Shipping address flat/street location is required.");
        return;
      }
      if (!addressData.city || addressData.city.trim() === "") {
        onFailure("Shipping destination city is required.");
        return;
      }
      if (!addressData.state || addressData.state.trim() === "") {
        onFailure("Shipping destination state is required.");
        return;
      }
      if (!addressData.zipCode || addressData.zipCode.trim() === "" || addressData.zipCode.trim().length < 6) {
        onFailure("Please provide a valid 6-digit PIN code.");
        return;
      }
    }

    setLoading(true);

    // 2. Handle standard COD (Cash on Delivery)
    if (paymentMethod === "cod") {
      setTimeout(() => {
        setLoading(false);
        const txnPaymentId = `pay_cod_${Math.random().toString(36).substring(2, 10)}`;
        const txnOrderId = `order_cod_${Math.random().toString(36).substring(2, 10)}`;
        const txnSignature = `pay_sig_mock_${Math.random().toString(36).substring(2, 16)}`;
        onSuccess(txnPaymentId, txnOrderId, txnSignature);
      }, 1000);
      return;
    }

    // 3. Trigger Real Razorpay Checkout Popup
    try {
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        throw new Error("Razorpay standard library loading failed. Reverting to elegant sandbox simulation.");
      }

      // Call our backend endpoint to register/create the Razorpay order
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          amount: amount
        })
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Atelier payment engine rejected order: ${errText}`);
      }

      const data = await res.json();
      if (!data.success || !data.razorpayOrder) {
        throw new Error(data.error || "Failed to create secure gateway transaction identifier.");
      }

      const rzpOrder = data.razorpayOrder;
      const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!keyId) {
        throw new Error("Razorpay API registration error: VITE_RAZORPAY_KEY_ID is missing from system configurations.");
      }

      // Configure Razorpay checkout popup options
      const options = {
        key: keyId,
        amount: rzpOrder.amount, // standard paise currency unit
        currency: rzpOrder.currency || "INR",
        name: "Kiara Jewels Fine Gems",
        description: "Secure Checkout · Aurelia Fine Jewellery Atelier",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200&h=200", 
        order_id: rzpOrder.id,
        prefill: {
          name: customerData.name || "",
          email: customerData.email || "",
          contact: customerData.mobile || ""
        },
        notes: {
          merchant: "Aurelia Luxury Jewellery Store",
          checkout_origin: "Atelier Checkout Module"
        },
        theme: {
          color: "#1a1209" // Custom luxury brand deep copper/charcoal
        },
        handler: function (response: any) {
          setLoading(false);
          // Pass payment parameters back to our onSuccess flow for server verification
          onSuccess(
            response.razorpay_payment_id,
            response.razorpay_order_id,
            response.razorpay_signature
          );
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            onFailure("Transaction dismissed by patron.");
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);

      rzp.on("payment.failed", function (resp: any) {
        setLoading(false);
        onFailure(resp.error.description || "Credit card processing or gateway failure.");
      });

      rzp.open();

    } catch (error: any) {
      console.error("Atelier Payment Session Error:", error.message || error);
      setLoading(false);
      
      const isDev = import.meta.env.DEV;
      if (isDev) {
        console.warn("Falling back to simulated sandbox drawer in DEV Mode:", error.message);
        setShowSimulatedCheckout(true);
      } else {
        onFailure(`Payment gateway connection failed: ${error.message || "Please contact customer support."}`);
      }
    }
  };

  const handleExecuteSimulatedPayment = () => {
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      setShowSimulatedCheckout(false);

      // Verify payloads inside sandbox
      if (simulatedMethod === "upi" && !upiId.includes("@")) {
        onFailure("Incorrectly formatted UPI Address. Attempt aborted.");
        return;
      }
      if (simulatedMethod === "card" && cardNumber.length < 12) {
        onFailure("Declined by issuing bank. Card token validation timeout.");
        return;
      }

      // Generate verified mock signatures representing Razorpay verified payloads
      const txnPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 10)}`;
      const txnOrderId = `order_mock_${Math.random().toString(36).substring(2, 10)}`;
      const txnSignature = `pay_sig_mock_${Math.random().toString(36).substring(2, 16)}`;

      onSuccess(txnPaymentId, txnOrderId, txnSignature);
    }, 1500);
  };

  return (
    <div className="space-y-3" id="razorpay-trigger-parent">
      <button
        type="button"
        onClick={handlePayPress}
        disabled={loading}
        className="w-full py-4 bg-[#b8892a] hover:bg-[#d4a84b] text-[#1a1209] text-xs font-bold uppercase tracking-[0.18em] transition duration-200 rounded-xs cursor-pointer text-center flex items-center justify-center gap-2 select-none shadow-xs font-sans active:scale-98 disabled:opacity-50"
        id="trigger-order-pay-btn"
      >
        <CreditCard className="w-4 h-4 text-[#1a1209]" />
        {loading ? "Authenticating Gateway..." : `Place Order • ₹${amount.toLocaleString("en-IN")}`}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500 font-sans font-medium tracking-wide">
        <span className="text-[#b8892a] text-xs">✦</span>
        <span>Secure Transaction · PCI-DSS Compliant 256-bit AES protection gateway</span>
      </div>

      {/* RAZORPAY CUSTOM EMBEDDED HIGH-FIDELITY SIMULATION LIGHTBOX */}
      {showSimulatedCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#1a1209]/80 backdrop-blur-sm" onClick={() => setShowSimulatedCheckout(false)} />
          
          <div className="relative w-full max-w-md bg-[#faf7f2] text-[#1a1209] rounded-xs border border-[#b8892a]/30 overflow-hidden shadow-2xl animate-fade-in-up duration-300 font-sans" id="razorpay-lightbox-simulator">
            
            {/* Lightbox Header */}
            <div className="bg-[#1a1209] px-6 py-4 border-b border-[#b8892a]/15 flex justify-between items-center text-left">
              <div>
                <p className="text-[9px] tracking-[0.25em] text-[#d4a84b] uppercase font-bold">Secure Integrated Checkout</p>
                <h4 className="text-sm font-serif font-light text-[#faf7f2]">Kiara Jewels Payment Gateway</h4>
              </div>
              <span className="text-[10px] bg-[#d4a84b]/10 text-[#d4a84b] border border-[#d4a84b]/20 px-2 py-0.5 rounded uppercase font-bold tracking-wider">MOCK TEST</span>
            </div>

            {/* Price section and client metadata */}
            <div className="p-6 space-y-4 text-left">
              <div className="flex justify-between items-baseline border-b border-stone-200/50 pb-3">
                <span className="text-xs text-stone-500">Recipient Patron:</span>
                <span className="text-xs font-medium text-stone-800">{customerData.name || "Patron of Kiara"}</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-stone-200/50 pb-3">
                <span className="text-xs text-stone-500">Total Payable Amount:</span>
                <span className="text-base font-serif text-[#b8892a] font-bold">₹{amount.toLocaleString("en-IN")}</span>
              </div>

              {/* Secure Method Selector */}
              <div className="grid grid-cols-3 gap-1.5 pb-1">
                <button
                  type="button"
                  onClick={() => setSimulatedMethod("upi")}
                  className={`py-2 text-center text-[10px] tracking-wider transition uppercase font-bold border cursor-pointer ${simulatedMethod === "upi" ? "bg-[#1a1209] text-[#d4a84b] border-[#1a1209]" : "bg-stone-50 border-stone-200 text-stone-500 hover:text-[#1a1209]"}`}
                >
                  BHIM UPI
                </button>
                <button
                  type="button"
                  onClick={() => setSimulatedMethod("card")}
                  className={`py-2 text-center text-[10px] tracking-wider transition uppercase font-bold border cursor-pointer ${simulatedMethod === "card" ? "bg-[#1a1209] text-[#d4a84b] border-[#1a1209]" : "bg-stone-50 border-stone-200 text-stone-500 hover:text-[#1a1209]"}`}
                >
                  Cards (Debit/CC)
                </button>
                <button
                  type="button"
                  onClick={() => setSimulatedMethod("netbanking")}
                  className={`py-2 text-center text-[10px] tracking-wider transition uppercase font-bold border cursor-pointer ${simulatedMethod === "netbanking" ? "bg-[#1a1209] text-[#d4a84b] border-[#1a1209]" : "bg-stone-50 border-stone-200 text-stone-500 hover:text-[#1a1209]"}`}
                >
                  EMI Network
                </button>
              </div>

              {/* Dynamic Inputs Matching Method */}
              <div className="bg-stone-50 p-4 border border-stone-200 min-h-[140px] flex flex-col justify-center space-y-3">
                
                {simulatedMethod === "upi" && (
                  <div className="space-y-2">
                    <label htmlFor="upi-address-input" className="text-[9px] text-[#8a7a5a] uppercase tracking-widest block font-bold">Virtual Address (VPA)</label>
                    <input
                      type="text"
                      id="upi-address-input"
                      className="w-full bg-white border border-stone-200 px-3 py-2 text-xs text-[#1a1209] placeholder-stone-300 focus:outline-none focus:border-[#b8892a]"
                      placeholder="e.g. priya@okaxis"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                    <p className="text-[9px] text-stone-400 text-right">Supports PhonePe, GPay, Paytm, BHIM UPI</p>
                  </div>
                )}

                {simulatedMethod === "card" && (
                  <div className="space-y-2 text-left">
                    <div className="space-y-1 text-left">
                      <label htmlFor="cc-number" className="text-[9px] text-[#8a7a5a] uppercase tracking-widest block font-bold">Number</label>
                      <input
                        type="text"
                        id="cc-number"
                        className="w-full bg-white border border-stone-200 px-3 py-2 text-xs text-[#1a1209] placeholder-stone-300 focus:outline-none focus:border-[#b8892a]"
                        placeholder="4532 9012 3748 5932"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-left">
                      <div className="space-y-1">
                        <label htmlFor="cc-expiry" className="text-[9px] text-[#8a7a5a] uppercase tracking-widest block font-bold">Expiry</label>
                        <input
                          type="text"
                          id="cc-expiry"
                          className="w-full bg-white border border-stone-200 px-3 py-2 text-xs text-[#1a1209] placeholder-stone-300 focus:outline-none"
                          placeholder="MM / YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="cc-cvv" className="text-[9px] text-[#8a7a5a] uppercase tracking-widest block font-bold">CVV Code</label>
                        <input
                          type="password"
                          id="cc-cvv"
                          className="w-full bg-white border border-stone-200 px-3 py-2 text-xs text-[#1a1209] placeholder-stone-300 focus:outline-none"
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {simulatedMethod === "netbanking" && (
                  <div className="space-y-1.5 text-xs text-stone-600">
                    <p className="text-[#b8892a] font-serif font-semibold">Low-Interest EMIs</p>
                    <p className="text-[11px] font-sans text-stone-500 leading-relaxed">Secure instant split interest lines with Axis Bank, HDFC, ICICI, or SBI Elite schemes. Starts at 12% p.a.</p>
                    <p className="text-stone-700 font-bold">Estimated EMI: ₹{(amount / 12).toLocaleString("en-IN")}/mo for 12 months</p>
                  </div>
                )}

              </div>

              {/* Warning reminder */}
              <div className="flex gap-2 p-3 bg-amber-50 rounded border border-amber-200 text-[10px] text-amber-800">
                <AlertCircle className="w-4 h-4 text-[#b8892a] shrink-0 mt-0.5" />
                <p className="leading-relaxed">This is a sandbox checkout simulator. Submitting completes your local order successfully without taking real payment.</p>
              </div>

              {/* Bottom actionable execute submit */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSimulatedCheckout(false)}
                  className="flex-1 py-3 text-center border border-stone-300 text-xs text-stone-600 hover:text-stone-900 rounded-2xs transition uppercase tracking-wider bg-transparent cursor-pointer font-bold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteSimulatedPayment}
                  disabled={loading}
                  className="flex-1 py-3 text-center bg-[#1a1209] text-[#d4a84b] hover:bg-black font-bold text-xs uppercase tracking-wider rounded-2xs transition cursor-pointer"
                >
                  {loading ? "Processing..." : "Verify & Pay"}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
