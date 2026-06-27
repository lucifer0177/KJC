import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error("🔥 Server Error Caught:", err);
  
  const status = err.status || err.statusCode || 500;
  const message = err.message || "A luxurious system error occurred. Our engineers are investigating.";
  
  res.status(status).json({
    error: message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
}
