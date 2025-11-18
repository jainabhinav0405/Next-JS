import { DataTypes } from "sequelize";

export const createCartModel = async (sequelize) => {
  const Cart = sequelize.define("Cart", {
    cartId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  });
  return Cart;
};
