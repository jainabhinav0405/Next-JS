import { DataTypes } from "sequelize";

export const createCartProductsModel = async (sequelize) => {
  const CartProducts = sequelize.define("CartProducts", {
    quantity: {
      type: DataTypes.INTEGER,
    },
  });
  return CartProducts;
};
