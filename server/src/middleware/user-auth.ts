import { Request, Response, NextFunction } from "express";

export function isValidUser(req: Request, res: Response, next: NextFunction): void {
  const token = req.headers["user-token"];

  if (!token) {
    res.status(403).json({ message: "Unauthorized: User credentials required." });
    return;
  }

  next();
}