import { Router } from "express";
import {
  getAllOrders,
  placeOrder,
  getUserOrder,
} from "../controllers/order.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";
import roleGuard from "../middlewares/roleGuard.middleware.js";

const router = Router();
router
  .route("/")
  .get(verifyUserLogin, roleGuard(["admin"]), getAllOrders)
  .post(verifyUserLogin, roleGuard(["customer"]), placeOrder);

router.route("/my").get(verifyUserLogin, getUserOrder);

export default router;
