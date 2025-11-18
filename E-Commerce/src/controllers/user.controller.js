import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { validateEmail, validatePassword } from "../utils/Validation.js";

import users from "../models/user.model.js";
import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";

// register user
const registerUser = function (req, res, next) {
  const { name, email, password } = req.body;
  try {
    if (!name || typeof name !== "string" || !email || !validateEmail(email)) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const item = users.find((user) => user.email === email);
    if (item) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    if (!password) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const isPasswordValid = validatePassword(password);
    if (!isPasswordValid) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const newUser = {
      ...req.body,
      uniqueID: `${name.toLowerCase()}123`,
      isLogin: false,
      cart: [],
    };
    users.push(newUser);
    return res
      .status(STATUS_CODE.CREATED)
      .json(
        new ApiResponse(STATUS_CODE.CREATED, newUser, RESPONSE_MESSAGE.CREATED)
      );
  } catch (err) {
    next(err);
  }
};

// get All users
const getAllUsers = function (req, res, next) {
  try {
    const {
      page = 1,
      limit = users.length,
      sortBy = "name",
      orderBy = "asc",
    } = req.query;

    if (page < 0 || limit < 1) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const result = [...users];
    result.sort((a, b) => {
      if (typeof a[sortBy] == "string") {
        return orderBy == "asc"
          ? a[sortBy].localeCompare(b[sortBy])
          : b[sortBy].localeCompare(a[sortBy]);
      } else {
        return orderBy == "asc" ? a[sortBy] - b[sortBy] : b[sortBy] - a[sortBy];
      }
    });

    const skip = (page - 1) * limit;
    const limitedUsers = result.slice(skip, skip + limit);
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, limitedUsers, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// get user by id
const getUserById = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// delete user
const deleteUser = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const userIndex = users.findIndex((ele) => ele.uniqueID === userId);
    if (userIndex == -1) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const user = users[userIndex];
    users.slice(userIndex, 1);
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// update user Data
const updateUserData = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const { name, email, password } = req.body;

    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    if (email) {
      throw new ApiError(
        STATUS_CODE.UNAUTHORIZED,
        RESPONSE_MESSAGE.UNAUTHORIZED
      );
    }
    if (password) {
      throw new ApiError(
        STATUS_CODE.UNAUTHORIZED,
        RESPONSE_MESSAGE.UNAUTHORIZED
      );
    }
    user.name = name;
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

export { registerUser, getAllUsers, getUserById, deleteUser, updateUserData };
