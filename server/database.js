import mysql from 'mysql2'

const connection = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: 'admin',
  database: 'burger_shop',
  port: 3306
}).promise()

export async function getAllBurgers() {
  const [rows] = await connection.query("SELECT * FROM burgers")
  console.log(rows[0])
  return rows[0]
}


// Look Out Later

// connection.query('SELECT 1 + 1 AS solution', (err, rows, fields) => {
//   if (err) throw err

//   console.log('The solution is: ', rows[0].solution)
// })

// connection.end()
// INSERT INTO burgers (name, price, category) VALUES (Classic Cheeseburger, 9.99, Classics);