import { DataTypes } from "sequelize";

export const createUserRoleModel = async (sequelize) => {
  const UserRoles = sequelize.define("UserRoles", {});
  return UserRoles;
};
