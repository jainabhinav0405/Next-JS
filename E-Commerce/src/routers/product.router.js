import { Router } from "express";
import {
  getItemByItemId,
  getAllProducts,
} from "../controllers/product.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/").get(getAllProducts);
router.route("/:itemId").get(getItemByItemId);

export default router;
