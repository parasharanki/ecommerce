import Router from "express";

import { verifyToken } from "../middlewares/auth.js";

import { addToCart, getCart, deleteCartItem } from "../controllers/Cart.js";

const cartRouter = Router();

cartRouter.post("/addtocart", verifyToken, addToCart);
cartRouter.get("/getcart", verifyToken, getCart);
cartRouter.delete("/deletecartitem", verifyToken, deleteCartItem);

export default cartRouter;
