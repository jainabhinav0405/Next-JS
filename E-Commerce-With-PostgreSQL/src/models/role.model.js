import { DataTypes } from "sequelize";

export const createRoleModel = async (sequelize) => {
  const RoleModel = await sequelize.define("Role", {
    roleId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    roleName: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  });
  return RoleModel;
};
