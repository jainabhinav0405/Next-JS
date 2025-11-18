import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import {
  OrderModel,
  sequelize,
  UserModel,
  OrderProducts,
  CartProducts,
  CartModel,
  ProductModel,
} from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";
import { model } from "mongoose";

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await OrderModel.findAll({
      raw: true,
    });
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, orders.dataValues, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

const getUserOrder = async (req, res, next) => {
  const userId = req.user.userId;
  try {
    const orderProducts = OrderModel.findAll({
      where: {
        userId,
      },
      include: {
        model: ProductModel,
      },
      through: {
        attributes: [],
      },
    });
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, orderProducts, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

const placeOrder = async (req, res, next) => {
  const userId = req.user.userId;
  const t = await sequelize.transaction();
  try {
    const cart = await CartModel.findOne({ where: { userId }, transaction: t });

    if (!cart) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }

    const cartProducts = await cart.getProducts({
      raw: true,
    });
    console.log(cartProducts);

    if (!cartProducts || cartProducts.length === 0) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, "Empty Cart");
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const cartItem of cartProducts) {
      const product = cartItem.name;
      const quantity = cartItem["CartProducts.quantity"];

      const itemTotal = cartItem.price * quantity;
      totalAmount += itemTotal;

      orderItems.push({
        productId: cartItem.productId,
        quantity,
        price: cartItem.price,
      });
    }

    const order = await OrderModel.create(
      { totalAmount, userId },
      { transaction: t }
    );
    console.log(order);

    await OrderProducts.bulkCreate(
      orderItems.map((item) => ({
        orderId: order.orderId,
        productId: item.productId,
      })),
      { transaction: t }
    );

    await CartProducts.destroy({
      where: { cartId: cart.cartId },
      transaction: t,
    });

    await t.commit();

    return res
      .status(STATUS_CODE.CREATED)
      .json(
        new ApiResponse(
          STATUS_CODE.OK,
          "Order Placed",
          RESPONSE_MESSAGE.CREATED
        )
      );
  } catch (err) {
    await t.rollback();
    next(err);
  }
};

export { getAllOrders, placeOrder, getUserOrder };
