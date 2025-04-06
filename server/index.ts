import { getAllBurgers } from './database.js'
import express from 'express'
import cors from 'cors'
const app = express()
const PORT = 8080;

app.use(cors());

app.get("/api/home", (req, res) => {
  res.json({ description: "Dummy route", data: ["Cow", "Sheep", "Chicken"] });
});

app.get("/api/menu", async (req, res) => {
  const burgers = await getAllBurgers()
  console.log(burgers)
  res.json({ description: "Return list of all burgers", data: burgers });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});