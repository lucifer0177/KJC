import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

// Import configurations and routers
import { connectDB, getIsConnected } from "./server/config/db.js";
import { getDbStatus } from "./server/config/supabase.js";
import authRouter from "./server/routes/auth.routes.js";
import productRouter from "./server/routes/product.routes.js";
import paymentRouter from "./server/routes/payment.routes.js";
import orderRouter from "./server/routes/order.routes.js";
import trackingRouter from "./server/routes/tracking.routes.js";
import supportRouter from "./server/routes/support.routes.js";

import { errorHandler } from "./server/middleware/errorHandler.js";

// Rate limiter import removed (disabled to prevent site from being blocked)


// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Database (Supabase or fallback)
  await connectDB();

  // Cross-Origin Resource Sharing
  app.use(cors());

  // Security Headers via helmet, configured safely to allow rendering inside iframe previews
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: false,
      crossOriginResourcePolicy: false,
      frameguard: false,
    })
  );

  // Basic configuration parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

// Rate limiter disabled (removed to prevent site from being blocked)



  // Mount API Endpoints
  app.use("/api/auth", authRouter);
  app.use("/api/products", productRouter);
  app.use("/api/payment", paymentRouter);
  app.use("/api/orders", orderRouter);
  app.use("/api/tracking", trackingRouter);
  app.use("/api/support", supportRouter);

  // Health check route
  app.get("/api/health", (req, res) => {
    const dbStatus = getDbStatus();
    const isConnectedRealTime = getIsConnected();
    res.json({
      status: "healthy",
      time: new Date().toISOString(),
      database: {
        ...dbStatus,
        actuallyConnected: isConnectedRealTime,
        hasUrl: !!process.env.SUPABASE_URL,
        hasAnonKey: !!process.env.SUPABASE_ANON_KEY,
        supabaseUrlValue: process.env.SUPABASE_URL ? (process.env.SUPABASE_URL.startsWith("https://") ? "https://***.supabase.co" : "invalid-format") : "not-defined"
      }
    });
  });

  // Log runtime connectivity state immediately
  const isConnected = getIsConnected();
  console.log("============= SUPABASE CONNECTIVITY REPORT =============");
  console.log(`- Connection Status: ${isConnected ? "✅ CONNECTED TO SUPABASE" : "⚠️ LOCAL FALLBACK / MEMORY MODE"}`);
  console.log(`- SUPABASE_URL Configured: ${process.env.SUPABASE_URL ? "YES" : "NO"}`);
  console.log(`- SUPABASE_ANON_KEY Configured: ${process.env.SUPABASE_ANON_KEY ? "YES" : "NO"}`);
  console.log("========================================================");

  // Setup Vite Dev server or static Serve production compilation
  if (process.env.NODE_ENV !== "production") {
    console.log("🛠️ Starting Vite in Custom Dev Middleware Mode");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("⭐ Serving compiled production static bundle from /dist");
    const distPath = path.join(process.cwd(), "dist");

    app.use(express.static(distPath));

    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Error handlers
  app.use(errorHandler);

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Kiara Jewels CBE Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();