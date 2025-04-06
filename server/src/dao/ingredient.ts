import { IIngredient } from "../model";

// make a database call to get an ingredient by id
export async function getIngredientById(id: number): Promise<IIngredient> {

  return {
    id,
    name: "Cheese",
    price: 1,
  };
}

// make a database call to get ingredients by ids
export async function getIngredientsByIds(
  ids: number[]
): Promise<IIngredient[]> {
  return [];
}

// make a database call to get all ingredients
export async function listAllIngredients(): Promise<IIngredient[]> {

  return [];
}

// make a database call to save an ingredient
export async function saveIngredient(ingredient: IIngredient): Promise<void> {
  
}
