import { Router } from "express";
import { getUserCheckout, saveUserCheckout} from "../controller/checkout-controller";
import { isValidCheckoutParams } from "../middleware/checkout-auth";

const router = Router();

router.get("/:id", getUserCheckout);
router.post("/save-order", isValidCheckoutParams, saveUserCheckout);

export default router;