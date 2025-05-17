import { IBurger } from "../model";
import { getIngredientsByIds } from "./ingredient-service";
import * as BurgerDAO from "../dao/burger";
import * as BurgerIngredientDAO from "../dao/burger_ingredient";

async function addIngredientsToBurger(burgers: IBurger[]): Promise<IBurger[]> {
  const burgerIds = [...new Set(burgers.map(item => item.id))];
  const ingredientLinks = await BurgerIngredientDAO.getStandardIngredientsByBurgerIds(burgerIds)

  const updatedBurgers = burgers.map(burger => {
    const burgerIngredientIds = ingredientLinks
      .filter(link => link.burger_id === burger.id)
      .map(link => link.ingredient_id);

    return {
      ...burger,
      ingredients: burgerIngredientIds
    };
  });

  return updatedBurgers;
}

export async function getAllBurgers(): Promise<IBurger[]> {
  const burgers = await BurgerDAO.listAllBurgers();
  const burgersWithIngredients = await addIngredientsToBurger(burgers)
  return burgersWithIngredients;
}

export async function getBurgerById(id: number): Promise<IBurger> {
  const burger = await BurgerDAO.getBurgerById(id);
  const burgersWithIngredients = await addIngredientsToBurger([burger])
  return burgersWithIngredients[0];
}

export async function getBurgersByIds(ids: number[]): Promise<IBurger[]> {
  const burgers = await BurgerDAO.getBurgersByIds(ids);
  const burgersWithIngredients = await addIngredientsToBurger(burgers)
  return burgersWithIngredients;
}

export async function createBurger(newBurger: IBurger): Promise<string[]> {
  const ingredientsExist = newBurger.ingredients && newBurger.ingredients.length > 0;
  let foundIds: number[] = []
  if(ingredientsExist){
    const ingredients = await getIngredientsByIds(newBurger.ingredients);
    foundIds = ingredients.map(ingredient => ingredient.id);
    const missingIds = newBurger.ingredients.filter(id => !foundIds.includes(id));
    
    if (missingIds.length > 0) {
      return [`Ingredients not available: ${missingIds.join(", ")}`];
    }
  }
  // For future reference, I should have build beginTransaction here.
  const [burgerId] = await BurgerDAO.saveNewBurger(newBurger);
  const parsedBurgerId: number = parseInt(burgerId);
  
  if(ingredientsExist){
    await BurgerIngredientDAO.saveBurgersStandardIngredients(parsedBurgerId, foundIds);
  }

  return ["Success"];
}
