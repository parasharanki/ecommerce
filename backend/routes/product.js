import Router from "express";
import {
  addProduct,
  fetchProducts,
  fetchProduct,
  deleteProduct,
  updateProduct
} from "../controllers/Product.js";
import { verifyToken, isAdmin } from "../middlewares/auth.js";
import upload from "../middlewares/uploadMiddlewear.js";

const productRouter = Router();

productRouter.post(
  "/add",
  verifyToken,
  isAdmin,
  upload.single("image"),

  addProduct,
);
productRouter.get("/all", fetchProducts);

productRouter.get("/:id", fetchProduct);
productRouter.delete("/delete",deleteProduct);
productRouter.put("/update/:id",  upload.single("image"),updateProduct)

export default productRouter;
