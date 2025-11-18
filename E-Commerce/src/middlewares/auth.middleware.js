import users from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";

const verifyUserLogin = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    if (!user.isLogin) {
      throw new ApiError(
        STATUS_CODE.UNAUTHENTICATED,
        RESPONSE_MESSAGE.UNAUTHENTICATED
      );
    }
    next();
  } catch (err) {
    throw new ApiError(
      STATUS_CODE.UNAUTHENTICATED,
      RESPONSE_MESSAGE.UNAUTHENTICATED
    );
  }
};

export default verifyUserLogin;
