import express from "express";

const app = express();

import fileRouter from "./routers/file.routes.js";

// app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/v1/auth", fileRouter);

export { app };
