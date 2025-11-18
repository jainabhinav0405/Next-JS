import { DataTypes } from "sequelize";

export const createOrderProductsModel = async (sequelize) => {
  const OrderProducts = sequelize.define("OrderProducts", {
    orderedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  });
  return OrderProducts;
};
