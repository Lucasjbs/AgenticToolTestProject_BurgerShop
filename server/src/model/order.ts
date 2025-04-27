
export interface IOrder {
  id: number;
  user_token: string;
  subtotal: number;
  tax: number;
  total: number;
  created_at: string;
  line_items: IOrderLineItem[];
}

export interface IOrderLineItem {
  burger_id: number;
  ingredient_list: number[];
}
