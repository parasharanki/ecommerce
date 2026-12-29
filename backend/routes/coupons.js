import Router from "express";
import {addCoupons,ApplyCoupon,deleteCoupon, getCoupons,updateCoupon} from "../controllers/Coupons.js";

const couponRouter = Router();

couponRouter.post("/add", addCoupons);
couponRouter.delete("/delete", deleteCoupon);
couponRouter.get("/getCoupons", getCoupons);
couponRouter.put("/update/:id", updateCoupon);
couponRouter.post("/applyCoupon", ApplyCoupon);

export default couponRouter;
