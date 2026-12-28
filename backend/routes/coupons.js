import Router from "express";
import {addCoupons,deleteCoupon, getCoupons,updateCoupon} from "../controllers/Coupons.js";

const couponRouter = Router();

couponRouter.post("/add", addCoupons);
couponRouter.delete("/delete", deleteCoupon);
couponRouter.get("/getCoupons", getCoupons);
couponRouter.put("/update/:id", updateCoupon);

export default couponRouter;
