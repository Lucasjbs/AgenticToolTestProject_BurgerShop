export const allowedCategories = [
  "classics",
  "specials",
  "alternatives",
  "sides",
  "kids",
  "drinks",
] as const;

export type Category = typeof allowedCategories[number];

export interface IBurger {
  id: number;
  name: string;
  price: number;
  category: "classics" | "specials" | "alternatives" | "sides" | "kids" | "drinks" | "empty";
  description: string;
  image_url: string;
  ingredients: number[];
}
