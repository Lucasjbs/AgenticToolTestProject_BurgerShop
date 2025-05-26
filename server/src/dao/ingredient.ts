import { IIngredient } from "../model";
import { connection } from "../utils";
import { RowDataPacket } from "mysql2";

type IIngredientRow = IIngredient & RowDataPacket;

export async function listAllIngredients(): Promise<IIngredient[]> {
  const [rows] = await connection.query<IIngredientRow[]>("SELECT * FROM ingredients");
  return rows;
}

export async function getIngredientById(id: number): Promise<IIngredient> {
  const [rows] = await connection.query<IIngredientRow[]>("SELECT * FROM ingredients WHERE id = ?", [id]);
  return rows[0];
}

export async function getIngredientsByIds(ids: number[]): Promise<IIngredient[]> {
  if (ids.length === 0) return [];

  const placeholders = ids.map(() => '?').join(', ');
  const [rows] = await connection.query<IIngredientRow[]>(`SELECT * FROM ingredients WHERE id IN (${placeholders})`, ids);
  return rows;
}

export async function saveNewIngredient(name: string, price: number): Promise<any[]> {
  const [result]: any = await connection.query(
    "INSERT INTO ingredients (name, price) VALUES (?, ?)",
    [name, price]
  );

  return [result.insertId];
}

async function deleteIngredient(id: number): Promise<any[]> {
  const [result]: any = await connection.query(
    "DELETE FROM ingredients WHERE id = ?", [id]);

  return [result.insertId];
}

export async function getAllIngredientsIds(): Promise<IIngredient[]> {
  const [rows] = await connection.query<IIngredientRow[]>("SELECT id FROM ingredients");
  return rows;
}