import { Router } from "express";
import { createIngredient, getIngredientById, getIngredientsByIds } from "../controller/ingredient-controller";
import { isAdmin } from "../middleware/admin-auth";

const router = Router();

router.get("/:id", getIngredientById);
router.post("/by-ids", getIngredientsByIds);
router.post("/create-ingredient", isAdmin, createIngredient);

export default router;