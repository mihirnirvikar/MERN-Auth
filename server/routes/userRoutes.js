import Express from "express";
const userRouter = Express.Router();
import {getUserData} from "../controllers/userController.js";
import userAuth from "../middleware/userAuth.js";

userRouter.get("/data", userAuth, getUserData);

export default userRouter;