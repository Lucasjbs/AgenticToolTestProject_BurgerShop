import { IBurger } from "../model";
import { connection } from "../utils";
import { RowDataPacket } from "mysql2";

type BurgerRow = IBurger & RowDataPacket;

export async function listAllBurgers(): Promise<IBurger[]> {
  const [rows] = await connection.query<BurgerRow[]>("SELECT * FROM burgers");
  return rows;
}

export async function getBurgerById(id: number): Promise<IBurger> {
  const [rows] = await connection.query<BurgerRow[]>("SELECT * FROM burgers WHERE id = ?", [id]);
  return rows[0];
}

export async function getBurgersByIds(ids: number[]): Promise<IBurger[]> {
  if (ids.length === 0) return [];

  const burgers: IBurger[] = [];
  for (const id of ids) {
    const [rows] = await connection.query<BurgerRow[]>('SELECT * FROM burgers WHERE id = ?', [id]);
    if (rows.length > 0) burgers.push(rows[0]);
  }
  
  return burgers;
}

export async function saveNewBurger(burger: IBurger): Promise<any[]> {
  const [result]: any = await connection.query(
    "INSERT INTO burgers (name, price, category, description, image_url) VALUES (?, ?, ?, ?, ?)",
    [burger.name, burger.price, burger.category, burger.description, burger.image_url]
  );

  return [result.insertId];
}

async function deleteBurger(id: number): Promise<any[]> {
  const [result]: any = await connection.query(
    "DELETE FROM burgers WHERE id = ?", [id]);

  return [result.insertId];
}

export async function getAllBurgersIds(): Promise<IBurger[]> {
  const [rows] = await connection.query<BurgerRow[]>("SELECT id FROM burgers");
  return rows;
}