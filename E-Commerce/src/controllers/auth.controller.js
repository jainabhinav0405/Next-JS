import users from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { validateEmail, validatePassword } from "../utils/Validation.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";

// login user with email and password
const loginUserByEmail = function (req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || typeof email !== "string") {
      throw new ApiError(
        STATUS_CODE.BAD_REQUEST,
        `${RESPONSE_MESSAGE.BAD_REQUEST} Email`
      );
    }
    const isEmailValid = validateEmail(email);
    if (!isEmailValid) {
      throw new ApiError(
        STATUS_CODE.BAD_REQUEST,
        `${RESPONSE_MESSAGE.BAD_REQUEST} Email`
      );
    }
    const item = users.find((user) => user.email === email);
    if (!item) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    if (password !== item.password) {
      throw new ApiError(
        STATUS_CODE.UNAUTHENTICATED,
        RESPONSE_MESSAGE.UNAUTHENTICATED
      );
    }
    item.isLogin = true;
    return res
      .status(200)
      .json(new ApiResponse(STATUS_CODE.OK, item, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// logout user
const logoutUser = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.OK, RESPONSE_MESSAGE.NOT_FOUND);
    }
    user.isLogin = false;
    return res
      .status(200)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// update Password
const updatePassword = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const { password } = req.body;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const isPasswordValid = validatePassword(password);
    if (!isPasswordValid) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    user.password = password;
    return res
      .status(200)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};
export { loginUserByEmail, logoutUser, updatePassword };
