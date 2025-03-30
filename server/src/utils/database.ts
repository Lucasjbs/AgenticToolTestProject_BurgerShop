import { createPool, Pool } from "mysql2/promise";

const connection: Pool = createPool({
  host: "127.0.0.1",
  user: "root",
  password: "admin",
  database: "burger_shop",
  port: 3306,
});

export async function getAllBurgers() {
  const [rows] = await connection.query("SELECT * FROM burgers");
  console.log(rows[0]);
  return rows[0];
}
