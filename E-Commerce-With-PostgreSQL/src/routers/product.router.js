import { Router } from "express";
import {
  getItemByItemId,
  getAllProducts,
} from "../controllers/product.controller.js";
import verifyUserLogin from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { paginationSchema } from "../validators/common.validator.js";

const router = Router();

router
  .route("/")
  .get(verifyUserLogin, validate(paginationSchema, "query"), getAllProducts);
router.route("/:itemId").get(verifyUserLogin, getItemByItemId);

export default router;
