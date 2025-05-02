import { RowDataPacket } from "mysql2";

export interface IIngredient {
  id: number;
  name: string;
  price: number;
}

export interface IStandardIngredients {
  burger_id: number;
  ingredient_ids: number[];
}

export interface ILineItemIngredient extends RowDataPacket {
  id: number;
  line_item_id: number;
  ingredient_id: number;
}