import { IIngredient } from "../model";
import * as IngredientDAO from "../dao/ingredient";

export async function getAllIngredients(): Promise<IIngredient[]> {
  const ingredients = await IngredientDAO.listAllIngredients();
  return ingredients;
}

export async function getIngredientById(id: number): Promise<IIngredient> {
  const ingredient = await IngredientDAO.getIngredientById(id);
  return ingredient;
}

export async function getIngredientsByIds(ids: number[]): Promise<IIngredient[]> {
  const ingredients = await IngredientDAO.getIngredientsByIds(ids);
  return ingredients;
}

export async function createIngredient(name: string, price: number): Promise<string[]> {
  const [ingredientId] = await IngredientDAO.saveNewIngredient(name, price);

  return ["Success"];
}