import { RowDataPacket } from "mysql2";
import { IStandardIngredients } from "../model";
import { connection } from "../utils";


export async function saveBurgersStandardIngredients(burger_id: number, ingredient_ids: number[]): Promise<any[]> {
  const values = ingredient_ids.map((ingredient_id) => [burger_id, ingredient_id]);

  const result = await connection.query(
    "INSERT INTO burger_ingredients (burger_id, ingredient_id) VALUES ?",
    [values]
  );

  return [];
}

export async function getStandardIngredientsByBurgerIds(burger_ids: number[]): Promise<RowDataPacket[]> {
  if (burger_ids.length === 0) return [];

  const placeholders = burger_ids.map(() => '?').join(', ');
  const [rows] = await connection.query<RowDataPacket[]>(`SELECT * FROM burger_ingredients WHERE burger_id IN (${placeholders})`, burger_ids);
  return rows;
}

