export interface IBurger {
  id: number;
  name: string;
  category: "classic" | "premium" | "vegan";
  price: number;
}
