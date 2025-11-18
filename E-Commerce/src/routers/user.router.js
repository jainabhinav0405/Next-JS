import { Router } from "express";
// import the controllers and the middlewares.
import {
  getAllUsers,
  registerUser,
  getUserById,
  deleteUser,
  updateUserData,
} from "../controllers/user.controller.js";
import {
  getAllCartItems,
  addToCart,
  removeFromCart,
} from "../controllers/cart.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";

const router = Router();
router.route("/").get(getAllUsers).post(registerUser);
router
  .route("/:userId")
  .get(verifyUserLogin, getUserById)
  .delete(verifyUserLogin, deleteUser)
  .patch(verifyUserLogin, updateUserData);
router
  .route("/:userId/cart")
  .get(verifyUserLogin, getAllCartItems)
  .post(verifyUserLogin, addToCart);
router.route("/:userId/cart/:itemId").delete(verifyUserLogin, removeFromCart);
export default router;
