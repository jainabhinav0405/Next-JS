// an entry point for app.
import dotenv from "dotenv";
import { app } from "./app.js";
import { connectDB } from "./src/db/postgreDb.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`App listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Postgre db connection failed !!! ", err);
  });
