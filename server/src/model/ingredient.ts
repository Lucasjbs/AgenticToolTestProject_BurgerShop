export interface IIngredient {
  id: number;
  name: string;
  price: number;
}

export interface IStandardIngredients {
  burger_id: number;
  ingredient_ids: number[];
}
