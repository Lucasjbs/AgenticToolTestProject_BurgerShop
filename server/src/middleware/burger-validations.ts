import { Request, Response, NextFunction } from "express";
import { allowedCategories } from "../model";

export function validateCreateBurger (req: Request, res: Response, next: NextFunction): void {
    const { name, price, category, description, image_url, ingredients } = req.body;
  
    if (!name || !price || !category || !description || !image_url || !ingredients) {
      res.status(400).json({ message: "Missing required fields." });
      return;
    }
  
    if (!allowedCategories.includes(category)) {
      res.status(400).json({ message: `Invalid category: ${category}` });
      return;
    }
    
    if (isNaN(parseFloat(price))) {
      res.status(400).json({ message: "Price must be a number." });
      return;
    }
    
    if (!Array.isArray(ingredients) || ingredients.some(i => isNaN(Number(i)))) {
      res.status(400).json({ message: "Ingredients must be an array of numbers." });
      return;
    }
  
    next();
  }