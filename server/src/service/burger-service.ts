import { IBurger } from "../model";
import * as BurgerDAO from "../dao/burger";

export async function getAllBurgers(): Promise<IBurger[]> {
  const burgers = await BurgerDAO.listAllBurgers();
  return burgers;
}

export async function getBurgerById(id: Number): Promise<[]> {
  return [];
}

export async function getBurgersByIds(ids: Number[]): Promise<[]> {
  return [];
}

export async function createBurgerWithIngredients(name: string, ingredients: string[]): Promise<[]> {
  return [];
}
