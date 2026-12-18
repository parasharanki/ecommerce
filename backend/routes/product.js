import Router from "express";
import {
  addProduct,
  fetchProducts,
  fetchProduct,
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

export default productRouter;
