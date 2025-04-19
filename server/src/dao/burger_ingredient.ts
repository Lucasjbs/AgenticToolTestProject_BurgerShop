import { connection } from "../utils";

export async function saveBurgersStandardIngredients(burger_id: number, ingredient_ids: number[]): Promise<any[]> {
  const values = ingredient_ids.map((ingredient_id) => [burger_id, ingredient_id]);

  const result = await connection.query(
    "INSERT INTO burger_ingredients (burger_id, ingredient_id) VALUES ?",
    [values]
  );

  return [];
}
