import { Router } from "express";
import {
  getAllBurgers,
  getBurgerById,
  getBurgersByIds,
  createBurgerWithIngredients,
} from "../controller/burger-controller";

const router = Router();

router.get("/", getAllBurgers);
router.get("/:id", getBurgerById);
router.post("/by-ids", getBurgersByIds);
router.post("/", createBurgerWithIngredients)

export default router;