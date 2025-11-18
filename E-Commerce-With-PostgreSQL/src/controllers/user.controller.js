import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {
  DEFAULT_ROLE,
  RESPONSE_MESSAGE,
  STATUS_CODE,
} from "../constants/app.constants.js";
import { UserModel, CartModel, RoleModel, sequelize } from "../models/index.js";
import buildWhereClause from "../utils/buildWhereClause.js";
import buildSortClause from "../utils/buildSortClause.js";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config({
  path: "./.env",
});

// register user
const registerUser = async function (req, res, next) {
  const { name, email, password, role } = req.validatedbody;
  const t = await sequelize.transaction();
  try {
    const item = await UserModel.findOne({
      where: {
        email: email,
      },
      transaction: t,
    });
    if (item) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserModel.create(
      {
        ...req.body,
        password: hashedPassword,
      },
      { transaction: t }
    );
    console.log("User Created -> ", newUser);

    const roles = await RoleModel.findAll({
      where: {
        roleName: role || DEFAULT_ROLE,
      },
      transaction: t,
    });
    console.log("User roles -> ", roles);

    await newUser.addRoles(roles, { transaction: t });
    const accessToken = jwt.sign(
      {
        userId: newUser.userId,
        email,
      },
      process.env.ACCESS_KEY,
      { expiresIn: "1h" }
    );
    // create cart here.
    const userCart = await CartModel.create(
      {
        userId: newUser.userId,
      },
      { transaction: t }
    );
    console.log("User Cart Created -> ", userCart);
    await t.commit();
    return res
      .status(STATUS_CODE.CREATED)
      .json(
        new ApiResponse(
          STATUS_CODE.CREATED,
          { accessToken },
          RESPONSE_MESSAGE.CREATED
        )
      );
  } catch (err) {
    await t.rollback();
    next(err);
  }
};

// get All users
const getAllUsers = async function (req, res, next) {
  try {
    let { page, limit, sort } = req.validatedquery;

    const skip = (page - 1) * limit;

    const whereClause = buildWhereClause(req.validatedquery);
    const sortClause = buildSortClause(req.validatedquery);

    const users = await UserModel.findAll({
      offset: skip,
      limit: limit,
      order: sortClause,
      attributes: { exclude: ["password", "createdAt", "updatedAt"] },
    });

    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, users, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// get user by id
const getUserById = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findOne({
      where: {
        userId,
      },
      attributes: { exclude: ["password"] },
    });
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
const deleteUser = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.destroy({
      where: {
        userId,
      },
    });
    if (user[0] == 0) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// update user Data
const updateUserData = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findByPk(userId);

    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const { name } = req.validatedbody;
    user.name = name;
    await user.save();
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, user[0], RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

export { registerUser, getAllUsers, getUserById, deleteUser, updateUserData };
