import { getBurgerById, listAllBurgers } from './dao/burger'
import express from 'express'
import cors from 'cors'
const app = express()
const PORT = 8080;

app.use(cors());

app.get("/api/home", (req, res) => {
  res.json({ description: "Dummy route", data: ["Cow", "Sheep", "Chicken"] });
});

app.get("/api/getAllBurgers", async (req, res) => {
  const burgers = await listAllBurgers()
  console.log(burgers)
  res.json({ description: "Return list of all burgers", data: burgers });
});

app.get("/api/getBurgerById/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const burgers = await getBurgerById(id)
  console.log(burgers)
  res.json({ description: "Return list of all burgers", data: burgers });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});