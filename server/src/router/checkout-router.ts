import { Router } from "express";
import { getUserCheckout, saveUserCheckout} from "../controller/checkout-controller";
import { isValidUser } from "../middleware/user-auth";

const router = Router();

router.get("/:id", getUserCheckout);
router.post("/save-order", isValidUser, saveUserCheckout);

export default router;