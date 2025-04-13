import * as burgerDAO from "../dao/burger";
import * as ingredientDAO from "../dao/ingredient";
import * as orderDAO from "../dao/order";
import { IOrder, IOrderBreakdown, IOrderLineItem } from "../model";

interface ICheckoutArgs {
  lineItems: {
    burgerId: number;
    ingredientIds: number[];
  }[];
}

export async function checkout(args: ICheckoutArgs): Promise<IOrder> {
  const { lineItems } = args;

  const lineItemsResult: IOrderLineItem[] = [];
  let subtotal = 0;

  for (const lineItem of args.lineItems) {
    const { burgerId, ingredientIds } = lineItem;
    const burger = await burgerDAO.getBurgerById(burgerId);
    const ingredients = await ingredientDAO.getIngredientsByIds(ingredientIds);
  }
  
  // Delete this later:
  const lineItemPlaceholder: IOrderLineItem[] = [];
  const breakdownPlaceholder: IOrderBreakdown[] = [{subtotal: 0, tax: 0, total: 0}];
  const order: IOrder = {
    lineItems: lineItemPlaceholder,
    breakdown: breakdownPlaceholder[0]
  };

  // write all the logic to construct IOrder
  orderDAO.saveOrder(order);
  return order;
}
