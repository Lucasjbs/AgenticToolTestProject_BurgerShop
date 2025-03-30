import { IIngredient } from "../model";

export async function getIngredientById(id: number): Promise<IIngredient> {
  // make a database call to get an ingredient by id
  return {
    id,
    name: "Cheese",
    price: 1,
  };
}

export async function getIngredientsByIds(
  ids: number[]
): Promise<IIngredient[]> {
  // make a database call to get ingredients by ids
  return [];
}

export async function listAllIngredients(): Promise<IIngredient[]> {
  // make a database call to get all ingredients
  return [];
}

export async function saveIngredient(ingredient: IIngredient): Promise<void> {
  // make a database call to save an ingredient
}
