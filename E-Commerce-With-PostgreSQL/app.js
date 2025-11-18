// write business logic here

import express from "express";
import logRequest from "./src/middlewares/logging.middleware.js";

const app = express();

app.use(express.json());
app.use(logRequest);

// import all routers

import userRouter from "./src/routers/user.router.js";
import authRouter from "./src/routers/auth.router.js";
import productRouter from "./src/routers/product.router.js";
import cartRouter from "./src/routers/cart.router.js";
import orderRouter from "./src/routers/order.router.js";

// routing to routes

app.use("/e-commerce/api/v1/user", userRouter);
app.use("/e-commerce/api/v1/auth", authRouter);
app.use("/e-commerce/api/v1/product", productRouter);
app.use("/e-commerce/api/v1/cart", cartRouter);
app.use("/e-commerce/api/v1/orders", orderRouter);

app.use((err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});
export { app };
