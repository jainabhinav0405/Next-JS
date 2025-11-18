import { DataTypes } from "sequelize";

export const createProductModel = async (sequelize) => {
  const ProductModel = sequelize.define(
    "Product",
    {
      productId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      brand: {
        type: DataTypes.STRING,
      },
      price: {
        type: DataTypes.DECIMAL,
      },
    },
    {
      indexes: [
        {
          fields: ["price"],
        },
      ],
    }
  );
  return ProductModel;
};
