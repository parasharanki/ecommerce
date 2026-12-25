import Router from "express";
import { addCoupons, fetchCoupons } from "../controllers/Coupons.js";

const couponRouter = Router();

couponRouter.post("/add", addCoupons);
couponRouter.get("/all", fetchCoupons);

export default couponRouter;
