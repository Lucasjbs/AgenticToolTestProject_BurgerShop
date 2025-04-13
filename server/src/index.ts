import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import burgerRouter from "./router/burger-router";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;
app.use(cors());

app.use(express.json());
app.use("/api/burgers", burgerRouter);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});