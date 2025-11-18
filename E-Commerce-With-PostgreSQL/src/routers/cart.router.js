import { Router } from "express";
import {
  getAllCartItems,
  addToCart,
  removeFromCart,
  updateCart,
} from "../controllers/cart.controller.js";
import {
  addToCartSchema,
  updateCartSchema,
} from "../validators/cart.validator.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import roleGuard from "../middlewares/roleGuard.middleware.js";

const router = Router();
router
  .route("/")
  .get(verifyUserLogin, getAllCartItems)
  .post(
    validate(addToCartSchema),
    verifyUserLogin,
    roleGuard(["customer"]),
    addToCart
  );

router
  .route("/:itemId")
  .delete(verifyUserLogin, roleGuard(["customer"]), removeFromCart)
  .patch(
    validate(updateCartSchema),
    verifyUserLogin,
    roleGuard(["customer"]),
    updateCart
  );

export default router;
