import { createPool, Pool } from "mysql2/promise";

export const connection: Pool = createPool({
  host: "127.0.0.1",
  user: "root",
  password: "admin",
  database: "burger_shop",
  port: 3306,
});
