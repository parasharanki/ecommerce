import Router from "express";

import { verifyToken } from "../middlewares/auth.js";

import { addtocart } from "../controllers/Cart.js";

const cartRouter = Router();

cartRouter.post("/addtocart", verifyToken,addtocart );



export default cartRouter;
