import express from "express";
import { createUser, loginUser,roles } from "../controllers/userControler.js";

const userRouter=express.Router();

userRouter.post("/",createUser)
userRouter.post("/login",loginUser)
userRouter.get("/roles",roles)

export default userRouter