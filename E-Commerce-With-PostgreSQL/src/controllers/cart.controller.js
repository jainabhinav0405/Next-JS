import {
  UserModel,
  ProductModel,
  CartModel,
  CartProducts,
} from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { STATUS_CODE, RESPONSE_MESSAGE } from "../constants/app.constants.js";

const getAllCartItems = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findOne({
      where: {
        userId,
      },
    });
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = await CartModel.findOne({
      where: {
        userId,
      },
    });
    console.log(cart);

    const cartProducts = await cart.getProducts({ raw: true });
    console.log(cartProducts);

    if (!cart) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, cartProducts, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

const addToCart = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findOne({
      where: {
        userId,
      },
    });
    console.log("user", user);

    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const { quantity, productId } = req.validatedbody;
    const product = await ProductModel.findOne({
      where: {
        productId,
      },
      attributes: { exclude: ["createdAt", "updatedAt"] },
    });
    console.log(product);

    if (!product) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = await CartModel.findOne({
      where: {
        userId,
      },
    });
    console.log(cart);

    // if product already in cart
    const cartProduct = await cart.getProducts({
      where: { productId },
      raw: true,
    });
    console.log(cartProduct);

    if (cartProduct.length > 0) {
      const currentQuantity = cartProduct[0].CartProducts.quantity;
      await cartProduct[0].CartProducts.update({
        quantity: currentQuantity + quantity,
      });
    } else {
      await cart.addProduct(product, { through: { quantity } });
    }

    const updatedCart = await cart.getProducts();

    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, updatedCart, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

const removeFromCart = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findOne({
      where: {
        userId,
      },
    });
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const cart = await CartModel.findOne({
      where: { userId: userId },
      include: [{ model: ProductModel }],
    });

    const productId = req.params.itemId;
    const product = await ProductModel.findOne({ where: { productId } });
    if (!product) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    const cartProduct = await cart.getProducts({ where: { productId } });
    if (cartProduct.length === 0) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    await cart.removeProduct(productId);
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, product, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

const updateCart = async function (req, res, next) {
  try {
    const userId = req.user.userId;
    const user = await UserModel.findOne({
      where: {
        userId,
      },
    });
    if (!user) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }
    const { quantity } = req.validatedbody;
    const cart = await CartModel.findOne({
      where: { userId },
      include: [{ model: ProductModel }],
    });

    const productId = req.params.itemId;
    const product = await ProductModel.findOne({ where: { productId } });
    if (!product) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    const cartProduct = await cart.getProducts({ where: { productId } });
    if (cartProduct.length === 0) {
      throw new ApiError(STATUS_CODE.NOT_FOUND, RESPONSE_MESSAGE.NOT_FOUND);
    }

    const currentQuantity = cartProduct[0].CartProducts.quantity;
    await cartProduct[0].CartProducts.update({
      quantity: quantity,
    });

    const updatedCart = await cart.getProducts();
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, updatedCart, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

export { getAllCartItems, addToCart, removeFromCart, updateCart };
