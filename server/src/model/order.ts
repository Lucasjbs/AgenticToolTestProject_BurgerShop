import { IBurger } from "./burger";
import { IIngredient } from "./ingredient";

export interface IOrder {
  lineItems: IOrderLineItem[];
  breakdown: IOrderBreakdown;
}

export interface IOrderLineItem {
  burger: IBurger;
  ingredients: IIngredient[];
}

export interface IOrderBreakdown {
  subtotal: number;
  tax: number;
  total: number;
}
