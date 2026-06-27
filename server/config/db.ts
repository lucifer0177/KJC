import { checkSupabaseConnection, getDbStatus } from "./supabase.js";

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    console.log("Using existing database connection");
    return true;
  }

  const status = getDbStatus();

  if (!status.connected) {
    console.warn("⚠️ SUPABASE credentials not configured.");
    console.warn("📁 App is running in 'Memory-Database Simulation Mode' for the preview.");
    return false;
  }

  try {
    isConnected = await checkSupabaseConnection();
    if (isConnected) {
      console.log("🚀 Database connected to Supabase");
      return true;
    } else {
      console.warn("⚠️ Supabase connection failed.");
      console.warn("📁 Falling back to 'Memory-Database Simulation Mode'.");
      return false;
    }
  } catch (err: any) {
    console.warn("⚠️ Database connection error:", err.message);
    console.warn("📁 Falling back to 'Memory-Database Simulation Mode'.");
    return false;
  }
}

export function getIsConnected() {
  return isConnected;
}