import { Router } from "express";
import {
  loginUserByEmail,
  logoutUser,
  updatePassword,
} from "../controllers/auth.controller.js";
import { registerUser } from "../controllers/user.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import roleGuard from "../middlewares/roleGuard.middleware.js";
import {
  loginSchema,
  updatePasswordSchema,
  registerSchema,
} from "../validators/user.validator.js";
import { DEFAULT_ROLE } from "../constants/app.constants.js";

const router = Router();

router.route("/login").post(validate(loginSchema), loginUserByEmail);
router.route("/logout").post(verifyUserLogin, logoutUser);
router.route("/register").post(validate(registerSchema), registerUser);
router
  .route("/me")
  .patch(validate(updatePasswordSchema), verifyUserLogin, updatePassword);

export default router;
