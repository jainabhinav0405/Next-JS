import users from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import products from "../models/products.model.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";

const getAllCartItems = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = user.cart;
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, cart, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

const addToCart = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = user.cart;
    const { quantity, productId } = req.body;
    const product = products.find((ele) => ele.productId == productId);
    if (!product) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const newUserProduct = {
      ...product,
      quantity,
    };
    cart.push(newUserProduct);
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, newUserProduct, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

const removeFromCart = function (req, res, next) {
  try {
    const userId = req.params.userId;
    const user = users.find((ele) => ele.uniqueID === userId);
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = user.cart;
    const productId = req.params.itemId;
    const itemIndex = cart.findIndex((ele) => ele.productId == productId);
    if (itemIndex == -1) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    const deletedProduct = cart[itemIndex];
    cart.splice(itemIndex, 1);
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, deletedProduct, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

export { getAllCartItems, addToCart, removeFromCart };
