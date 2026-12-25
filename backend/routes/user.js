import { Router } from "express";
import { verifyToken } from "../middlewares/auth.js";
import { userprofile } from "../controllers/User.js";
import upload from "../middlewares/uploadMiddlewear.js";

const userRouter = Router();

userRouter.post(
  "/userprofile",
  verifyToken,
  upload.single("image"),
  userprofile,
);

export default userRouter;
