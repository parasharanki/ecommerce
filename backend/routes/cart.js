import Router from "express";

import { verifyToken } from "../middlewares/auth.js";

import { addToCart ,getCart } from "../controllers/Cart.js";

const cartRouter = Router();

cartRouter.post("/addtocart", verifyToken,addToCart );
cartRouter.get("/getcart",verifyToken, getCart)


export default cartRouter;
