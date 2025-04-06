import { IBurger } from "../model";
import { connection } from "../utils";
import { RowDataPacket } from "mysql2";

type BurgerRow = IBurger & RowDataPacket;
type BurgerRowList = IBurger[] & RowDataPacket;

// make database call to get a burger by id
export async function getBurgerById(id: number): Promise<IBurger> {
  const [rows] = await connection.query<BurgerRow[]>("SELECT * FROM burgers WHERE id = ?", [id]);
  console.log(rows[0]);
  return rows[0];
  return {
    id,
    name: "Deluxe Burger",
    category: "classic",
    price: 10,
  };
}

// make database call to get a list of burgers by a list of ids
export async function getBurgersByIds(ids: number[]): Promise<IBurger[]> {
  if (ids.length === 0) return [];

  const placeholders = ids.map(() => '?').join(', ');
  const [rows] = await connection.query<BurgerRowList[]>(`SELECT * FROM burgers WHERE id IN (${placeholders})`, ids);
  console.log(rows[0]);
  return rows[0];
  return [
    {
      id: ids[0],
      name: "Deluxe Burger",
      category: "classic",
      price: 10,
    },
    {
      id: ids[1],
      name: "Classic Cheeseburger",
      category: "classic",
      price: 9.99,
    }
  ];
}

// make a database call to get all burgers
export async function listAllBurgers(): Promise<IBurger[]> {
  const [rows] = await connection.query<BurgerRowList[]>("SELECT * FROM burgers");
  console.log(rows[0]);
  return rows[0];
  return [
    {
      id: 1,
      name: "Deluxe Burger",
      category: "classic",
      price: 10,
    },
    {
      id: 2,
      name: "Classic Cheeseburger",
      category: "classic",
      price: 9.99,
    }
  ];
}

// make a database call to save a burger
export async function saveBurger(burger: IBurger): Promise<void> {
  const status = await connection.query(
    "INSERT INTO burgers (name, category, price) VALUES (?, ?, ?)",
    [burger.name, burger.category, burger.price]
  );
  console.log("Success");
}