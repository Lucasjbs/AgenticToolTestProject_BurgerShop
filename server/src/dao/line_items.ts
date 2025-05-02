import { RowDataPacket } from "mysql2";
import { connection } from "../utils";
import { IOrderLineItem } from "../model";

type LineItemData = IOrderLineItem & RowDataPacket;

export async function saveLineItems(order_id: number, burger_ids: number[]): Promise<number[]> {
    if (burger_ids.length === 0) return [];
    const placeholders = burger_ids.map(() => '(?, ?)').join(', ');
    const values = burger_ids.flatMap(burger_id => [order_id, burger_id]);

    const [result] = await connection.query<RowDataPacket[]>(
      `INSERT INTO line_items (order_id, burger_id) VALUES ${placeholders}`, values);
    
      const insertId = (result as any).insertId as number;
      const affectedRows = (result as any).affectedRows as number;
    
      const insertedIds = Array.from({ length: affectedRows }, (_, i) => insertId + i);
    
      return insertedIds;
  }

  export async function getLineItemsByOrder(order_id: number): Promise<IOrderLineItem[]> {
    const [rows] = await connection.query<LineItemData[]>("SELECT * FROM line_items WHERE order_id = ?", [order_id]);
    return rows;
  }