import { Request, Response, NextFunction } from "express";

export function isValidToken(req: Request, res: Response, next: NextFunction): void {
  const user_token = req.headers["user_token"];
  if (!user_token || typeof user_token !== "string") {
    res.status(400).json({ message: "Invalid payload." });
    return;
  }
  
  next();
}

export function isValidCheckoutParams(req: Request, res: Response, next: NextFunction): void {
  const user_token = req.headers["user_token"];
  const { user_name, checkout_data } = req.body;

  if (!user_token || typeof user_token !== "string" || !user_name || !checkout_data || !Array.isArray(checkout_data)) {
    res.status(400).json({ message: "Invalid payload." });
    return;
  }
  
  next();
}