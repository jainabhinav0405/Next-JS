import { DataTypes } from "sequelize";

export const createOrderModel = async (sequelize) => {
  const OrderModel = sequelize.define("Order", {
    orderId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    totalAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  });
  return OrderModel;
};
