import { Router } from "express";
// import the controllers and the middlewares.
import {
  getAllUsers,
  getUserById,
  deleteUser,
  updateUserData,
} from "../controllers/user.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { updateUserSchema } from "../validators/user.validator.js";
import { paginationSchema } from "../validators/common.validator.js";
import roleGuard from "../middlewares/roleGuard.middleware.js";

const router = Router();

router
  .route("/")
  .get(
    validate(paginationSchema, "query"),
    verifyUserLogin,
    roleGuard(["admin"]),
    getAllUsers
  );
router
  .route("/me")
  .get(verifyUserLogin, getUserById)
  .delete(verifyUserLogin, deleteUser)
  .patch(
    validate(updateUserSchema),
    verifyUserLogin,
    roleGuard(["customer"]),
    updateUserData
  );

export default router;
