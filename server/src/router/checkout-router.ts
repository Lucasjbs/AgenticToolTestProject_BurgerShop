import { Router } from "express";
import { getCheckoutByToken, saveUserCheckout} from "../controller/checkout-controller";
import { isValidCheckoutParams, isValidToken } from "../middleware/checkout-auth";

const router = Router();

router.get("/get-by-token", isValidToken, getCheckoutByToken);
router.post("/save-order", isValidCheckoutParams, saveUserCheckout);

export default router;