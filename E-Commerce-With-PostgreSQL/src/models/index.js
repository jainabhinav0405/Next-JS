import { createCartModel } from "./cart.model.js";
import { createProductModel } from "./products.model.js";
import { createUserModel } from "./user.model.js";
import { createRoleModel } from "./role.model.js";
import { createUserRoleModel } from "./userRole.model.js";
import { createOrderModel } from "./order.model.js";
import { createOrderProductsModel } from "./orderProduct.model.js";
import { createCartProductsModel } from "../models/cartProducts.model.js";
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const PASSWORD = process.env.DB_PASS;
const USER = process.env.DB_USERNAME;

const sequelize = new Sequelize("E-CommerceDB", USER, PASSWORD, {
  host: "localhost",
  dialect: "postgres",
});

let UserModel = await createUserModel(sequelize);
let ProductModel = await createProductModel(sequelize);
let CartModel = await createCartModel(sequelize);
let RoleModel = await createRoleModel(sequelize);
let UserRoles = await createUserRoleModel(sequelize);
let OrderModel = await createOrderModel(sequelize);
let OrderProducts = await createOrderProductsModel(sequelize);
let CartProducts = await createCartProductsModel(sequelize);

UserModel.hasOne(CartModel, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
CartModel.belongsTo(UserModel, {
  foreignKey: "userId",
});

CartModel.belongsToMany(ProductModel, {
  through: CartProducts,
  foreignKey: "cartId",
  otherKey: "productId",
});
ProductModel.belongsToMany(CartModel, {
  through: CartProducts,
  foreignKey: "productId",
  otherKey: "cartId",
});

UserModel.hasMany(OrderModel, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
OrderModel.belongsTo(UserModel, {
  foreignKey: "userId",
});

OrderModel.belongsToMany(ProductModel, {
  through: OrderProducts,
  foreignKey: "orderId",
  otherKey: "productId",
});
ProductModel.belongsToMany(OrderModel, {
  through: OrderProducts,
  foreignKey: "productId",
  otherKey: "orderId",
});

UserModel.belongsToMany(RoleModel, {
  through: UserRoles,
  foreignKey: "userId",
  otherKey: "roleId",
});
RoleModel.belongsToMany(UserModel, {
  through: UserRoles,
  foreignKey: "roleId",
  otherKey: "userId",
});

export {
  sequelize,
  UserModel,
  ProductModel,
  CartModel,
  RoleModel,
  UserRoles,
  OrderModel,
  OrderProducts,
  CartProducts,
};
