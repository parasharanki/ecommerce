import model from "../model/category.js";
import {verifyToken} from "../middlewares/auth.js";
import Router from "express";
import { addCategory, getCategory, deleteCategory ,updateCategory} from "../controllers/Category.js";

const categoryRouter = Router();

categoryRouter.post("/addCategory", verifyToken, addCategory);
categoryRouter.get("/getCategory", verifyToken, getCategory);
categoryRouter.delete("/deleteCategory", verifyToken, deleteCategory);
categoryRouter.put("/updateCategory/:id", verifyToken, updateCategory);

export default categoryRouter
