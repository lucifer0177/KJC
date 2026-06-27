import twilio from "twilio";

let twilioClientInstance: any = null;

function getCleanEnv(name: string, fallback = ""): string {
  const val = process.env[name];
  if (!val) return fallback;
  
  // Clean off quotes and trim whitespace
  const cleaned = val.replace(/^["']|["']$/g, "").trim();
  
  // If the variable is empty, represents a placeholder, or literal "undefined"/"null" string, use fallback
  if (!cleaned || cleaned === "undefined" || cleaned === "null" || cleaned.startsWith("MY_") || cleaned.startsWith("YOUR_")) {
    return fallback;
  }
  
  // Validate Twilio Account SID format
  if (name === "TWILIO_ACCOUNT_SID" && !cleaned.startsWith("AC")) {
    console.warn(`[TWILIO] Invalid TWILIO_ACCOUNT_SID format in environment: "${cleaned}". Falling back to default.`);
    return fallback;
  }
  
  // Validate Twilio Verify Service SID format
  if (name === "TWILIO_VERIFY_SERVICE_SID" && !cleaned.startsWith("VA")) {
    console.warn(`[TWILIO] Invalid TWILIO_VERIFY_SERVICE_SID format in environment: "${cleaned}". Falling back to default.`);
    return fallback;
  }
  
  return cleaned;
}

function getTwilioClient() {
  if (!twilioClientInstance) {
    const accountSid = getCleanEnv("TWILIO_ACCOUNT_SID");
    const authToken = getCleanEnv("TWILIO_AUTH_TOKEN");
    
    if (!accountSid || !authToken) {
      throw new Error("Missing Twilio credentials (TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN)");
    }
    
    const twilioFactory = (twilio as any).default || twilio;
    twilioClientInstance = twilioFactory(accountSid, authToken);
  }
  return twilioClientInstance;
}

export function isTwilioVerifyEnabled(): boolean {
  const accountSid = getCleanEnv("TWILIO_ACCOUNT_SID");
  const authToken = getCleanEnv("TWILIO_AUTH_TOKEN");
  const verifyServiceSid = getCleanEnv("TWILIO_VERIFY_SERVICE_SID");
  
  return !!(accountSid && authToken && verifyServiceSid);
}

export function formatToE164(phone: string): string {
  // Remove all non-numeric characters except leading +
  let cleaned = phone.replace(/[^\d+]/g, "");

  // If it starts with +0, remove the +0 because +0 is not a valid country code
  if (cleaned.startsWith("+0")) {
    cleaned = cleaned.substring(2);
  }

  // Remove leading zeros if not preceded by a +
  if (!cleaned.startsWith("+")) {
    cleaned = cleaned.replace(/^0+/, "");
  }

  // If it doesn't start with +:
  if (!cleaned.startsWith("+")) {
    if (cleaned.length === 10) {
      // 10 digits -> Indian mobile format, add +91
      cleaned = "+91" + cleaned;
    } else if (cleaned.length === 12 && cleaned.startsWith("91")) {
      // 12 digits starting with 91 -> Indian mobile format with country code, add +
      cleaned = "+" + cleaned;
    } else {
      // default fallback
      cleaned = "+" + cleaned;
    }
  }
  return cleaned;
}

export async function sendTwilioVerifyOtp(mobile: string): Promise<boolean> {
  try {
    const client = getTwilioClient();
    const verifyServiceSid = getCleanEnv("TWILIO_VERIFY_SERVICE_SID");
    const formattedMobile = formatToE164(mobile);
    
    console.log(`[TWILIO VERIFY] Sending verification to: ${formattedMobile} via service: ${verifyServiceSid}`);
    
    const verification = await client.verify.v2.services(verifyServiceSid)
      .verifications
      .create({ to: formattedMobile, channel: "sms" });
      
    console.log(`✅ [TWILIO VERIFY] SMS OTP sent successfully. SID: ${verification.sid}`);
    return true;
  } catch (err: any) {
    console.warn("⚠️ [TWILIO VERIFY API WARNING] Failed to send verification:", err.message);
    return false;
  }
}

export async function checkTwilioVerifyOtp(mobile: string, code: string): Promise<boolean> {
  try {
    const client = getTwilioClient();
    const verifyServiceSid = getCleanEnv("TWILIO_VERIFY_SERVICE_SID");
    const formattedMobile = formatToE164(mobile);
    
    console.log(`[TWILIO VERIFY] Checking code for: ${formattedMobile}`);
    
    const check = await client.verify.v2.services(verifyServiceSid)
      .verificationChecks
      .create({ to: formattedMobile, code: code });
      
    console.log(`✅ [TWILIO VERIFY] Verification check status: ${check.status}`);
    return check.status === "approved";
  } catch (err: any) {
    console.warn("⚠️ [TWILIO VERIFY API WARNING] Failed to check verification:", err.message);
    return false;
  }
}

export async function sendOtpSms(mobile: string, messageOrOtp: string): Promise<boolean> {
  const formattedMobile = formatToE164(mobile);
  const isProduction = process.env.NODE_ENV === "production";
  const displayMsg = isProduction 
    ? messageOrOtp.replace(/\b\d{6}\b/g, "••• •••") 
    : messageOrOtp;
  
  const logsMessage = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📟 [TWILIO SMS OUTBOUND GATEWAY]
To: ${formattedMobile}
Message: ${displayMsg}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `;
  console.log(logsMessage);

  try {
    const accountSid = getCleanEnv("TWILIO_ACCOUNT_SID");
    const authToken = getCleanEnv("TWILIO_AUTH_TOKEN");
    const twilioPhone = getCleanEnv("TWILIO_PHONE", "");

    if (accountSid && authToken && twilioPhone) {
      const client = getTwilioClient();
      const msg = await client.messages.create({
        body: messageOrOtp,
        from: twilioPhone,
        to: formattedMobile
      });
      console.log(`✅ [TWILIO SMS] Message dispatched successfully. SID: ${msg.sid}`);
      return true;
    }
  } catch (err: any) {
    console.warn("⚠️ [TWILIO SMS API WARNING] Failed to dispatch real Twilio SMS:", err.message);
  }

  // Safe fallback for mockup/preview environment
  return true;
}
