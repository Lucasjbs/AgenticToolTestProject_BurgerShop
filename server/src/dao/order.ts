import { RowDataPacket } from "mysql2";
import { connection } from "../utils";
import { IOrder } from "../model";

type IOrderRow = IOrder & RowDataPacket;

export async function getOrderById(id: number): Promise<IOrder> {
  // make a database call to get an order by id
  
  return {
    id: 1,
    user_token: "",
    user_name: "",
    subtotal: 1,
    tax: 1,
    total: 1,
    created_at: "",
    line_items: []
  };
}

export async function getOrderByToken(token: string): Promise<IOrder> {
  const [rows] = await connection.query<IOrderRow[]>("SELECT * FROM orders WHERE user_token = ?", [token]);
  return rows[0];
}

export async function saveOrder(
  user_token: string, 
  user_name: string, 
  subtotal: number, 
  tax: number, 
  total: number
): Promise<number> {
  const [result] = await connection.query<RowDataPacket[]>(
    "INSERT INTO orders (user_token, user_name, subtotal, tax, total) VALUES (?, ?, ?, ?, ?)",
    [user_token, user_name, subtotal, tax, total]
  );
  
  return (result as any).insertId as number;
}

export async function deleteOrderByToken(token: string): Promise<RowDataPacket[]> {
  const [result] = await connection.query<RowDataPacket[]>("DELETE FROM orders WHERE user_token = ?", [token]);
  return result;
}
