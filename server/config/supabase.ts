import { createClient, SupabaseClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const rawUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "";
const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || "";

let cachedSupabase: SupabaseClient | null = null;
let cachedSupabaseAdmin: SupabaseClient | null = null;

// Helper to safely initialize and get the public client
function getSupabase(): SupabaseClient {
  if (!cachedSupabase) {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("SUPABASE_URL or SUPABASE_ANON_KEY is not defined. Please configure them in your settings.");
    }
    cachedSupabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedSupabase;
}

// Helper to safely initialize and get the admin client
function getSupabaseAdmin(): SupabaseClient {
  if (!cachedSupabaseAdmin) {
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not defined. Please configure them in your settings.");
    }
    cachedSupabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return cachedSupabaseAdmin;
}

// Public client Proxy for frontend (uses anon key)
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(target, prop, receiver) {
    const client = getSupabase();
    const val = Reflect.get(client, prop, receiver);
    if (typeof val === "function") {
      return val.bind(client);
    }
    return val;
  },
  set(target, prop, value, receiver) {
    const client = getSupabase();
    return Reflect.set(client, prop, value, receiver);
  }
});

// Admin client Proxy for backend operations (uses service role key)
export const supabaseAdmin: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(target, prop, receiver) {
    const client = getSupabaseAdmin();
    const val = Reflect.get(client, prop, receiver);
    if (typeof val === "function") {
      return val.bind(client);
    }
    return val;
  },
  set(target, prop, value, receiver) {
    const client = getSupabaseAdmin();
    return Reflect.set(client, prop, value, receiver);
  }
});

// Check if Supabase is connected
export async function checkSupabaseConnection(): Promise<boolean> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return false;
  }
  try {
    const { error } = await supabase.from("products").select("id").limit(1);
    if (error) {
      console.warn("⚠️ Supabase connection error:", error.message);
      return false;
    }
    console.log("🚀 SUPABASE CONNECTED");
    return true;
  } catch (err: any) {
    console.warn("⚠️ Supabase connection failed:", err.message);
    return false;
  }
}

// Helper to get database status
export function getDbStatus(): { connected: boolean; provider: string } {
  return {
    connected: !!supabaseUrl && !!supabaseAnonKey,
    provider: "Supabase",
  };
}