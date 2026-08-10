import express from "express";
import authCheck from "../middlewares/auth.middleware.js";
import { getMe } from "../controllers/user.controller.js";

const userRoute = express.Router();

userRoute.get("/me", authCheck, getMe);
// userRoute.put("/users/me");

export default userRoute;
