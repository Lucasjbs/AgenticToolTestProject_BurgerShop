import { RowDataPacket } from "mysql2";
import { connection } from "../utils";
import { ILineItemIngredient } from "../model";

export async function saveLineItemIngredients(line_item_ids: number[], ingredient_ids: number[][]): Promise<void> {
  if (line_item_ids.length === 0) return;
  
  const values: any[] = [];

  // Build array of values: [lineItemId, ingredientId]
  line_item_ids.forEach((lineItemId, index) => {
    const ingredients = ingredient_ids[index];
    ingredients.forEach(ingredientId => {
      values.push([lineItemId, ingredientId]);
    });
  });

  // Build placeholders for each (line_item_id, ingredient_id)
  const placeholders = values.map(() => '(?, ?)').join(', ');

  await connection.query(
    `INSERT INTO line_item_ingredients (line_item_id, ingredient_id) VALUES ${placeholders}`,
    values.flat()
  );
}

  export async function getLineItemIngredients(line_item_ids: number[]): Promise<ILineItemIngredient[]> {
    const placeholders = line_item_ids.map(() => '?').join(', ');

    const [rows] = await connection.query<ILineItemIngredient[]>(
      `SELECT * FROM line_item_ingredients WHERE line_item_id IN (${placeholders})`, 
      line_item_ids
    );

    return rows;
  }
