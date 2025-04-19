import { Router } from "express";
import {
  getAllBurgers,
  getBurgerById,
  getBurgersByIds,
  createBurger,
} from "../controller/burger-controller";
import { isAdmin } from "../middleware/admin-auth";
import { validateCreateBurger } from "../middleware/burger-validations";

const router = Router();

router.get("/", getAllBurgers);
router.get("/:id", getBurgerById);
router.post("/by-ids", getBurgersByIds);
router.post("/create-burger", isAdmin, validateCreateBurger, createBurger);

export default router;