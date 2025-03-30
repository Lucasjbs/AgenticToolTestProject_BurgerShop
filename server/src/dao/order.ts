import { IOrder } from "../model";

export async function getOrderById(id: number): Promise<IOrder> {
  // make a database call to get an order by id
  return {
    lineItems: [],
    breakdown: {
      subtotal: 0,
      tax: 0,
      total: 0,
    },
  };
}

export async function saveOrder(order: IOrder): Promise<void> {
  // make a database call to save an order
}
