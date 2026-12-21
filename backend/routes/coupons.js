import Router from "express";
import {addCoupons} from "../controllers/Coupons.js";

const couponRouter = Router();

couponRouter.post("/add", addCoupons);


export default couponRouter;
