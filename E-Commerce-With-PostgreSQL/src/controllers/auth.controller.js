import { UserModel } from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// login user with email and password
const loginUserByEmail = async function (req, res, next) {
  try {
    const { email, password } = req.validatedbody;
    const item = await UserModel.findOne({
      where: {
        email: email,
      },
    });
    if (!item) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const isPasswordCorrect = await bcrypt.compare(password, item.password);
    if (!isPasswordCorrect) {
      throw new ApiError(
        STATUS_CODE.UNAUTHENTICATED,
        RESPONSE_MESSAGE.UNAUTHENTICATED
      );
    }
    const accessToken = jwt.sign(
      {
        userId: item.userId,
        email: email,
      },
      process.env.ACCESS_KEY,
      {
        expiresIn: "1h",
      }
    );
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, { accessToken }, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

// logout user
const logoutUser = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = UserModel.findOne({
      where: {
        userId,
      },
    });
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user[0], RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// update Password
const updatePassword = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const { password } = req.validatedbody;

    const hashedPassword = await bcrypt.hash(password, 10);
    await UserModel.update(
      { password: hashedPassword },
      {
        where: {
          userId,
        },
      }
    );
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, hashedPassword, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};
export { loginUserByEmail, logoutUser, updatePassword };
