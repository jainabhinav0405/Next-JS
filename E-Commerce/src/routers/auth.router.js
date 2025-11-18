import { Router } from "express";
import {
  loginUserByEmail,
  logoutUser,
  updatePassword,
} from "../controllers/auth.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/").post(loginUserByEmail);
router
  .route("/:userId")
  .post(verifyUserLogin, logoutUser)
  .patch(verifyUserLogin, updatePassword);

export default router;
