import { Router } from "express";
import {
  fetchCategories,
  addCategory,
  deleteCategory,
} from "../controllers/Category.js";
import { verifyToken, isAdmin } from "../middlewares/auth.js";

const categoryRouter = Router();

categoryRouter.get("/get", fetchCategories);
categoryRouter.post("/add", verifyToken, isAdmin, addCategory);
categoryRouter.delete("/:slug", verifyToken, isAdmin, deleteCategory);

export default categoryRouter;
