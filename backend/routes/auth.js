import Router from "express";
import {
  login,
  logout,
  me,
  register,
  userprofile,
  changePassword,
 
} from "../controllers/Auth.js";
import { verifyToken } from "../middlewares/auth.js";
import upload from "../middlewares/uploadMiddlewear.js";

const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", verifyToken, me);
authRouter.put(
  "/userprofile",
  verifyToken,
  upload.single("image"),
  userprofile,
);

authRouter.patch("/changepassword", verifyToken, changePassword);
export default authRouter;
