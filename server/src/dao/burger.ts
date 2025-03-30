import { IBurger } from "../model";
import { connection } from "../utils";

export async function getBurgerById(id: number): Promise<IBurger> {
  const [rows] = await connection.query("SELECT * FROM burgers");
  console.log(rows[0]);
  return rows[0];
  // make database call to get a burger by id
  return {
    id,
    name: "Deluxe Burger",
    category: "classic",
    price: 10,
  };
}

export async function getBurgersByIds(ids: number[]): Promise<IBurger[]> {
  // make a database call to get burgers by ids
  return [];
}

export async function listAllBurgers(): Promise<IBurger[]> {
  // make a database call to get all burgers
  return [];
}

export async function saveBurger(burger: IBurger): Promise<void> {
  // make a database call to save a burger
}
