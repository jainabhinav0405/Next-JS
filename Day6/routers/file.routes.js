import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import {
  uploadFile,
  getUserAvatar,
  deleteAvatar,
} from "../controllers/file.controller.js";

const router = Router();

router.route("/register").post(upload.single("avatar"), uploadFile);
router.route("/avatar/:filename").get(getUserAvatar).delete(deleteAvatar);

export default router;
