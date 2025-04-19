import { IBurger } from "../model";
import { getIngredientsByIds } from "./ingredient-service";
import * as BurgerDAO from "../dao/burger";
import * as BurgerIngredientDAO from "../dao/burger_ingredient";

export async function getAllBurgers(): Promise<IBurger[]> {
  const burgers = await BurgerDAO.listAllBurgers();
  return burgers;
}

export async function getBurgerById(id: number): Promise<IBurger> {
  const burger = await BurgerDAO.getBurgerById(id);
  return burger;
}

export async function getBurgersByIds(ids: number[]): Promise<IBurger[]> {
  const burgers = await BurgerDAO.getBurgersByIds(ids);
  return burgers;
}

export async function createBurger(newBurger: IBurger): Promise<string[]> {
  const ingredients = await getIngredientsByIds(newBurger.ingredients);

  const foundIds = ingredients.map(ingredient => ingredient.id);
  const missingIds = newBurger.ingredients.filter(id => !foundIds.includes(id));

  if (missingIds.length > 0) {
    return [`Ingredients not available: ${missingIds.join(", ")}`];
  }

  // For future reference, I should have build beginTransaction here.
  const [burgerId] = await BurgerDAO.saveNewBurger(newBurger);
  const parsedBurgerId: number = parseInt(burgerId);
  await BurgerIngredientDAO.saveBurgersStandardIngredients(parsedBurgerId, foundIds);

  return ["Success"];
}
