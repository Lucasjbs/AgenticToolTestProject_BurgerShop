
export interface IOrder {
  id: number;
  user_token: string;
  user_name: string;
  subtotal: number;
  tax: number;
  total: number;
  created_at: string;
  line_items: IOrderLineItem[];
}

export interface IOrderLineItem {
  id: number
  burger_id: number;
  ingredient_list: number[];
}


// ICheckoutOrder

// ICheckoutLineItem