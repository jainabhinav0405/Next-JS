import { ProductModel } from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";
import buildWhereClause from "../utils/buildWhereClause.js";
import buildSortClause from "../utils/buildSortClause.js";

// get Item
const getItemByItemId = async function (req, res, next) {
  try {
    const itemId = req.params.itemId;
    const item = await ProductModel.findOne({
      where: {
        productId: itemId,
      },
    });
    if (!item) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, item, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

// all products
const getAllProducts = async function (req, res, next) {
  try {
    let { page, limit } = req.validatedquery;

    const whereClause = buildWhereClause(req.validatedquery);
    const sortClause = buildSortClause(req.validatedquery);

    console.log(whereClause, sortClause);

    const skip = (page - 1) * limit;
    const products = await ProductModel.findAll({
      limit,
      offset: skip,
      order: sortClause,
      attributes: { exclude: ["createdAt", "updatedAt"] },
      where: whereClause,
    });
    return res
      .status(STATUS_CODE.OK)
      .json(new ApiResponse(STATUS_CODE.OK, products, RESPONSE_MESSAGE.OK));
  } catch (err) {
    next(err);
  }
};

export { getItemByItemId, getAllProducts };
