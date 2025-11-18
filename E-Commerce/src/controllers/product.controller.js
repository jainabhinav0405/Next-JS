import products from "../models/products.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";

// get Item
const getItemByItemId = function (req, res, next) {
  try {
    const itemId = req.params.itemId;
    const item = products.find((ele) => ele.productId == itemId);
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
const getAllProducts = function (req, res, next) {
  try {
    const {
      page = 1,
      limit = products.length,
      sortBy = "productName",
      orderBy = "asc",
    } = req.query;
    if (page < 0 || limit < 1) {
      throw new ApiError(STATUS_CODE.BAD_REQUEST, RESPONSE_MESSAGE.BAD_REQUEST);
    }

    const result = [...products];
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
    const limitedProducts = result.slice(skip, skip + limit);
    return res
      .status(STATUS_CODE.OK)
      .json(
        new ApiResponse(STATUS_CODE.OK, limitedProducts, RESPONSE_MESSAGE.OK)
      );
  } catch (err) {
    next(err);
  }
};

export { getItemByItemId, getAllProducts };
