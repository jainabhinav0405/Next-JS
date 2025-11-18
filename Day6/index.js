import { app } from "./app.js";
import { upload } from "./middlewares/multer.middleware.js";

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`server listening at port ${PORT}`);
});
