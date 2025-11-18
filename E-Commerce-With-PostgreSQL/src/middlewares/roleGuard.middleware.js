import { RESPONSE_MESSAGE, STATUS_CODE } from "../constants/app.constants.js";
import { RoleModel, UserModel, UserRoles } from "../models/index.js";
import { ApiError } from "../utils/ApiError.js";

const roleGuard = (allowedRoles = []) => {
  return async (req, res, next) => {
    const userId = req.user.userId;

    const user = await UserModel.findByPk(userId);

    const userRoles = await user.getRoles({ raw: true });
    console.log(userRoles);

    if (userRoles.length == 0) {
      throw new ApiError(
        STATUS_CODE.UNAUTHORIZED,
        RESPONSE_MESSAGE.UNAUTHORIZED
      );
    }
    const hasRole = userRoles.some((role) =>
      allowedRoles.includes(role.roleName)
    );
    if (!hasRole) {
      throw new ApiError(
        STATUS_CODE.UNAUTHORIZED,
        RESPONSE_MESSAGE.UNAUTHORIZED
      );
    }
    next();
  };
};

export default roleGuard;
