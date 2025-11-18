import { UserModel } from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";
import jwt from "jsonwebtoken";

const verifyUserLogin = async function (req, res, next) {
  try {
    const authToken = req.headers["authorization"];
    console.log("authToken", authToken);
    if (!authToken || !authToken.startsWith("Bearer ")) {
      throw new ApiError(
        STATUS_CODE.UNAUTHENTICATED,
        RESPONSE_MESSAGE.UNAUTHENTICATED
      );
    }
    const token = authToken.split(" ")[1];
    const decoded = jwt.verify(token, process.env.ACCESS_KEY);
    console.log("token and decoded", token, decoded);

    req.user = decoded;
    next();
  } catch (err) {
    throw new ApiError(err.statusCode, err.message);
  }
};

export default verifyUserLogin;
